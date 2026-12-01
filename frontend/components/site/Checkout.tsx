"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CalendarDays, CheckCircle2, CreditCard, Loader2, Lock, ShieldCheck, Smartphone, Users } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { newIdempotencyKey, taka } from "@/lib/format";
import type { Booking, Quote } from "@/lib/types";
import { cn } from "@/lib/utils";
import { RuleList } from "./ui";

interface Request {
  type: "PACKAGE" | "LISTING" | "PLAN";
  packageId?: string;
  listingId?: string;
  destination?: string;
  startDate: string;
  endDate?: string;
  travellers: number;
  style?: "budget" | "standard" | "premium";
  origin?: string;
}

const METHODS = [
  { id: "bkash", label: "bKash", icon: Smartphone, tint: "text-pink-600" },
  { id: "nagad", label: "Nagad", icon: Smartphone, tint: "text-orange-600" },
  { id: "card", label: "Card", icon: CreditCard, tint: "text-brand" },
] as const;

const STEPS = ["Review", "Details", "Payment", "Done"];

export default function Checkout({ request }: { request: Request }) {
  const { user, ready } = useAuth();
  const [quote, setQuote] = useState<Quote | null>(null);
  const [error, setError] = useState("");
  const [nameInput, setName] = useState<string | null>(null);
  const [phoneInput, setPhone] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [approved, setApproved] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [method, setMethod] = useState<(typeof METHODS)[number]["id"]>("bkash");
  const [busy, setBusy] = useState(false);
  const key = useRef(newIdempotencyKey());

  useEffect(() => {
    api<Quote>("/bookings/quote", { method: "POST", json: request })
      .then(setQuote)
      .catch((e) => setError((e as Error).message));
  }, [request]);

  const name = nameInput ?? user?.name ?? "";
  const phone = phoneInput ?? user?.phone ?? "";

  async function confirm(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const b = await api<Booking>("/bookings", {
        method: "POST",
        json: { ...request, idempotencyKey: key.current, contactName: name, contactPhone: phone, note: note || undefined, approved },
      });
      setBooking(b);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function pay() {
    if (!booking) return;
    setBusy(true);
    setError("");
    try {
      setBooking(await api<Booking>(`/bookings/${booking.code}/pay`, { method: "POST", json: { method } }));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const step = booking?.status === "CONFIRMED" ? 3 : booking ? 2 : user ? 1 : 0;
  const blocked = quote?.rules.status === "BLOCKED";
  const next = `/book?${new URLSearchParams(
    Object.entries({
      type: request.type,
      id: request.packageId ?? request.listingId,
      destination: request.destination,
      start: request.startDate,
      end: request.endDate,
      travellers: String(request.travellers),
      style: request.style,
      origin: request.origin,
    }).filter(([, v]) => v) as [string, string][],
  )}`;

  return (
    <div className="bg-slate-50 py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Review & book</h1>
        <ol className="mt-5 flex items-center gap-2 text-xs font-semibold sm:text-sm">
          {STEPS.map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              <span className={cn("grid h-6 w-6 place-items-center rounded-full", i <= step ? "bg-brand text-white" : "bg-slate-200 text-slate-500")}>{i + 1}</span>
              <span className={i <= step ? "text-ink" : "text-slate-400"}>{s}</span>
              {i < STEPS.length - 1 && <span className="mx-1 h-px w-6 bg-slate-300 sm:w-10" />}
            </li>
          ))}
        </ol>

        {error && <p className="mt-6 rounded-xl bg-rose-50 p-4 text-sm text-rose-700">{error}</p>}
        {!quote && !error && (
          <p className="mt-10 flex items-center gap-2 text-slate-500"><Loader2 className="h-5 w-5 animate-spin" /> Calculating your price…</p>
        )}

        {quote && (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
            <div className="min-w-0 space-y-6">
              {booking?.status === "CONFIRMED" ? (
                <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
                  <h2 className="mt-4 text-2xl font-bold">Booking confirmed!</h2>
                  <p className="mt-1 text-slate-600">Reference <span className="font-mono font-bold text-ink">{booking.code}</span></p>
                  <p className="mt-1 text-sm text-slate-500">
                    Paid {taka(booking.payment?.amount)} via {booking.payment?.method} · txn {booking.payment?.reference}
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Link href="/account" className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">View my bookings</Link>
                    <Link href="/" className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold hover:bg-slate-50">Back to home</Link>
                  </div>
                </div>
              ) : booking ? (
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                  <h2 className="text-lg font-bold">Payment</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Booking <span className="font-mono font-semibold text-ink">{booking.code}</span> is reserved and pending payment.
                  </p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {METHODS.map((m) => {
                      const Icon = m.icon;
                      return (
                        <button
                          key={m.id}
                          onClick={() => setMethod(m.id)}
                          className={cn("flex items-center gap-3 rounded-xl border p-4 text-left text-sm font-semibold", method === m.id ? "border-brand bg-brand-soft" : "border-slate-200 hover:bg-slate-50")}
                        >
                          <Icon className={cn("h-5 w-5", m.tint)} /> {m.label}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-4 flex items-center gap-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-900">
                    <Lock className="h-4 w-4 shrink-0" /> Sandbox mode — no real money moves. The payment is simulated and recorded.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button onClick={pay} disabled={busy} className="flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-60">
                      {busy && <Loader2 className="h-4 w-4 animate-spin" />} Pay {taka(booking.totalEstimate)}
                    </button>
                    <Link href="/account" className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold hover:bg-slate-50">Pay later</Link>
                  </div>
                </div>
              ) : !ready ? null : !user ? (
                <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
                  <h2 className="text-lg font-bold">Sign in to continue</h2>
                  <p className="mt-1 text-sm text-slate-500">Your booking is saved to your account so you can pay, track or cancel it.</p>
                  <div className="mt-5 flex justify-center gap-3">
                    <Link href={`/login?next=${encodeURIComponent(next)}`} className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">Sign in</Link>
                    <Link href={`/register?next=${encodeURIComponent(next)}`} className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold hover:bg-slate-50">Create account</Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={confirm} className="rounded-2xl bg-white p-6 shadow-sm">
                  <h2 className="text-lg font-bold">Traveller details</h2>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <label>
                      <span className="text-xs font-semibold text-slate-500">Lead traveller name</span>
                      <input required minLength={2} value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand" />
                    </label>
                    <label>
                      <span className="text-xs font-semibold text-slate-500">Mobile number</span>
                      <input required pattern="(\+?88)?01[3-9]\d{8}" placeholder="01XXXXXXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand" />
                    </label>
                    <label className="sm:col-span-2">
                      <span className="text-xs font-semibold text-slate-500">Special requests (optional)</span>
                      <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand" />
                    </label>
                  </div>
                  <label className="mt-5 flex cursor-pointer gap-3 rounded-xl border border-brand/30 bg-brand-soft p-4 text-sm">
                    <input type="checkbox" checked={approved} onChange={(e) => setApproved(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#1d4ed8]" />
                    <span>
                      I have reviewed this booking — <b>{quote.title}</b>, {quote.startDate} to {quote.endDate}, {quote.travellers} traveller(s), total <b>{taka(quote.total)}</b> — and I approve it.
                    </span>
                  </label>
                  <button disabled={!approved || busy || blocked} className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-brand py-3 text-sm font-bold text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50">
                    {busy && <Loader2 className="h-4 w-4 animate-spin" />} {blocked ? "These dates are not allowed" : "Confirm booking"}
                  </button>
                </form>
              )}

              {quote.rules.findings.length > 0 && !booking && (
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                  <h2 className="mb-3 text-lg font-bold">Before you go</h2>
                  <RuleList findings={quote.rules.findings} />
                </div>
              )}
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand">{quote.type === "PLAN" ? "AI trip plan" : quote.type.toLowerCase()}</p>
                <h3 className="mt-1 font-bold">{quote.title}</h3>
                <p className="text-sm text-slate-500">{quote.destination.name}</p>
                <div className="mt-3 space-y-1 text-sm text-slate-600">
                  <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-brand" /> {quote.startDate} → {quote.endDate}</p>
                  <p className="flex items-center gap-2"><Users className="h-4 w-4 text-brand" /> {quote.travellers} traveller(s)</p>
                </div>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
                  {quote.items.map((i, k) => (
                    <li key={k} className="flex justify-between gap-3">
                      <span><span className="block font-medium">{i.title}</span><span className="text-xs text-slate-500">{i.detail}</span></span>
                      <span className="shrink-0">{taka(i.amount)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-4">
                  <span className="font-semibold">Total</span>
                  <span className="text-2xl font-extrabold text-brand">{taka(quote.total)}</span>
                </div>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500"><ShieldCheck className="h-3.5 w-3.5" /> Price calculated by our server from live listings</p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
