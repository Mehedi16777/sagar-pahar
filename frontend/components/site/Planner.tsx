"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BadgeCheck,
  Bot,
  CalendarDays,
  CheckCircle2,
  Clock,
  Lightbulb,
  Loader2,
  MessageSquareText,
  Save,
  SlidersHorizontal,
  Sparkles,
  Wallet,
} from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { addDaysIso, isoDay, taka } from "@/lib/format";
import type { TravelStyle, TripPlan } from "@/lib/types";
import { cn } from "@/lib/utils";
import { RuleList, StatusPill } from "./ui";

const INTERESTS = ["beach", "adventure", "nature", "culture", "food"];
const EXAMPLES = [
  "আমরা ঢাকা থেকে ৪ জন বন্ধু ৩ দিনের জন্য সাজেক যেতে চাই, বাজেট ২৫০০০ টাকা",
  "From Chattogram to Cox's Bazar, 2 nights for a couple, luxury, love seafood",
  "Saint Martin day trip for 3 people in November",
  "Bandarban trek 4 days for 2, adventure, budget 30k",
  "সিলেট থেকে রাঙামাটি ৩ দিন ২ জন, কাপ্তাই লেকে বোট ট্রিপ",
  "Dhaka to Sylhet 3 days for 4, tea gardens and Jaflong",
];

interface Props {
  destinations: { slug: string; name: string; bestSeason: string }[];
  origins: { slug: string; name: string }[];
  initial: { destination?: string; origin?: string; start?: string; end?: string; travellers?: number; autorun: boolean };
}

