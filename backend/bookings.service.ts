import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BookingStatus, Prisma } from '@prisma/client';
import { AuthUser } from '../common/decorators';
import { addDays, daysBetween, eachDay, isoDay, randomCode, toDay } from '../common/utils';
import { PlannerService } from '../planner/planner.service';
import { PrismaService } from '../prisma/prisma.service';
import { RulesService } from '../rules/rules.service';
import { CreateBookingDto, PayDto, QuoteDto } from './dto/booking.dto';

export interface QuoteItem {
  kind: 'package' | 'listing' | 'plan-line';
  refId?: string;
  title: string;
  detail: string;
  amount: number;
  /** listing slot reservations, restored on cancel */
  reserve?: { listingId: string; dates: string[]; units: number };
}

export interface Quote {
  type: string;
  title: string;
  destination: { id: string; name: string; slug: string };
  startDate: string;
  endDate: string;
  travellers: number;
  items: QuoteItem[];
  total: number;
  rules: ReturnType<RulesService['evaluate']>;
}

const STAY_TYPES = ['HOTEL', 'COTTAGE', 'HOMESTAY'];
const PAY_METHODS = { bkash: 'bKash (sandbox)', nagad: 'Nagad (sandbox)', card: 'Card (sandbox)' };

@Injectable()
export class BookingsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly rules: RulesService,
    private readonly planner: PlannerService,
  ) {}

  /** Prices are always computed here from the database — never taken from the client. */
  async quote(dto: QuoteDto): Promise<Quote> {
    const start = toDay(dto.startDate);
    if (start < toDay(new Date())) throw new BadRequestException('Travel date cannot be in the past');

    if (dto.type === 'PACKAGE') {
      const pkg = await this.prisma.tourPackage.findFirst({
        where: { id: dto.packageId, active: true },
        include: { destination: { include: { rules: true, advisories: true } } },
      });
      if (!pkg) throw new NotFoundException('Package not found');
      if (dto.travellers < pkg.minGroup || dto.travellers > pkg.maxGroup) {
        throw new BadRequestException(`This package takes ${pkg.minGroup}–${pkg.maxGroup} travellers`);
      }
      const end = addDays(start, pkg.durationDays - 1);
      const price = Number(pkg.price);
      return {
        type: 'PACKAGE',
        title: pkg.title,
        destination: { id: pkg.destination.id, name: pkg.destination.name, slug: pkg.destination.slug },
        startDate: isoDay(start),
        endDate: isoDay(end),
        travellers: dto.travellers,
        items: [
          {
            kind: 'package',
            refId: pkg.id,
            title: pkg.title,
            detail: `${dto.travellers} × ৳${price.toLocaleString('en-IN')} · ${pkg.durationDays}D/${pkg.nights}N`,
            amount: price * dto.travellers,
          },
        ],
        total: price * dto.travellers,
        rules: this.rules.evaluate(pkg.destination.rules, pkg.destination.advisories, start, end),
      };
    }

    if (dto.type === 'LISTING') {
      const listing = await this.prisma.listing.findFirst({
        where: { id: dto.listingId, active: true },
        include: { destination: { include: { rules: true, advisories: true } } },
      });
      if (!listing) throw new NotFoundException('Listing not found');

      const isStay = STAY_TYPES.includes(listing.type);
      const end = dto.endDate ? toDay(dto.endDate) : isStay ? addDays(start, 1) : start;
      const nights = daysBetween(start, end);
      if (isStay && nights < 1) throw new BadRequestException('Check-out must be after check-in');
      if (nights > 14) throw new BadRequestException('Bookings can be at most 14 nights');

      const units = Math.max(dto.units ?? 1, Math.ceil(dto.travellers / Math.max(1, listing.capacity)));
      const base = Number(listing.basePrice);
      let amount: number;
      let detail: string;
      let reserve: QuoteItem['reserve'];

      if (isStay || listing.priceUnit === 'PER_NIGHT') {
        const dates = eachDay(start, end).slice(0, -1);
        const avail = await this.prisma.availability.findMany({
          where: { listingId: listing.id, date: { in: dates } },
        });
        let sum = 0;
        for (const d of dates) {
          const a = avail.find((x) => isoDay(x.date) === isoDay(d));
          if (a && a.slots < units) throw new ConflictException(`Not enough rooms left on ${isoDay(d)}`);
          sum += a ? Number(a.price) : base;
        }
        amount = sum * units;
        detail = `${units} room${units > 1 ? 's' : ''} × ${nights} night${nights > 1 ? 's' : ''}`;
        reserve = { listingId: listing.id, dates: dates.map(isoDay), units };
      } else if (listing.priceUnit === 'PER_PERSON') {
        amount = base * dto.travellers;
        detail = `${dto.travellers} × ৳${base.toLocaleString('en-IN')}`;
      } else if (listing.priceUnit === 'PER_DAY') {
        const days = Math.max(1, nights + 1);
        amount = base * days * units;
        detail = `${units} × ${days} day(s)`;
      } else {
        amount = base * units;
        detail = `${units} group(s) of up to ${listing.capacity}`;
      }

      return {
        type: 'LISTING',
        title: listing.title,
        destination: { id: listing.destination.id, name: listing.destination.name, slug: listing.destination.slug },
        startDate: isoDay(start),
        endDate: isoDay(end),
        travellers: dto.travellers,
        items: [{ kind: 'listing', refId: listing.id, title: listing.title, detail, amount, reserve }],
        total: amount,
        rules: this.rules.evaluate(listing.destination.rules, listing.destination.advisories, start, end),
      };
    }

    // PLAN: book the verified (provider-priced) lines of an AI plan
    if (!dto.endDate) throw new BadRequestException('End date is required for a trip plan');
    const plan = await this.planner.plan({
      destination: dto.destination!,
      startDate: dto.startDate,
      endDate: dto.endDate,
      travellers: dto.travellers,
      style: dto.style ?? 'standard',
      origin: dto.origin ?? 'dhaka',
    });
    const items: QuoteItem[] = plan.lines
      .filter((l) => l.verified)
      .map((l) => ({
        kind: 'plan-line' as const,
        refId: l.refId,
        title: l.title,
        detail: l.detail,
        amount: l.amount,
        reserve:
          l.category === 'stay' && plan.stay
            ? {
                listingId: plan.stay.id,
                dates: eachDay(toDay(plan.dates.start), toDay(plan.dates.end)).slice(0, -1).map(isoDay),
                units: plan.stay.units,
              }
            : undefined,
      }));
    return {
      type: 'PLAN',
      title: `${plan.destination.name} trip · ${plan.dates.days}D/${plan.dates.nights}N`,
      destination: { id: plan.destination.id, name: plan.destination.name, slug: plan.destination.slug },
      startDate: plan.dates.start,
      endDate: plan.dates.end,
      travellers: dto.travellers,
      items,
      total: items.reduce((s, i) => s + i.amount, 0),
      rules: plan.rules,
    };
  }

  async create(user: AuthUser, dto: CreateBookingDto) {
    const existing = await this.prisma.booking.findUnique({ where: { idempotencyKey: dto.idempotencyKey } });
    if (existing) {
      if (existing.userId !== user.id) throw new ConflictException('Duplicate request key');
      return existing;
    }

    const quote = await this.quote(dto);
    if (quote.rules.status === 'BLOCKED') {
      const block = quote.rules.findings.find((f) => f.level === 'BLOCK');
      throw new BadRequestException(`Cannot book: ${block?.message ?? 'an active rule blocks these dates'}`);
    }

    return this.prisma.$transaction(async (tx) => {
      for (const item of quote.items) {
        if (!item.reserve) continue;
        for (const date of item.reserve.dates) {
          // only listings with explicit inventory rows are slot-limited
          const updated = await tx.availability.updateMany({
            where: { listingId: item.reserve.listingId, date: new Date(date), slots: { gte: item.reserve.units } },
            data: { slots: { decrement: item.reserve.units } },
          });
          const row = await tx.availability.findUnique({
            where: { listingId_date: { listingId: item.reserve.listingId, date: new Date(date) } },
          });
          if (row && updated.count === 0) throw new ConflictException(`Sold out on ${date} — please pick other dates`);
        }
      }

      const booking = await tx.booking.create({
        data: {
          code: randomCode('SP'),
          type: dto.type,
          userId: user.id,
          status: 'PENDING',
          idempotencyKey: dto.idempotencyKey,
          items: { title: quote.title, destination: quote.destination, lines: quote.items } as unknown as Prisma.InputJsonValue,
          totalEstimate: quote.total,
          travelDate: new Date(quote.startDate),
          endDate: new Date(quote.endDate),
          travellers: dto.travellers,
          contactName: dto.contactName,
          contactPhone: dto.contactPhone,
          note: dto.note,
        },
      });
      await tx.auditLog.create({
        data: { userId: user.id, action: 'booking.create', detail: { code: booking.code, total: quote.total } },
      });
      return booking;
    });
  }

  listMine(userId: string) {
    return this.prisma.booking.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: { payment: true },
    });
  }

  async get(user: AuthUser, idOrCode: string) {
    const booking = await this.prisma.booking.findFirst({
      where: { OR: [{ id: idOrCode }, { code: idOrCode }] },
      include: { payment: true, user: { select: { name: true, email: true } } },
    });
    if (!booking) throw new NotFoundException('Booking not found');
    if (booking.userId !== user.id && user.role !== 'ADMIN') throw new ForbiddenException();
    return booking;
  }

  /** Sandbox payment: records a simulated transaction and confirms the booking. */
  async pay(user: AuthUser, idOrCode: string, dto: PayDto) {
    const booking = await this.get(user, idOrCode);
    if (booking.status !== 'PENDING') throw new BadRequestException(`Booking is ${booking.status.toLowerCase()}`);
    if (booking.payment) throw new ConflictException('Already paid');

    return this.prisma.$transaction(async (tx) => {
      await tx.paymentSandboxRecord.create({
        data: {
          bookingId: booking.id,
          amount: booking.totalEstimate,
          method: PAY_METHODS[dto.method],
          reference: randomCode('SBX', 10),
        },
      });
      await tx.auditLog.create({ data: { userId: user.id, action: 'booking.pay', detail: { code: booking.code } } });
      return tx.booking.update({
        where: { id: booking.id },
        data: { status: 'CONFIRMED' },
        include: { payment: true },
      });
    });
  }

  async cancel(user: AuthUser, idOrCode: string) {
    const booking = await this.get(user, idOrCode);
    if (!['PENDING', 'CONFIRMED'].includes(booking.status)) {
      throw new BadRequestException(`Booking is already ${booking.status.toLowerCase()}`);
    }
    if (user.role !== 'ADMIN' && booking.travelDate && booking.travelDate <= toDay(new Date())) {
      throw new BadRequestException('Trips that have started cannot be cancelled online');
    }
    return this.setStatus(booking.id, 'CANCELLED', user.id);
  }

  /** Status change with inventory bookkeeping; shared by travellers and admins. */
  async setStatus(id: string, status: BookingStatus, actorId: string) {
    const booking = await this.prisma.booking.findUnique({ where: { id }, include: { payment: true } });
    if (!booking) throw new NotFoundException('Booking not found');
    const releases = ['CANCELLED', 'DECLINED'].includes(status) && !['CANCELLED', 'DECLINED'].includes(booking.status);

    return this.prisma.$transaction(async (tx) => {
      if (releases) {
        const lines = ((booking.items as { lines?: QuoteItem[] })?.lines ?? []).filter((l) => l.reserve);
        for (const line of lines) {
          await tx.availability.updateMany({
            where: { listingId: line.reserve!.listingId, date: { in: line.reserve!.dates.map((d) => new Date(d)) } },
            data: { slots: { increment: line.reserve!.units } },
          });
        }
        if (booking.payment) {
          await tx.paymentSandboxRecord.update({ where: { id: booking.payment.id }, data: { status: 'REFUNDED' } });
        }
      }
      await tx.auditLog.create({
        data: { userId: actorId, action: 'booking.status', detail: { code: booking.code, from: booking.status, to: status } },
      });
      return tx.booking.update({ where: { id }, data: { status }, include: { payment: true } });
    });
  }
}
