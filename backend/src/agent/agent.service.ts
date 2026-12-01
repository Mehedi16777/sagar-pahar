import Anthropic from '@anthropic-ai/sdk';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import { Injectable, Logger } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { z } from 'zod';
import { addDays, isoDay, toDay } from '../common/utils';
import { PrismaService } from '../prisma/prisma.service';
import { STYLES, TravelStyle } from '../planner/dto/plan.dto';
import { PlannerService, TripPlan } from '../planner/planner.service';

export type Lang = 'en' | 'bn';

export interface TripParams {
  destination: string | null;
  origin: string;
  startDate: string;
  endDate: string;
  travellers: number;
  budget: number | null;
  style: TravelStyle;
  interests: string[];
}

const DESTINATION_WORDS: Record<string, RegExp> = {
  'coxs-bazar': /cox|কক্স|kolatoli|inani|himchari/i,
  'saint-martin': /saint\s*martin|st\.?\s*martin|সেন্ট|মার্টিন|narikel|নারিকেল/i,
  'sajek-valley': /sajek|সাজেক|khagra|খাগড়া/i,
  bandarban: /bandarban|বান্দরবান|nilgiri|নীলগিরি|boga|বগা|keokradong/i,
  sylhet: /sylhet|সিলেট|jaflong|জাফলং|ratargul|রাতারগুল|bichanakandi|বিছানাকান্দি|lalakhal|লালাখাল/i,
  rangamati: /rangamati|রাঙামাটি|রাঙ্গামাটি|kaptai|কাপ্তাই|shuvolong|শুভলং/i,
};

/** "from Sylhet", "Sylhet to …" (but not "go to Sylhet to relax"), "সিলেট থেকে" — the city is where the traveller starts. */
const markedAsOrigin = (re: RegExp, text: string) =>
  new RegExp(`(?:from|frm)\\s+(?:${re.source})`, 'i').test(text) ||
  new RegExp(`(?<!to\\s)(?:${re.source})\\s+to\\s`, 'i').test(text) ||
  new RegExp(`(?:${re.source})\\s*(?:থেকে|হতে|theke|thake|hote)`, 'i').test(text);

const ORIGIN_WORDS: Record<string, RegExp> = {
  chattogram: /chattogram|chittagong|ctg|চট্টগ্রাম|চিটাগাং/i,
  sylhet: /sylhet|সিলেট/i,
  rajshahi: /rajshahi|রাজশাহী/i,
  khulna: /khulna|খুলনা/i,
  barishal: /barishal|barisal|বরিশাল/i,
  rangpur: /rangpur|রংপুর/i,
  mymensingh: /mymensingh|ময়মনসিংহ/i,
  dhaka: /dhaka|ঢাকা/i,
};

const INTEREST_WORDS: Record<string, RegExp> = {
  beach: /beach|sea|সমুদ্র|সৈকত/i,
  adventure: /adventure|trek|hike|ট্রেক|এডভেঞ্চার|surf|para/i,
  nature: /nature|hill|cloud|মেঘ|পাহাড়|forest/i,
  culture: /culture|tribe|temple|monastery|সংস্কৃতি/i,
  food: /food|seafood|খাবার|ভর্তা/i,
};

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
const normalizeDigits = (s: string) => s.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));

const ExtractSchema = z.object({
  destination: z.enum(['coxs-bazar', 'saint-martin', 'sajek-valley', 'bandarban', 'sylhet', 'rangamati']).nullable(),
  origin: z.string().nullable().describe('City the traveller starts from, lowercase English, e.g. dhaka, chattogram, sylhet'),
  startDate: z.string().nullable().describe('YYYY-MM-DD, or null if not mentioned'),
  nights: z.number().int().nullable(),
  travellers: z.number().int().nullable(),
  budget: z.number().nullable().describe('Total budget in BDT'),
  style: z.enum(STYLES).nullable(),
  interests: z.array(z.enum(['beach', 'adventure', 'nature', 'culture', 'food'])),
});