export default function Planner({ destinations, origins, initial }: Props) {
  const router = useRouter();
  const { user } = useAuth();
  const [tab, setTab] = useState<"form" | "chat">("form");
  const [origin, setOrigin] = useState(initial.origin ?? origins[0]?.slug ?? "dhaka");
  const [destination, setDestination] = useState(initial.destination ?? destinations[0]?.slug ?? "");
  const [start, setStart] = useState(initial.start ?? isoDay(7));
  const [end, setEnd] = useState(initial.end ?? isoDay(9));
  const [travellers, setTravellers] = useState(initial.travellers ?? 2);
  const [budget, setBudget] = useState("");
  const [style, setStyle] = useState<TravelStyle>("standard");
  const [interests, setInterests] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [lang, setLang] = useState<"en" | "bn">("en");
  const [plan, setPlan] = useState<TripPlan | null>(null);
  const [reply, setReply] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const ran = useRef(false);

  async function runPlan(save = false) {
    setLoading(true);
    setError("");
    setSaved("");
    try {
      const p = await api<TripPlan>("/planner/plan", {
        method: "POST",
        json: {
          destination,
          origin,
          startDate: start,
          endDate: end < start ? start : end,
          travellers,
          budget: budget ? Number(budget) : undefined,
          style,
          interests,
          save,
        },
      });
      setPlan(p);
      setReply(p.summary ?? "");
      if (save && p.tripId) setSaved("Trip saved to your account.");
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  async function ask() {
    if (message.trim().length < 3) return;
    setLoading(true);
    setError("");
    setSaved("");
    try {
      const r = await api<{ plan: TripPlan | null; reply: string; params: { destination: string | null; origin: string; startDate: string; endDate: string; travellers: number; budget: number | null; style: TravelStyle; interests: string[] } }>(
        "/agent/ask",
        { method: "POST", json: { message, lang } },
      );
      setReply(r.reply);
      setPlan(r.plan);
      if (r.params.destination) {
        // mirror what the agent understood into the form so the traveller can tweak it
        setDestination(r.params.destination);
        setOrigin(r.params.origin);
        setStart(r.params.startDate);
        setEnd(r.params.endDate);
        setTravellers(r.params.travellers);
        setBudget(r.params.budget ? String(r.params.budget) : "");
        setStyle(r.params.style);
        setInterests(r.params.interests);
      }
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (initial.autorun && !ran.current) {
      ran.current = true;
      runPlan();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function bookPlan() {
    if (!plan) return;
    const q = new URLSearchParams({
      type: "PLAN",
      origin: plan.origin.slug,
      destination: plan.destination.slug,
      start: plan.dates.start,
      end: plan.dates.end,
      travellers: String(plan.input.travellers),
      style: plan.input.style,
    });
    router.push(`/book?${q}`);
  }

  const field = "mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand";

  return (
    <div className="bg-slate-50">
      <section className="bg-gradient-to-br from-brand-dark to-brand text-white">
        <div className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6">
          <p className="flex items-center gap-2 text-sm font-medium text-white/80"><Sparkles className="h-4 w-4" /> AI trip planner</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Plan a rule-checked trip in seconds</h1>
          <p className="mt-2 max-w-2xl text-white/80">Pick details or just describe your trip in Bangla or English. Prices come from real listings; seasons and closures are checked automatically.</p>
        </div>
      </section>

      <div className="mx-auto -mt-16 max-w-6xl px-4 pb-16 sm:px-6">
        <div className="rounded-2xl bg-white p-5 shadow-xl sm:p-6">
          <div className="mb-5 inline-flex rounded-lg bg-slate-100 p-1 text-sm font-semibold">
            <button onClick={() => setTab("form")} className={cn("flex items-center gap-1.5 rounded-md px-4 py-2", tab === "form" ? "bg-white text-brand shadow" : "text-slate-500")}>
              <SlidersHorizontal className="h-4 w-4" /> Trip details
            </button>
            <button onClick={() => setTab("chat")} className={cn("flex items-center gap-1.5 rounded-md px-4 py-2", tab === "chat" ? "bg-white text-brand shadow" : "text-slate-500")}>
              <MessageSquareText className="h-4 w-4" /> Ask in your words
            </button>
          </div>

          {tab === "form" ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runPlan();
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
                <label>
                  <span className="text-xs font-semibold text-slate-500">From</span>
                  <select value={origin} onChange={(e) => setOrigin(e.target.value)} className={field}>
                    {origins.map((o) => <option key={o.slug} value={o.slug}>{o.name}</option>)}
                  </select>
                </label>
                <label className="lg:col-span-2">
                  <span className="text-xs font-semibold text-slate-500">Going to</span>
                  <select value={destination} onChange={(e) => setDestination(e.target.value)} className={field}>
                    {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
                  </select>
                </label>
                <label>
                  <span className="text-xs font-semibold text-slate-500">Start</span>
                  <input type="date" min={isoDay(0)} value={start} onChange={(e) => { setStart(e.target.value); if (end < e.target.value) setEnd(addDaysIso(e.target.value, 2)); }} className={field} />
                </label>
                <label>
                  <span className="text-xs font-semibold text-slate-500">End</span>
                  <input type="date" min={start} value={end} onChange={(e) => setEnd(e.target.value)} className={field} />
                </label>
                <label>
                  <span className="text-xs font-semibold text-slate-500">Travellers</span>
                  <input type="number" min={1} max={30} value={travellers} onChange={(e) => setTravellers(Math.max(1, Number(e.target.value)))} className={field} />
                </label>
                <label>
                  <span className="text-xs font-semibold text-slate-500">Budget (৳, total)</span>
                  <input type="number" min={0} step={500} placeholder="Optional" value={budget} onChange={(e) => setBudget(e.target.value)} className={field} />
                </label>
              </div>
              <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="flex flex-wrap gap-6">
                  <div>
                    <span className="text-xs font-semibold text-slate-500">Style</span>
                    <div className="mt-1 flex rounded-lg border border-slate-200 p-1 text-sm">
                      {(["budget", "standard", "premium"] as TravelStyle[]).map((s) => (
                        <button type="button" key={s} onClick={() => setStyle(s)} className={cn("rounded-md px-3 py-1.5 capitalize", style === s ? "bg-brand text-white" : "text-slate-600")}>
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-slate-500">Interests</span>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {INTERESTS.map((i) => (
                        <button
                          type="button"
                          key={i}
                          onClick={() => setInterests((v) => (v.includes(i) ? v.filter((x) => x !== i) : [...v, i]))}
                          className={cn("rounded-full border px-3 py-1.5 text-xs font-medium capitalize", interests.includes(i) ? "border-brand bg-brand-soft text-brand" : "border-slate-200 text-slate-600")}
                        >
                          {i}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <button disabled={loading} className="flex items-center justify-center gap-2 rounded-lg bg-brand px-7 py-3 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-60">
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} Build my plan
                </button>
              </div>
            </form>
          ) : (
            <div>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                placeholder="e.g. আমরা ঢাকা থেকে ৪ জন বন্ধু ৩ দিনের জন্য সাজেক যেতে চাই, বাজেট ২৫০০০ টাকা"
                className="w-full rounded-xl border border-slate-200 p-4 text-sm outline-none focus:border-brand"
              />
              <div className="mt-2 flex flex-wrap gap-2">
                {EXAMPLES.map((ex) => (
                  <button key={ex} onClick={() => setMessage(ex)} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs text-slate-600 hover:bg-brand-soft hover:text-brand">
                    {ex}
                  </button>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <label className="flex items-center gap-2 text-sm text-slate-600">
                  Reply in
                  <select value={lang} onChange={(e) => setLang(e.target.value as "en" | "bn")} className="rounded-lg border border-slate-200 px-2 py-1.5 text-sm">
                    <option value="en">English</option>
                    <option value="bn">বাংলা</option>
                  </select>
                </label>
                <button onClick={ask} disabled={loading} className="flex items-center gap-2 rounded-lg bg-brand px-7 py-3 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-60">
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Bot className="h-4 w-4" />} Ask the agent
                </button>
              </div>
            </div>
          )}
          {error && <p className="mt-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
        </div>

        <div ref={resultRef} className="scroll-mt-24">
          {reply && !plan && (
            <div className="mt-8 flex gap-3 rounded-2xl bg-white p-5 shadow-sm">
              <Bot className="h-6 w-6 shrink-0 text-brand" />
              <p className="text-sm leading-relaxed text-slate-700">{reply}</p>
            </div>
          )}
          {plan && <PlanResult plan={plan} reply={reply} onBook={bookPlan} onSave={() => (user ? runPlan(true) : router.push("/login?next=/plan"))} saved={saved} loading={loading} />}
        </div>
      </div>
    </div>
  );
}

function PlanResult({ plan, reply, onBook, onSave, saved, loading }: { plan: TripPlan; reply: string; onBook: () => void; onSave: () => void; saved: string; loading: boolean }) {
  const blocked = plan.rules.status === "BLOCKED";
  const t = plan.totals;
  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="min-w-0 space-y-6">
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="relative h-36 bg-cover bg-center" style={{ backgroundImage: `url('${plan.destination.heroImage}')` }}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-2 text-white">
              <div>
                <h2 className="text-2xl font-bold">{plan.origin.name} → {plan.destination.name}</h2>
                <p className="flex items-center gap-1.5 text-sm text-white/85">
                  <CalendarDays className="h-4 w-4" /> {plan.dates.start} → {plan.dates.end} · {plan.dates.days}D/{plan.dates.nights}N · {plan.input.travellers} traveller(s)
                </p>
              </div>
              <span className="rounded-full bg-white px-1 py-0.5"><StatusPill status={plan.rules.status} /></span>
            </div>
          </div>
          {reply && (
            <div className="flex gap-3 border-b border-slate-100 p-5">
              <Bot className="h-5 w-5 shrink-0 text-brand" />
              <p className="text-sm leading-relaxed text-slate-700">{reply}</p>
            </div>
          )}
          {plan.rules.findings.length > 0 && (
            <div className="p-5">
              <h3 className="mb-3 font-semibold">Rule & advisory check</h3>
              <RuleList findings={plan.rules.findings} />
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <h3 className="font-semibold">Day-by-day plan</h3>
          <div className="mt-4 space-y-5">
            {plan.days.map((d) => (
              <div key={d.day} className="rounded-xl border border-slate-100 p-4">
                <p className="flex items-center justify-between">
                  <span className="font-semibold"><span className="mr-2 rounded-md bg-brand px-2 py-0.5 text-xs text-white">Day {d.day}</span>{d.title}</span>
                  <span className="text-xs text-slate-400">{d.date}</span>
                </p>
                <ul className="mt-3 space-y-2">
                  {d.items.map((i, k) => (
                    <li key={k} className="flex gap-3 text-sm">
                      <span className="flex w-14 shrink-0 items-center gap-1 text-xs font-semibold text-brand"><Clock className="h-3 w-3" />{i.time}</span>
                      <span>
                        <span className="font-medium">{i.title}</span>
                        {i.detail && <span className="block text-xs text-slate-500">{i.detail}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <h3 className="flex items-center gap-2 font-semibold"><Wallet className="h-4 w-4 text-brand" /> Cost breakdown</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {plan.lines.map((l, i) => (
              <li key={i} className="flex justify-between gap-3">
                <span>
                  <span className="flex items-center gap-1 font-medium">
                    {l.title}
                    {l.verified && <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" aria-label="Provider price" />}
                  </span>
                  <span className="text-xs text-slate-500">{l.detail}</span>
                </span>
                <span className="shrink-0 font-semibold">{taka(l.amount)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-1 border-t border-slate-100 pt-4 text-sm">
            <p className="flex justify-between text-slate-500"><span>Provider prices</span><span>{taka(t.verified)}</span></p>
            <p className="flex justify-between text-slate-500"><span>Estimates (food, buffer)</span><span>{taka(t.estimated)}</span></p>
            <p className="flex items-end justify-between pt-2"><span className="font-semibold">Total</span><span className="text-2xl font-extrabold text-brand">{taka(t.total)}</span></p>
            <p className="text-right text-xs text-slate-500">{taka(t.perPerson)} per person</p>
            {t.budget !== null && (
              <p className={cn("mt-2 rounded-lg p-2 text-center text-xs font-semibold", t.withinBudget ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800")}>
                {t.withinBudget ? `Within your ${taka(t.budget)} budget` : `Over your ${taka(t.budget)} budget`}
              </p>
            )}
          </div>
          <button onClick={onBook} disabled={blocked} className="mt-5 w-full rounded-lg bg-brand py-3 text-sm font-bold text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50">
            {blocked ? "Adjust dates to book" : `Book this plan · ${taka(t.verified)}`}
          </button>
          <button onClick={onSave} disabled={loading} className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            <Save className="h-4 w-4" /> Save to my trips
          </button>
          {saved && <p className="mt-2 flex items-center justify-center gap-1 text-xs text-emerald-700"><CheckCircle2 className="h-3.5 w-3.5" /> {saved}</p>}
          <p className="mt-3 text-center text-[11px] text-slate-500">Booking covers provider-priced items; food and buffer are for your planning only.</p>
        </div>

        {plan.suggestions.length > 0 && (
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h3 className="flex items-center gap-2 font-semibold"><Lightbulb className="h-4 w-4 text-amber-500" /> Suggestions</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              {plan.suggestions.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        )}

        {plan.alternatives.length > 0 && (
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h3 className="font-semibold">Other stays</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {plan.alternatives.map((a) => (
                <li key={a.id} className="flex justify-between">
                  <Link href={`/stays/${a.id}`} className="font-medium hover:text-brand">{a.title}</Link>
                  <span className="text-slate-600">{taka(a.total)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {plan.packages.length > 0 && (
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h3 className="font-semibold">Or pick a ready package</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {plan.packages.map((p) => (
                <li key={p.slug} className="flex justify-between gap-2">
                  <Link href={`/packages/${p.slug}`} className="font-medium hover:text-brand">{p.title}</Link>
                  <span className="shrink-0 text-slate-600">{taka(p.price)}/pp</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>
    </div>
  );
}
