import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Globe,
  MessageSquareText,
  Quote,
  Route,
  ShieldCheck,
  Sparkles,
  Star,
  Wallet,
} from "lucide-react";
import HomeHero from "@/components/site/HomeHero";
import Reveal from "@/components/site/Reveal";
import { DestinationCard, Empty, ListingCard, PackageCard, SectionHead } from "@/components/site/ui";
import { api } from "@/lib/api";
import type { HomeData, Origin } from "@/lib/types";

const steps = [
  { icon: MessageSquareText, title: "Tell us your trip", desc: "Write in Bangla or English — dates, budget, who's going." },
  { icon: Sparkles, title: "AI builds a plan", desc: "A rule-checked itinerary with routes, stays and costs." },
  { icon: CalendarCheck, title: "Review & tweak", desc: "Swap stays and style — the plan re-checks itself." },
  { icon: ShieldCheck, title: "Approve to book", desc: "Nothing is booked or paid without your confirmation." },
];

const features = [
  { icon: Sparkles, title: "Agentic planning", desc: "One conversation turns into a full, coordinated trip." },
  { icon: ShieldCheck, title: "Rule & advisory aware", desc: "Closures and seasonal limits block conflicting plans." },
  { icon: Route, title: "Smart ride routes", desc: "Curated routes with real distances and convoy timings." },
  { icon: Wallet, title: "Transparent budget", desc: "Itemised costs — provider prices separated from estimates." },
  { icon: Globe, title: "Bangla + English", desc: "Ask anything; every rule cites its source and date." },
  { icon: Star, title: "Local experiences", desc: "Verified operators, water sports, guides and homestays." },
];

export default async function Home() {
  const [data, origins] = await Promise.all([
    api<HomeData>("/home").catch(() => null),
    api<Origin[]>("/planner/origins").catch(() => [{ slug: "dhaka", name: "Dhaka" }]),
  ]);
  if (!data) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24">
        <Empty title="We can't reach the travel service right now" sub="Please refresh in a moment." />
      </div>
    );
  }
  const home = data.settings.home;
  const stats = [
    { n: data.stats.destinations, l: "Destinations" },
    { n: data.stats.listings, l: "Stays, rides & guides" },
    { n: data.stats.packages, l: "Tour packages" },
    { n: data.stats.travellers, l: "Travellers booked" },
  ];

  return (
    <>
      <HomeHero
        destinations={data.destinations.map((d) => ({ name: d.name, slug: d.slug }))}
        origins={origins}
        kicker={home?.heroKicker ?? "Agentic AI travel for Bangladesh"}
        title={home?.heroTitle ?? "Plan your trip to"}
        subtitle={home?.heroSubtitle ?? "AI-planned, rule-aware and approval-controlled — in one conversation."}
      />

      <section id="destinations" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <SectionHead kicker="Popular destinations" title="Where do you want to go?" sub="Each destination has its own seasons, permits and schedules — the planner keeps them in check." />
        </Reveal>
        <Reveal stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.destinations.map((d) => (
            <DestinationCard key={d.id} d={d} />
          ))}
        </Reveal>
      </section>

      {data.featuredPackages.length > 0 && (
        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHead align="left" kicker="Tour packages" title="Ready-made trips, fairly priced" sub="Transport, stays and guides bundled — book in a few taps." />
              <Link href="/packages" className="flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
                All packages <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <Reveal stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.featuredPackages.map((p) => (
                <PackageCard key={p.id} p={p} />
              ))}
            </Reveal>
          </div>
        </section>
      )}

      <section id="how" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <SectionHead kicker="How it works" title="From a sentence to a booked trip" sub="The AI suggests. A deterministic backend decides prices, rules and bookings." />
        </Reveal>
        <Reveal stagger className="mt-12 grid gap-6 md:grid-cols-4">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="relative h-full rounded-xl border border-slate-200 bg-white p-6">
                <span className="absolute right-5 top-4 text-4xl font-black text-slate-100">{i + 1}</span>
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-soft text-brand">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{s.desc}</p>
              </div>
            );
          })}
        </Reveal>
        <div className="mt-10 text-center">
          <Link href="/plan" className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark">
            <Sparkles className="h-4 w-4" /> Try the AI planner
          </Link>
        </div>
      </section>

      {data.featuredStays.length > 0 && (
        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHead align="left" kicker="Top-rated stays" title="Hotels, cottages & homestays" sub="Live room inventory with weekend pricing." />
              <Link href="/stays" className="flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
                All stays <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <Reveal stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.featuredStays.map((l) => (
                <ListingCard key={l.id} l={l} />
              ))}
            </Reveal>
          </div>
        </section>
      )}

      <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <SectionHead kicker="Why Sagar Pahar" title="Built for real-world trip rules" sub="Not a chatbot bolted on — a coordinated, rule-aware planning engine." />
        </Reveal>
        <Reveal stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="h-full rounded-xl border border-slate-200 bg-white p-6 transition hover:shadow-md">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-soft text-brand">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{f.desc}</p>
              </div>
            );
          })}
        </Reveal>
      </section>

      {data.testimonials.length > 0 && (
        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <SectionHead kicker="Traveller stories" title="Trips that went to plan" />
            </Reveal>
            <Reveal stagger className="mt-12 grid gap-6 md:grid-cols-3">
              {data.testimonials.map((t) => (
                <figure key={t.id} className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6">
                  <Quote className="h-6 w-6 text-brand/30" />
                  <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">{t.comment}</blockquote>
                  <figcaption className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-sm font-semibold">{t.authorName}</p>
                      <p className="text-xs text-slate-500">
                        {t.authorCity}
                        {t.destination ? ` · ${t.destination.name}` : ""}
                      </p>
                    </div>
                    <span className="flex">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      <section className="bg-gradient-to-br from-brand-dark to-brand py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-8 border-b border-white/15 pb-12 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.l} className="text-center">
                <p className="text-4xl font-extrabold">{s.n.toLocaleString("en-IN")}</p>
                <p className="mt-1 text-sm text-white/70">{s.l}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col items-center justify-between gap-6 pt-12 text-center md:flex-row md:text-left">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Ready to plan your Sagar–Pahar trip?</h2>
              <p className="mt-2 text-white/80">Start in Bangla or English. See the full plan before you commit.</p>
            </div>
            <Link href="/plan" className="flex shrink-0 items-center gap-2 rounded-lg bg-white px-7 py-3.5 text-sm font-bold text-brand-dark">
              Start planning <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