/**
 * The travel agent. The deterministic planner decides prices, rules and availability;
 * Claude (when ANTHROPIC_API_KEY is set) only reads the request and explains the plan.
 * Without a key everything still works through the rule-based parser and templates.
 */
@Injectable()
export class AgentService {
  private readonly log = new Logger(AgentService.name);
  private readonly client = process.env.ANTHROPIC_API_KEY ? new Anthropic() : null;
  private readonly model = process.env.ANTHROPIC_MODEL || 'claude-opus-5-5';

  constructor(
    private readonly prisma: PrismaService,
    private readonly planner: PlannerService,
  ) {}

  get mode(): 'llm' | 'rules' {
    return this.client ? 'llm' : 'rules';
  }

  async ask(message: string, lang: Lang, userId?: string) {
    const steps: Record<string, unknown>[] = [];
    const params = await this.extract(message);
    steps.push({ step: 'extract', mode: this.mode, params });

    if (!params.destination) {
      const reply =
        lang === 'bn'
          ? 'কোথায় যেতে চান বলুন — কক্সবাজার, সেন্ট মার্টিন, সাজেক, বান্দরবান, সিলেট নাকি রাঙামাটি? সাথে তারিখ, কতজন আর বাজেট জানালে পুরো প্ল্যান বানিয়ে দেব।'
          : "Where would you like to go — Cox's Bazar, Saint Martin, Sajek, Bandarban, Sylhet or Rangamati? Add dates, group size and budget and I'll build the full plan.";
      await this.record(userId, message, steps, 'NEEDS_INPUT');
      return { mode: this.mode, params, plan: null, reply };
    }

    const plan = await this.planner.plan(
      {
        destination: params.destination,
        origin: params.origin,
        startDate: params.startDate,
        endDate: params.endDate,
        travellers: params.travellers,
        budget: params.budget ?? undefined,
        style: params.style,
        interests: params.interests,
      },
      userId,
    );
    steps.push({ step: 'plan', status: plan.rules.status, total: plan.totals.total });

    const reply = await this.narrate(plan, lang);
    await this.record(userId, message, steps, 'DONE');
    return { mode: this.mode, params, plan, reply };
  }

  /** Turn free text (Bangla or English) into planner parameters. */
  async extract(message: string): Promise<TripParams> {
    const fallback = this.parseRules(message);
    if (!this.client) return fallback;
    try {
      const today = isoDay(new Date());
      const response = await this.client.messages.parse({
        model: this.model,
        max_tokens: 1000,
        output_config: { effort: 'low', format: zodOutputFormat(ExtractSchema) },
        messages: [
          {
            role: 'user',
            content:
              `Today is ${today}. Extract the trip request below for a Bangladesh travel planner. ` +
              `Destinations: coxs-bazar (Cox's Bazar), saint-martin (Saint Martin's Island), sajek-valley (Sajek), bandarban, ` +
              `sylhet (Sylhet, incl. Jaflong, Ratargul, Bichanakandi, Lalakhal), rangamati (Rangamati, incl. Kaptai Lake). ` +
              `Origin is the city they travel from (default dhaka if not stated); a city named with "from"/"থেকে" is the origin, not the destination. ` +
              `The message may be in Bangla, English or Banglish. Use null for anything not stated.\n\n<request>${message}</request>`,
          },
        ],
      });
      if (response.stop_reason === 'refusal' || !response.parsed_output) return fallback;
      const out = response.parsed_output;
      const start = out.startDate && !Number.isNaN(Date.parse(out.startDate)) ? toDay(out.startDate) : toDay(fallback.startDate);
      const nights = out.nights ?? Math.round((toDay(fallback.endDate).getTime() - toDay(fallback.startDate).getTime()) / 86_400_000);
      return {
        destination: out.destination ?? fallback.destination,
        origin: (out.origin ?? fallback.origin).toLowerCase(),
        startDate: isoDay(start),
        endDate: isoDay(addDays(start, Math.max(0, Math.min(14, nights)))),
        travellers: Math.max(1, Math.min(30, out.travellers ?? fallback.travellers)),
        budget: out.budget ?? fallback.budget,
        style: out.style ?? fallback.style,
        interests: out.interests.length ? out.interests : fallback.interests,
      };
    } catch (err) {
      this.log.warn(`Claude extraction failed, using rule parser: ${(err as Error).message}`);
      return fallback;
    }
  }

