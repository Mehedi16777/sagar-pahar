"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Ban, Loader2, ShieldCheck } from "lucide-react";
import { api } from "@/lib/api";
import { addDaysIso, isoDay, taka } from "@/lib/format";
import type { Quote } from "@/lib/types";

type Props =
  | { type: "PACKAGE"; id: string; minGroup: number; maxGroup: number; durationDays: number }
  | { type: "LISTING"; id: string; isStay: boolean; capacity: number };

export default function BookingWidget(props: Props) {
  const router = useRouter();
  const isStay = props.type === "LISTING" && props.isStay;
  const [start, setStart] = useState(isoDay(10));
  const [end, setEnd] = useState(isoDay(12));
  const [travellers, setTravellers] = useState(props.type === "PACKAGE" ? Math.max(2, props.minGroup) : 2);
  const [quote, setQuote] = useState<Quote | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const maxTravellers = props.type === "PACKAGE" ? props.maxGroup : 20;
  const minTravellers = props.type === "PACKAGE" ? props.minGroup : 1;

  useEffect(() => {
    const t = setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const body =
          props.type === "PACKAGE"
            ? { type: "PACKAGE", packageId: props.id, startDate: start, travellers }
            : { type: "LISTING", listingId: props.id, startDate: start, endDate: isStay ? end : undefined, travellers };
        setQuote(await api<Quote>("/bookings/quote", { method: "POST", json: body }));
      } catch (e) {
        setQuote(null);
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [props, start, end, travellers, isStay]);

  const blocked = quote?.rules.status === "BLOCKED";
  const firstIssue = quote?.rules.findings.find((f) => f.level === "BLOCK") ?? quote?.rules.findings.find((f) => f.level === "WARN");

  function book() {
    const q = new URLSearchParams({ type: props.type, id: props.id, start, travellers: String(travellers) });
    if (isStay) q.set("end", end);
    router.push(`/book?${q}`);
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="grid grid-cols-2 gap-3">
        <label className={isStay ? "" : "col-span-2"}>
          <span className="text-xs font-semibold text-slate-500">{isStay ? "Check in" : "Travel date"}</span>
          <input
            type="date"
            min={isoDay(0)}
            value={start}
            onChange={(e) => {
              setStart(e.target.value);
              if (end <= e.target.value) setEnd(addDaysIso(e.target.value, 1));
            }}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand"
          />
        </label>
        {isStay && (
          <label>
            <span className="text-xs font-semibold text-slate-500">Check out</span>
            <input
              type="date"
              min={addDaysIso(start, 1)}
              value={end}
              onChange={(e) => setEnd(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </label>
        )}
        <label className="col-span-2">
          <span className="text-xs font-semibold text-slate-500">Travellers</span>
          <select
            value={travellers}
            onChange={(e) => setTravellers(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand"
          >
            {Array.from({ length: maxTravellers - minTravellers + 1 }, (_, i) => i + minTravellers).map((n) => (
              <option key={n} value={n}>{n} traveller{n > 1 ? "s" : ""}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        {loading && !quote && <p className="flex items-center gap-2 text-sm text-slate-500"><Loader2 className="h-4 w-4 animate-spin" /> Checking price & rules…</p>}
        {error && <p className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
        {quote && (
          <>
            {quote.items.map((i) => (
              <div key={i.title} className="flex justify-between text-sm text-slate-600">
                <span>{i.detail}</span>
                <span>{taka(i.amount)}</span>
              </div>
            ))}
            <div className="mt-2 flex items-end justify-between">
              <span className="text-sm font-semibold">Total</span>
              <span className="text-2xl font-extrabold text-brand">{taka(quote.total)}</span>
            </div>
            {props.type === "PACKAGE" && <p className="text-right text-xs text-slate-500">Returns {quote.endDate}</p>}
            {firstIssue && (
              <div className={`mt-3 flex gap-2 rounded-lg p-3 text-xs ${blocked ? "bg-rose-50 text-rose-800" : "bg-amber-50 text-amber-900"}`}>
                {blocked ? <Ban className="h-4 w-4 shrink-0" /> : <AlertTriangle className="h-4 w-4 shrink-0" />}
                <span>{firstIssue.message}</span>
              </div>
            )}
          </>
        )}
      </div>

      <button
        onClick={book}
        disabled={!quote || blocked || loading}
        className="mt-4 w-full rounded-lg bg-brand py-3 text-sm font-bold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
      >
        {blocked ? "Not available on these dates" : "Continue to book"}
      </button>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500">
        <ShieldCheck className="h-3.5 w-3.5" /> You review everything before anything is booked
      </p>
    </div>
  );
}
