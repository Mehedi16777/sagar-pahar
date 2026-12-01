import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Availability, Experience, Listing, Prisma } from '@prisma/client';
import { addDays, daysBetween, eachDay, isoDay, toDay } from '../common/utils';
import { PrismaService } from '../prisma/prisma.service';
import { RuleReport, RulesService } from '../rules/rules.service';
import { PlanDto, TravelStyle } from './dto/plan.dto';

type ListingWithAvail = Listing & { availability: Availability[] };

export interface CostLine {
  category: 'stay' | 'transport' | 'local' | 'guide' | 'experience' | 'food' | 'buffer';
  title: string;
  detail: string;
  amount: number;
  verified: boolean; // true = provider price from the database, false = estimate
  refId?: string;
}

export interface PlanDay {
  day: number;
  date: string;
  title: string;
  items: { time: string; title: string; detail?: string }[];
}

export interface TripPlan {
  input: PlanDto;
  origin: { slug: string; name: string; direct: boolean };
  destination: { id: string; name: string; slug: string; heroImage: string; bestSeason: string };
  dates: { start: string; end: string; days: number; nights: number };
  rules: RuleReport;
  stay: { id: string; title: string; type: string; units: number; nightly: number; area?: string | null } | null;
  alternatives: { id: string; title: string; total: number; rating: number }[];
  lines: CostLine[];
  days: PlanDay[];
  totals: { verified: number; estimated: number; total: number; perPerson: number; budget: number | null; withinBudget: boolean | null };
  suggestions: string[];
  packages: { slug: string; title: string; durationDays: number; price: number }[];
  tripId?: string;
}

/** Display names for origin cities; the list itself comes from transport listings tagged from:<city>. */
export const ORIGIN_NAMES: Record<string, string> = {
  dhaka: 'Dhaka',
  chattogram: 'Chattogram',
  sylhet: 'Sylhet',
  rajshahi: 'Rajshahi',
  khulna: 'Khulna',
  barishal: 'Barishal',
  rangpur: 'Rangpur',
  mymensingh: 'Mymensingh',
};
export const originName = (slug: string) => ORIGIN_NAMES[slug] ?? slug.charAt(0).toUpperCase() + slug.slice(1);

const FOOD_PER_DAY: Record<TravelStyle, number> = { budget: 700, standard: 1200, premium: 2500 };
const STAY_TYPES = ['HOTEL', 'COTTAGE', 'HOMESTAY'];
const round = (n: number) => Math.round(n);

/** Pick an option by travel style from a list sorted cheapest first. */
function byStyle<T>(sorted: T[], style: TravelStyle): T | undefined {
  if (!sorted.length) return undefined;
  if (style === 'budget') return sorted[0];
  if (style === 'premium') return sorted[sorted.length - 1];
  return sorted[Math.floor((sorted.length - 1) / 2)];
}

function priceOn(listing: ListingWithAvail, day: Date): { price: number; slots: number | null } {
  const a = listing.availability.find((x) => isoDay(x.date) === isoDay(day));
  return a ? { price: Number(a.price), slots: a.slots } : { price: Number(listing.basePrice), slots: null };
}

function unitsFor(l: Listing, travellers: number) {
  return Math.max(1, Math.ceil(travellers / Math.max(1, l.capacity)));
}

/** Price of a non-stay listing for the whole group. */
function groupPrice(l: Listing, travellers: number, days: number): number {
  const base = Number(l.basePrice);
  switch (l.priceUnit) {
    case 'PER_PERSON':
      return base * travellers;
    case 'PER_GROUP':
      return base * unitsFor(l, travellers);
    case 'PER_DAY':
      return base * days * unitsFor(l, travellers);
    default:
      return base;
  }
}

