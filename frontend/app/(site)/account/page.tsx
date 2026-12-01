"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarDays, Loader2, MapPin, Star, Ticket, Users } from "lucide-react";
import { Empty } from "@/components/site/ui";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { date, STATUS_STYLE, taka } from "@/lib/format";
import type { Booking, TripPlan } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Trip {
  id: string;
  destinations: string[];
  startDate: string;
  endDate: string;
  travellers: number;
  itinerary: TripPlan | null;
  createdAt: string;
}

export default function AccountPage() {
  const router = useRouter();
  const { user, ready } = useAuth();
  const [bookings, setBookings] = useState<Booking[] | null>(null);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [tab, setTab] = useState<"bookings" | "trips" | "review">("bookings");
  const [busy, setBusy] = useState("");
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    const [b, t] = await Promise.all([api<Booking[]>("/bookings/me"), api<Trip[]>("/trips/me")]);
    setBookings(b);
    setTrips(t);
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (!user) router.replace("/login?next=/account");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- refetch when filters change; the loader flips its own loading flag
    else load();
  }, [ready, user, router, load]);

  async function act(code: string, action: "pay" | "cancel") {
    if (action === "cancel" && !window.confirm(`Cancel booking ${code}? Reserved rooms are released and any sandbox payment is refunded.`)) return;
    setBusy(code);
    setMsg("");
    try {
      await api(`/bookings/${code}/${action}`, { method: "POST", json: action === "pay" ? { method: "bkash" } : {} });
      setMsg(action === "pay" ? `Booking ${code} paid and confirmed.` : `Booking ${code} cancelled.`);
      await load();
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      setBusy("");
    }
  }

  if (!user || bookings === null) {
    return <p className="mx-auto flex max-w-5xl items-center gap-2 px-6 py-20 text-slate-500"><Loader2 className="h-5 w-5 animate-spin" /> Loading your trips…</p>;
  }

  return (
    <div className="bg-slate-50 py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Hi, {user.name.split(" ")[0]}</h1>
            <p className="text-sm text-slate-500">{user.email}{user.phone ? ` · ${user.phone}` : ""}</p>
          </div>
          <Link href="/plan" className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">Plan a new trip</Link>
        </div>

        <div className="mt-6 inline-flex rounded-lg bg-white p-1 text-sm font-semibold shadow-sm">
          {([
            ["bookings", `Bookings (${bookings.length})`],
            ["trips", `Saved plans (${trips.length})`],
            ["review", "Write a review"],
          ] as const).map(([k, label]) => (
            <button key={k} onClick={() => setTab(k)} className={cn("rounded-md px-4 py-2", tab === k ? "bg-brand text-white" : "text-slate-600")}>{label}</button>
          ))}
        </div>

        {msg && <p className="mt-4 rounded-lg bg-white p-3 text-sm text-slate-700 shadow-sm">{msg}</p>}

        {tab === "bookings" && (
          <div className="mt-6 space-y-4">
            {bookings.length === 0 && <Empty title="No bookings yet" sub="Pick a package or build an AI plan to get started." action={<Link href="/packages" className="text-sm font-semibold text-brand">Browse packages →</Link>} />}
            {bookings.map((b) => (
              <div key={b.id} className="rounded-2xl bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="flex items-center gap-2 text-xs text-slate-500"><Ticket className="h-3.5 w-3.5" /> <span className="font-mono font-semibold text-ink">{b.code}</span> · {b.type.toLowerCase()} · booked {date(b.createdAt)}</p>
                    <h3 className="mt-1 text-lg font-bold">{b.items.title}</h3>
                    <div className="mt-1 flex flex-wrap gap-4 text-sm text-slate-600">
                      <span className="flex items-center gap-1"><MapPin className="h-4 w-4 text-brand" /> {b.items.destination?.name}</span>
                      <span className="flex items-center gap-1"><CalendarDays className="h-4 w-4 text-brand" /> {date(b.travelDate)} – {date(b.endDate)}</span>
                      <span className="flex items-center gap-1"><Users className="h-4 w-4 text-brand" /> {b.travellers}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={cn("rounded-full px-3 py-1 text-xs font-semibold ring-1", STATUS_STYLE[b.status])}>{b.status}</span>
                    <p className="mt-2 text-xl font-extrabold text-brand">{taka(b.totalEstimate)}</p>
                  </div>
                </div>
                <details className="mt-3 text-sm">
                  <summary className="cursor-pointer text-slate-500 hover:text-brand">Details</summary>
                  <ul className="mt-2 space-y-1">
                    {b.items.lines.map((l, i) => (
                      <li key={i} className="flex justify-between text-slate-600"><span>{l.title} <span className="text-xs text-slate-400">· {l.detail}</span></span><span>{taka(l.amount)}</span></li>
                    ))}
                  </ul>
                  {b.payment && <p className="mt-2 text-xs text-slate-500">Payment: {b.payment.method} · {b.payment.status} · txn {b.payment.reference}</p>}
                </details>
                {(b.status === "PENDING" || b.status === "CONFIRMED") && (
                  <div className="mt-4 flex gap-2 border-t border-slate-100 pt-4">
                    {b.status === "PENDING" && !b.payment && (
                      <button onClick={() => act(b.code, "pay")} disabled={busy === b.code} className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60">
                        Pay now (bKash sandbox)
                      </button>
                    )}
                    <button onClick={() => act(b.code, "cancel")} disabled={busy === b.code} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-60">
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === "trips" && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {trips.length === 0 && <div className="sm:col-span-2"><Empty title="No saved plans" sub="Use “Save to my trips” in the AI planner." /></div>}
            {trips.map((t) => (
              <div key={t.id} className="rounded-2xl bg-white p-5 shadow-sm">
                <h3 className="font-bold">{t.itinerary?.destination.name ?? t.destinations.join(", ")}</h3>
                <p className="mt-1 text-sm text-slate-600">{date(t.startDate)} – {date(t.endDate)} · {t.travellers} traveller(s)</p>
                {t.itinerary && (
                  <>
                    <p className="mt-2 text-lg font-extrabold text-brand">{taka(t.itinerary.totals.total)}</p>
                    <Link
                      href={`/plan?destination=${t.itinerary.destination.slug}&start=${t.itinerary.dates.start}&end=${t.itinerary.dates.end}&travellers=${t.travellers}`}
                      className="mt-3 inline-block text-sm font-semibold text-brand"
                    >
                      Re-check & book →
                    </Link>
                  </>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === "review" && <ReviewForm onDone={(m) => setMsg(m)} />}
      </div>
    </div>
  );
}

function ReviewForm({ onDone }: { onDone: (msg: string) => void }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const r = await api<{ message: string }>("/reviews", { method: "POST", json: { rating, comment } });
      onDone(r.message);
      setComment("");
    } catch (err) {
      onDone((err as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={submit} className="mt-6 max-w-xl rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="font-bold">How was your trip?</h3>
      <div className="mt-3 flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button type="button" key={n} onClick={() => setRating(n)} aria-label={`${n} stars`}>
            <Star className={cn("h-7 w-7", n <= rating ? "fill-amber-400 text-amber-400" : "text-slate-300")} />
          </button>
        ))}
      </div>
      <textarea required minLength={10} rows={4} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Tell other travellers what went well…" className="mt-4 w-full rounded-lg border border-slate-200 p-3 text-sm outline-none focus:border-brand" />
      <button disabled={busy} className="mt-4 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60">Submit review</button>
    </form>
  );
}
