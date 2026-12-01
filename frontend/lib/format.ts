export const BRAND = "#1d4ed8";
export const BRAND_DARK = "#0c2a66";

export function taka(n: number | null | undefined) {
  if (n === null || n === undefined) return "—";
  return `৳${Math.round(n).toLocaleString("en-IN")}`;
}

export function date(d: string | Date | null | undefined, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-GB", { timeZone: "UTC", ...opts });
}

export function isoDay(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

export function addDaysIso(iso: string, n: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export const UNIT_LABEL: Record<string, string> = {
  PER_NIGHT: "/ night",
  PER_PERSON: "/ person",
  PER_GROUP: "/ group",
  PER_DAY: "/ day",
};

export const TYPE_LABEL: Record<string, string> = {
  HOTEL: "Hotel",
  COTTAGE: "Cottage",
  HOMESTAY: "Homestay",
  GUIDE: "Guide",
  TRANSPORT: "Transport",
  EXPERIENCE: "Experience",
};

export const STATUS_STYLE: Record<string, string> = {
  CONFIRMED: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  PENDING: "bg-amber-50 text-amber-700 ring-amber-200",
  CANCELLED: "bg-slate-100 text-slate-600 ring-slate-200",
  DECLINED: "bg-rose-50 text-rose-700 ring-rose-200",
  DRAFT: "bg-slate-50 text-slate-600 ring-slate-200",
  PARTIALLY_CONFIRMED: "bg-sky-50 text-sky-700 ring-sky-200",
};

export function newIdempotencyKey() {
  return `bk-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