  /** Friendly explanation of a finished plan. Numbers always come from the plan itself. */
  async narrate(plan: TripPlan, lang: Lang): Promise<string> {
    const template = this.template(plan, lang);
    if (!this.client) return template;
    try {
      const facts = {
        destination: plan.destination.name,
        from: plan.origin.name,
        dates: plan.dates,
        travellers: plan.input.travellers,
        style: plan.input.style,
        status: plan.rules.status,
        rules: plan.rules.findings.map((f) => `${f.level}: ${f.title} — ${f.message}`),
        stay: plan.stay?.title ?? null,
        total: plan.totals.total,
        perPerson: plan.totals.perPerson,
        budget: plan.totals.budget,
        days: plan.days.map((d) => `${d.title}: ${d.items.map((i) => i.title).join(', ')}`),
        suggestions: plan.suggestions,
      };
      const response = await this.client.beta.messages.create({
        model: this.model,
        max_tokens: 2000,
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        output_config: { effort: 'low' },
        system:
          'You are Sagar–Pahar, a friendly Bangladeshi travel agent. Summarise the trip plan you are given in 4–6 short sentences. ' +
          'Use only the facts provided — never invent prices, places, rules or availability. Mention any BLOCK or WARN rule plainly. ' +
          'Amounts are in Bangladeshi Taka (৳). End by reminding the traveller that nothing is booked until they approve.',
        messages: [
          {
            role: 'user',
            content: `Write the summary in ${lang === 'bn' ? 'Bangla' : 'English'}.\n\n<plan>${JSON.stringify(facts)}</plan>`,
          },
        ],
      });
      if (response.stop_reason === 'refusal') return template;
      const text = response.content
        .map((b) => (b.type === 'text' ? b.text : ''))
        .join('')
        .trim();
      return text || template;
    } catch (err) {
      this.log.warn(`Claude narration failed, using template: ${(err as Error).message}`);
      return template;
    }
  }