@Injectable()
export class PlannerService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly rules: RulesService,
  ) {}

  async plan(input: PlanDto, userId?: string): Promise<TripPlan> {
    const start = toDay(input.startDate);
    const end = toDay(input.endDate);
    const today = toDay(new Date());
    if (end < start) throw new BadRequestException('End date must be on or after the start date');
    if (start < today) throw new BadRequestException('Start date cannot be in the past');
    const nights = daysBetween(start, end);
    if (nights > 14) throw new BadRequestException('Trips can be at most 15 days long');
    const dayCount = nights + 1;
    const travellers = input.travellers;
    const style: TravelStyle = input.style ?? 'standard';

    const dest = await this.prisma.destination.findFirst({
      where: { slug: input.destination, active: true },
      include: {
        rules: true,
        advisories: true,
        areas: true,
        routes: { include: { segments: { orderBy: { order: 'asc' } } } },
        experiences: { where: { active: true } },
        listings: {
          where: { active: true },
          include: {
            availability: { where: { date: { gte: start, lte: end } } },
            area: { select: { name: true } },
          },
        },
        packages: { where: { active: true }, orderBy: { price: 'asc' } },
      },
    });
    if (!dest) throw new NotFoundException('Destination not found');

    const report = this.rules.evaluate(dest.rules, dest.advisories, start, end);
    const lines: CostLine[] = [];
    const suggestions: string[] = [];
    const nightDates = eachDay(start, end).slice(0, -1);

    // ---- stay ----
    let stay: TripPlan['stay'] = null;
    let stayTotal: number | null = null;
    let alternatives: TripPlan['alternatives'] = [];
    if (nights > 0) {
      const options = dest.listings
        .filter((l) => STAY_TYPES.includes(l.type))
        .map((l) => {
          const units = unitsFor(l, travellers);
          const perNight = nightDates.map((d) => priceOn(l, d));
          const available = perNight.every((p) => p.slots === null || p.slots >= units);
          const total = perNight.reduce((s, p) => s + p.price, 0) * units;
          return { l, units, total, available, nightly: total / units / nights };
        })
        .filter((o) => o.available)
        .sort((a, b) => a.total - b.total);

      const pick = byStyle(options, style);
      if (pick) {
        stay = {
          id: pick.l.id,
          title: pick.l.title,
          type: pick.l.type,
          units: pick.units,
          nightly: round(pick.nightly),
          area: (pick.l as unknown as { area?: { name: string } | null }).area?.name ?? null,
        };
        lines.push({
          category: 'stay',
          title: pick.l.title,
          detail: `${pick.units} room${pick.units > 1 ? 's' : ''} × ${nights} night${nights > 1 ? 's' : ''}`,
          amount: round(pick.total),
          verified: true,
          refId: pick.l.id,
        });
        stayTotal = round(pick.total);
        alternatives = options
          .filter((o) => o.l.id !== pick.l.id)
          .slice(0, 3)
          .map((o) => ({ id: o.l.id, title: o.l.title, total: round(o.total), rating: o.l.rating }));
      } else {
        suggestions.push('No stay has free rooms for these dates — try different dates or fewer rooms.');
      }
    }

    // ---- transport ----
    const transport = dest.listings.filter((l) => l.type === 'TRANSPORT');
    // intercity leg from the traveller's own city; fall back to Dhaka routes when none exist
    const origin = (input.origin || 'dhaka').toLowerCase();
    // travellers who already live in the destination city (e.g. Sylhet → Sylhet) need no intercity leg
    const fromHere = origin === dest.slug;
    const allIntercity = transport.filter((l) => l.tags.includes('intercity'));
    let intercity = fromHere ? [] : allIntercity.filter((l) => l.tags.includes(`from:${origin}`));
    const direct = fromHere || intercity.length > 0;
    if (!direct) {
      intercity = allIntercity.filter((l) => l.tags.includes('from:dhaka'));
      suggestions.push(
        `No direct transport from ${originName(origin)} to ${dest.name} is listed yet — the plan uses routes from Dhaka; add your own travel from ${originName(origin)} to Dhaka.`,
      );
    }
    intercity.sort((a, b) => Number(a.basePrice) - Number(b.basePrice));
    const coach = byStyle(intercity, style);
    if (coach) {
      const oneWay = coach.tags.includes('one-way');
      lines.push({
        category: 'transport',
        title: coach.title,
        detail: `${travellers} traveller${travellers > 1 ? 's' : ''}${oneWay ? ' × round trip' : ''}`,
        amount: round(groupPrice(coach, travellers, dayCount) * (oneWay ? 2 : 1)),
        verified: true,
        refId: coach.id,
      });
    }
    for (const leg of transport.filter((l) => l.tags.includes('required'))) {
      lines.push({
        category: 'transport',
        title: leg.title,
        detail: leg.priceUnit === 'PER_GROUP' ? `${unitsFor(leg, travellers)} vehicle(s)` : `${travellers} traveller(s)`,
        amount: round(groupPrice(leg, travellers, dayCount)),
        verified: true,
        refId: leg.id,
      });
    }
    const local = transport.filter((l) => l.tags.includes('local')).sort((a, b) => Number(a.basePrice) - Number(b.basePrice))[0];
    if (local && dayCount > 1) {
      const localDays = Math.max(1, dayCount - 1);
      lines.push({
        category: 'local',
        title: local.title,
        detail: `${localDays} day${localDays > 1 ? 's' : ''} sightseeing`,
        amount: round(groupPrice(local, travellers, localDays)),
        verified: true,
        refId: local.id,
      });
    }

    // ---- guide (only when a rule demands it) ----
    if (report.guideRequired) {
      const guide = dest.listings.filter((l) => l.type === 'GUIDE').sort((a, b) => Number(a.basePrice) - Number(b.basePrice))[0];
      if (guide) {
        lines.push({
          category: 'guide',
          title: guide.title,
          detail: `Mandatory licensed guide · ${dayCount} day(s)`,
          amount: round(groupPrice(guide, travellers, dayCount)),
          verified: true,
          refId: guide.id,
        });
      } else {
        suggestions.push('A licensed guide is required here — book one locally on arrival.');
      }
    }

    // ---- experiences ----
    const tripMonths = new Set(eachDay(start, end).map((d) => d.getUTCMonth() + 1));
    const interests = (input.interests ?? []).map((i) => i.toLowerCase());
    const inSeason = (e: Experience) => {
      const tag = e.ruleTags.find((t) => t.startsWith('months:'));
      if (!tag) return true;
      const months = tag.slice(7).split(',').map(Number);
      return [...tripMonths].some((m) => months.includes(m));
    };
    const experiences = dest.experiences
      .filter(inSeason)
      .map((e) => ({ e, match: e.interests.filter((i) => interests.includes(i)).length }))
      .sort((a, b) =>
        b.match - a.match ||
        (style === 'premium' ? Number(b.e.price) - Number(a.e.price) : Number(a.e.price) - Number(b.e.price)),
      )
      .slice(0, Math.min(4, Math.max(1, dayCount)))
      .map((x) => x.e);
    for (const e of experiences) {
      lines.push({
        category: 'experience',
        title: e.title,
        detail: `${travellers} × ৳${Number(e.price).toLocaleString('en-IN')}${e.operatorVerified ? ' · verified operator' : ''}`,
        amount: round(Number(e.price) * travellers),
        verified: true,
        refId: e.id,
      });
    }

    // ---- estimates ----
    lines.push({
      category: 'food',
      title: 'Food & drinks',
      detail: `${travellers} × ${dayCount} day(s) × ৳${FOOD_PER_DAY[style]} (${style})`,
      amount: FOOD_PER_DAY[style] * travellers * dayCount,
      verified: false,
    });
    const subtotal = lines.reduce((s, l) => s + l.amount, 0);
    lines.push({
      category: 'buffer',
      title: 'Contingency',
      detail: '5% buffer for tips, tickets and surprises',
      amount: round(subtotal * 0.05),
      verified: false,
    });

    const verified = lines.filter((l) => l.verified).reduce((s, l) => s + l.amount, 0);
    const estimated = lines.filter((l) => !l.verified).reduce((s, l) => s + l.amount, 0);
    const total = verified + estimated;
    const budget = input.budget ?? null;
    const withinBudget = budget === null ? null : total <= budget;
    if (budget !== null && !withinBudget) {
      suggestions.push(`This plan is ৳${(total - budget).toLocaleString('en-IN')} over your budget.`);
      if (style !== 'budget') suggestions.push('Switch to the Budget style to pick cheaper stays and transport.');
      // alternatives are sorted cheapest first, but on the budget style the picked stay is
      // already the cheapest one — so take the first that actually undercuts it, if any.
      const picked = stayTotal;
      const cheaper = picked === null ? undefined : alternatives.find((a) => a.total < picked);
      if (cheaper) suggestions.push(`A cheaper stay: ${cheaper.title} (৳${cheaper.total.toLocaleString('en-IN')}).`);
    }
    if (report.status === 'BLOCKED') {
      suggestions.unshift('Some dates break an active rule or closure — adjust dates before booking.');
    }

    const days = this.buildDays(dest, start, dayCount, stay, coach?.title, experiences, report, originName(direct ? origin : 'dhaka'));

    const packages = dest.packages
      .filter((p) => p.durationDays <= dayCount + 1)
      .slice(0, 3)
      .map((p) => ({ slug: p.slug, title: p.title, durationDays: p.durationDays, price: Number(p.price) }));

    const plan: TripPlan = {
      input: { ...input, origin },
      origin: { slug: origin, name: originName(origin), direct },
      destination: { id: dest.id, name: dest.name, slug: dest.slug, heroImage: dest.heroImage, bestSeason: dest.bestSeason },
      dates: { start: isoDay(start), end: isoDay(end), days: dayCount, nights },
      rules: report,
      stay,
      alternatives,
      lines,
      days,
      totals: { verified, estimated, total, perPerson: round(total / travellers), budget, withinBudget },
      suggestions,
      packages,
    };

    if (userId && input.save) {
      const trip = await this.prisma.trip.create({
        data: {
          userId,
          destinations: [dest.slug],
          startDate: start,
          endDate: end,
          travellers,
          budget: budget ?? undefined,
          itinerary: plan as unknown as Prisma.InputJsonValue,
        },
      });
      plan.tripId = trip.id;
    }
    return plan;
  }

  private buildDays(
    dest: {
      name: string;
      areas: { name: string; description: string | null }[];
      routes: { name: string; description: string | null; durationHours: number; segments: { fromPoint: string; toPoint: string; distanceKm: Prisma.Decimal }[] }[];
    },
    start: Date,
    dayCount: number,
    stay: TripPlan['stay'],
    coach: string | undefined,
    experiences: Experience[],
    report: RuleReport,
    from = 'Dhaka',
  ): PlanDay[] {
    const days: PlanDay[] = [];
    const routes = [...dest.routes];
    const exp = [...experiences];
    const areas = [...dest.areas];
    const escort = report.escortSchedule;

    for (let i = 0; i < dayCount; i++) {
      const date = isoDay(addDays(start, i));
      const items: PlanDay['items'] = [];
      const first = i === 0;
      const last = i === dayCount - 1;

      if (first) {
        if (from !== dest.name) items.push({ time: '06:00', title: `Travel ${from} → ${dest.name}`, detail: coach ?? 'Own arrangement' });
        if (escort.length) items.push({ time: escort[0], title: 'Join the security convoy', detail: escort.join(' · ') });
        if (stay) items.push({ time: '13:00', title: `Check in · ${stay.title}`, detail: stay.area ? `Area: ${stay.area}` : undefined });
      }

      const route = !last || dayCount === 1 ? routes.shift() : undefined;
      if (route) {
        const km = route.segments.reduce((s, x) => s + Number(x.distanceKm), 0);
        items.push({
          time: first ? '15:00' : '09:00',
          title: route.name,
          detail: `${route.segments.map((s) => s.fromPoint).concat(route.segments.at(-1)?.toPoint ?? []).join(' → ')}${km ? ` · ${km.toFixed(0)} km` : ''}`,
        });
      } else if (!last && areas.length) {
        const area = areas.shift()!;
        items.push({ time: first ? '15:00' : '09:00', title: `Explore ${area.name}`, detail: area.description ?? undefined });
      }

      const e = !last || dayCount === 1 ? exp.shift() : undefined;
      if (e) items.push({ time: first ? '17:00' : '14:00', title: e.title, detail: e.description ?? undefined });

      if (last) {
        if (dayCount > 1 && stay) items.push({ time: '11:00', title: 'Check out', detail: stay.title });
        if (escort.length > 1) items.push({ time: escort[escort.length - 1], title: 'Return convoy', detail: 'Be at the assembly point 30 min early' });
        if (from !== dest.name) items.push({ time: dayCount === 1 ? '18:00' : '14:00', title: `Return to ${from}`, detail: coach ?? undefined });
      } else if (!first || dayCount > 1) {
        items.push({ time: '20:00', title: 'Dinner & rest' });
      }

      days.push({
        day: i + 1,
        date,
        title: first ? `Arrival in ${dest.name}` : last ? 'Departure day' : route?.name ?? `Day ${i + 1} in ${dest.name}`,
        items: items.sort((a, b) => a.time.localeCompare(b.time)),
      });
    }
    return days;
  }
}
