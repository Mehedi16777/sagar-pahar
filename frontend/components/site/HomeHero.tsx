"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Globe, MapPin, Navigation, Search, ShieldCheck, Sparkles, Star, Users } from "lucide-react";
import { addDaysIso, isoDay } from "@/lib/format";

const ACCENTS = ["#fbbf24", "#22d3ee", "#34d399", "#c4b5fd", "#fda4af"];

function Rotating({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (words.length < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [words.length]);
  if (!words.length) return null;
  return (
    <span className="relative inline-flex h-[1.15em] items-center justify-center overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[i]}
          initial={{ y: "70%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-70%", opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ color: ACCENTS[i % ACCENTS.length] }}
          className="inline-block whitespace-nowrap"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function HomeHero({
  destinations,
  origins,
  kicker,
  title,
  subtitle,
}: {
  destinations: { name: string; slug: string }[];
  origins: { name: string; slug: string }[];
  kicker: string;
  title: string;
  subtitle: string;
}) {
  const router = useRouter();
  const [origin, setOrigin] = useState(origins[0]?.slug ?? "dhaka");
  const [dest, setDest] = useState(destinations[0]?.slug ?? "");
  const [start, setStart] = useState(isoDay(7));
  const [end, setEnd] = useState(isoDay(9));
  const [travellers, setTravellers] = useState(2);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const q = new URLSearchParams({ origin, destination: dest, start, end: end < start ? start : end, travellers: String(travellers) });
    router.push(`/plan?${q}`);
  }

  return (
    <section className="relative">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/destinations/hero.jpg')" }} />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0c2a66]/70 via-[#0c2a66]/55 to-[#0c2a66]/85" />
      <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-20 text-center text-white sm:px-6 sm:pt-24">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium backdrop-blur"
        >
          <Sparkles className="h-3.5 w-3.5" /> {kicker}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl"
        >
          {title}
          <br />
          <Rotating words={destinations.map((d) => d.name)} />
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mx-auto mt-5 max-w-xl text-lg text-white/85">
          {subtitle}
        </motion.p>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mx-auto mt-10 grid max-w-5xl gap-1 rounded-2xl bg-white p-2.5 text-left text-ink shadow-2xl sm:grid-cols-2 lg:grid-cols-[1fr_1.2fr_1fr_1fr_0.9fr_auto] lg:items-center"
        >
          <label className="flex items-center gap-2.5 rounded-xl px-4 py-2.5 hover:bg-slate-50">
            <Navigation className="h-5 w-5 shrink-0 text-brand" />
            <span className="min-w-0 flex-1">
              <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">From</span>
              <select value={origin} onChange={(e) => setOrigin(e.target.value)} className="w-full bg-transparent text-sm font-medium outline-none">
                {origins.map((o) => (
                  <option key={o.slug} value={o.slug}>{o.name}</option>
                ))}
              </select>
            </span>
          </label>
          <label className="flex items-center gap-2.5 rounded-xl px-4 py-2.5 hover:bg-slate-50">
            <MapPin className="h-5 w-5 shrink-0 text-brand" />
            <span className="min-w-0 flex-1">
              <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">Going to</span>
              <select value={dest} onChange={(e) => setDest(e.target.value)} className="w-full bg-transparent text-sm font-medium outline-none">
                {destinations.map((d) => (
                  <option key={d.slug} value={d.slug}>{d.name}</option>
                ))}
              </select>
            </span>
          </label>
          <label className="flex items-center gap-2.5 rounded-xl px-4 py-2.5 hover:bg-slate-50">
            <CalendarCheck className="h-5 w-5 shrink-0 text-brand" />
            <span className="min-w-0 flex-1">
              <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">Check in</span>
              <input
                type="date"
                min={isoDay(0)}
                value={start}
                onChange={(e) => {
                  setStart(e.target.value);
                  if (end < e.target.value) setEnd(addDaysIso(e.target.value, 2));
                }}
                className="w-full bg-transparent text-sm font-medium outline-none"
              />
            </span>
          </label>
          <label className="flex items-center gap-2.5 rounded-xl px-4 py-2.5 hover:bg-slate-50">
            <CalendarCheck className="h-5 w-5 shrink-0 text-brand" />
            <span className="min-w-0 flex-1">
              <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">Check out</span>
              <input type="date" min={start} value={end} onChange={(e) => setEnd(e.target.value)} className="w-full bg-transparent text-sm font-medium outline-none" />
            </span>
          </label>
          <label className="flex items-center gap-2.5 rounded-xl px-4 py-2.5 hover:bg-slate-50">
            <Users className="h-5 w-5 shrink-0 text-brand" />
            <span className="min-w-0 flex-1">
              <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">Travellers</span>
              <select value={travellers} onChange={(e) => setTravellers(Number(e.target.value))} className="w-full bg-transparent text-sm font-medium outline-none">
                {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>{n} traveller{n > 1 ? "s" : ""}</option>
                ))}
              </select>
            </span>
          </label>
          <button className="flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-dark lg:col-span-1">
            <Search className="h-4 w-4" /> Plan trip
          </button>
        </motion.form>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-white/80">
          <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4" /> Approval-controlled</span>
          <span className="flex items-center gap-1.5"><Globe className="h-4 w-4" /> Bangla &amp; English</span>
          <span className="flex items-center gap-1.5"><Star className="h-4 w-4" /> Verified operators</span>
        </div>
      </div>
    </section>
  );
}