  parseRules(raw: string): TripParams {
    const text = normalizeDigits(raw);
    // Sylhet is both an origin and a destination, so settle the origin first when the text marks it
    const marked = Object.entries(ORIGIN_WORDS).find(([, re]) => markedAsOrigin(re, text))?.[0];
    const elsewhere = Object.entries(DESTINATION_WORDS).find(([slug, re]) => slug !== marked && re.test(text))?.[0];
    // a trip inside the traveller's own area, e.g. "from Sylhet to Jaflong"
    const withinOrigin =
      marked && DESTINATION_WORDS[marked]?.test(text.replace(new RegExp(ORIGIN_WORDS[marked].source, 'gi'), ''));
    const destination = elsewhere ?? (withinOrigin ? marked! : null);
    const origin = marked ?? Object.entries(ORIGIN_WORDS).find(([slug, re]) => slug !== destination && re.test(text))?.[0] ?? 'dhaka';

    const dateMatch = text.match(/(\d{4}-\d{2}-\d{2})/);
    const today = toDay(new Date());
    let start = dateMatch && !Number.isNaN(Date.parse(dateMatch[1])) ? toDay(dateMatch[1]) : addDays(today, 7);
    if (start < today) start = addDays(today, 7);

    const nightsMatch = text.match(/(\d+)\s*(?:nights?|rat|raat|রাত)/i);
    const daysMatch = text.match(/(\d+)\s*(?:days?|din|দিন)/i);
    const nights = nightsMatch ? Number(nightsMatch[1]) : daysMatch ? Math.max(0, Number(daysMatch[1]) - 1) : 2;

    const peopleMatch = text.match(/(\d+)\s*(?:people|persons?|pax|guests?|travell?ers?|friends|jon|jn|জন)/i);
    const travellers = peopleMatch ? Number(peopleMatch[1]) : /couple|honeymoon|দুজন/i.test(text) ? 2 : 2;

    let budget: number | null = null;
    const budgetMatch =
      text.match(/(?:budget|বাজেট)\D{0,6}(\d[\d,]*)\s*(k|হাজার)?/i) ??
      text.match(/(\d[\d,]*)\s*(k|tk|taka|৳|টাকা|bdt|হাজার)/i);
    if (budgetMatch) {
      const n = Number(budgetMatch[1].replace(/,/g, ''));
      budget = /k|হাজার/i.test(budgetMatch[2] ?? '') ? n * 1000 : n;
    }

    const style: TravelStyle = /luxury|premium|5\s*star|বিলাসবহুল/i.test(text)
      ? 'premium'
      : /cheap|budget|low cost|সস্তা|কম খরচ/i.test(text)
        ? 'budget'
        : 'standard';
    const interests = Object.entries(INTEREST_WORDS)
      .filter(([, re]) => re.test(text))
      .map(([k]) => k);

    return {
      destination,
      origin,
      startDate: isoDay(start),
      endDate: isoDay(addDays(start, Math.max(0, Math.min(14, nights)))),
      travellers: Math.max(1, Math.min(30, travellers)),
      budget,
      style,
      interests,
    };
  }

  private template(plan: TripPlan, lang: Lang): string {
    const t = plan.totals;
    const money = (n: number) => `৳${n.toLocaleString('en-IN')}`;
    const blocks = plan.rules.findings.filter((f) => f.level === 'BLOCK');
    const warns = plan.rules.findings.filter((f) => f.level === 'WARN');
    if (lang === 'bn') {
      return [
        `${plan.origin.name} থেকে ${plan.destination.name} — ${plan.dates.days} দিন ${plan.dates.nights} রাত, ${plan.input.travellers} জনের জন্য প্ল্যান তৈরি।`,
        plan.stay ? `থাকা: ${plan.stay.title}।` : '',
        `মোট আনুমানিক খরচ ${money(t.total)} (জনপ্রতি ${money(t.perPerson)})।`,
        blocks.length ? `সতর্কতা: ${blocks[0].message}` : warns.length ? `মনে রাখুন: ${warns[0].message}` : '',
        'আপনি অনুমোদন না দেওয়া পর্যন্ত কিছুই বুক হবে না।',
      ]
        .filter(Boolean)
        .join(' ');
    }
    return [
      `Here's a ${plan.dates.days}-day, ${plan.dates.nights}-night ${plan.destination.name} plan for ${plan.input.travellers}, starting from ${plan.origin.name}.`,
      plan.stay ? `You'll stay at ${plan.stay.title}.` : '',
      `Estimated total ${money(t.total)} (${money(t.perPerson)} per person)${t.budget !== null ? (t.withinBudget ? ', within your budget' : `, over your ${money(t.budget)} budget`) : ''}.`,
      blocks.length ? `Heads up: ${blocks[0].message}` : warns.length ? `Note: ${warns[0].message}` : '',
      'Nothing is booked until you approve it.',
    ]
      .filter(Boolean)
      .join(' ');
  }

  private async record(userId: string | undefined, request: string, steps: unknown[], status: string) {
    await this.prisma.agentRun.create({
      data: { userId, request: request.slice(0, 2000), steps: steps as Prisma.InputJsonValue, status },
    });
  }
}
