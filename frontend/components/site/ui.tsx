import Link from "next/link";
import { AlertTriangle, ArrowRight, Ban, CalendarDays, Info, MapPin, Star, Users } from "lucide-react";
import { taka, TYPE_LABEL, UNIT_LABEL } from "@/lib/format";
import type { DestinationSummary, Listing, RuleFinding, TourPackage } from "@/lib/types";
import { cn } from "@/lib/utils";

export function SectionHead({ kicker, title, sub, align = "center" }: { kicker: string; title: string; sub?: string; align?: "center" | "left" }) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p className="text-sm font-semibold uppercase tracking-wider text-brand">{kicker}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-slate-600">{sub}</p>}
    </div>
  );
}

export function PageHero({ title, sub, image, children }: { title: string; sub?: string; image?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-brand-dark text-white">
      {image && <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: `url('${image}')` }} />}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/40 to-brand-dark/90" />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
        {sub && <p className="mt-2 max-w-2xl text-white/80">{sub}</p>}
        {children}
      </div>
    </section>
  );
}

export function Stars({ value, count }: { value: number; count?: number }) {
  if (!value) return null;
  return (
    <span className="inline-flex items-center gap-1 text-sm">
      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
      <span className="font-semibold">{value.toFixed(1)}</span>
      {count ? <span className="text-slate-400">({count})</span> : null}
    </span>
  );
}

export function Photo({ src, alt, className }: { src?: string | null; alt: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn("bg-slate-200 bg-cover bg-center", className)}
      style={src ? { backgroundImage: `url('${src}')` } : undefined}
    />
  );
}

export function DestinationCard({ d }: { d: DestinationSummary }) {
  return (
    <Link href={`/destinations/${d.slug}`} className="group block overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-52 overflow-hidden">
        <Photo src={d.heroImage} alt={d.name} className="absolute inset-0 transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <p className="font-bn text-xs text-white/80">{d.nameBn}</p>
          <h3 className="text-lg font-bold">{d.name}</h3>
        </div>
      </div>
      <div className="p-4">
        <p className="text-sm text-slate-600">{d.tagline}</p>
        <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> {d.bestSeason}</span>
          <ArrowRight className="h-4 w-4 text-brand transition group-hover:translate-x-1" />
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
          <span className="text-slate-500">{d._count.packages} packages · {d._count.listings} listings</span>
          {d.fromPrice !== null && <span className="font-semibold text-ink">from {taka(d.fromPrice)}</span>}
        </div>
      </div>
    </Link>
  );
}

export function PackageCard({ p }: { p: TourPackage }) {
  const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  return (
    <Link href={`/packages/${p.slug}`} className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-44 overflow-hidden">
        <Photo src={p.image} alt={p.title} className="absolute inset-0 transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2 py-1 text-xs font-semibold text-ink shadow">
          {p.durationDays}D / {p.nights}N
        </span>
        {off > 0 && <span className="absolute right-3 top-3 rounded-md bg-rose-600 px-2 py-1 text-xs font-bold text-white">{off}% OFF</span>}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="flex items-center gap-1 text-xs text-slate-500"><MapPin className="h-3.5 w-3.5" /> {p.destination.name}</p>
        <h3 className="mt-1 font-bold leading-snug group-hover:text-brand">{p.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">{p.summary}</p>
        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            {p.oldPrice && <p className="text-xs text-slate-400 line-through">{taka(p.oldPrice)}</p>}
            <p className="text-lg font-extrabold text-brand">{taka(p.price)}<span className="text-xs font-medium text-slate-500"> / person</span></p>
          </div>
          <span className="rounded-lg bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand">View</span>
        </div>
      </div>
    </Link>
  );
}

export function ListingCard({ l }: { l: Listing }) {
  return (
    <Link href={`/stays/${l.id}`} className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-44 overflow-hidden">
        <Photo src={l.images[0] ?? l.destination.heroImage} alt={l.title} className="absolute inset-0 transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2 py-1 text-xs font-semibold text-ink shadow">{TYPE_LABEL[l.type]}</span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold leading-snug group-hover:text-brand">{l.title}</h3>
          <Stars value={l.rating} />
        </div>
        <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5" /> {l.area?.name ? `${l.area.name}, ` : ""}{l.destination.name}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {l.amenities.slice(0, 3).map((a) => (
            <span key={a} className="rounded-md bg-slate-50 px-2 py-0.5 text-[11px] text-slate-600 ring-1 ring-slate-100">{a}</span>
          ))}
        </div>
        <div className="mt-auto flex items-end justify-between pt-4">
          <span className="flex items-center gap-1 text-xs text-slate-500"><Users className="h-3.5 w-3.5" /> up to {l.capacity}</span>
          <p className="text-lg font-extrabold text-brand">
            {taka(l.basePrice)}<span className="text-xs font-medium text-slate-500"> {UNIT_LABEL[l.priceUnit]}</span>
          </p>
        </div>
      </div>
    </Link>
  );
}

const LEVEL = {
  BLOCK: { icon: Ban, cls: "border-rose-200 bg-rose-50 text-rose-800", tag: "Blocked" },
  WARN: { icon: AlertTriangle, cls: "border-amber-200 bg-amber-50 text-amber-900", tag: "Heads up" },
  INFO: { icon: Info, cls: "border-sky-100 bg-sky-50 text-sky-900", tag: "Good to know" },
};

export function RuleList({ findings, compact = false }: { findings: RuleFinding[]; compact?: boolean }) {
  if (!findings.length) return null;
  return (
    <ul className="space-y-2.5">
      {findings.map((f, i) => {
        const L = LEVEL[f.level];
        const Icon = L.icon;
        return (
          <li key={i} className={cn("flex gap-3 rounded-xl border p-3.5 text-sm", L.cls)}>
            <Icon className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-semibold">
                {f.title} <span className="ml-1 text-[10px] font-bold uppercase tracking-wide opacity-60">{L.tag}</span>
              </p>
              <p className="mt-0.5 leading-relaxed opacity-90">{f.message}</p>
              {!compact && (
                <p className="mt-1 text-[11px] opacity-60">Source: {f.source} · verified {f.lastVerified}</p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** `today` labels the destination page's "can I go today?" check instead of a planned trip. */
export function StatusPill({ status, today = false }: { status: "OK" | "WARN" | "BLOCKED"; today?: boolean }) {
  const map = {
    OK: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    WARN: "bg-amber-50 text-amber-800 ring-amber-200",
    BLOCKED: "bg-rose-50 text-rose-700 ring-rose-200",
  };
  const label = today
    ? { OK: "Open today", WARN: "Open today with conditions", BLOCKED: "Closed to tourists today" }
    : { OK: "Open", WARN: "Open with conditions", BLOCKED: "Not allowed on these dates" };
  return <span className={cn("rounded-full px-3 py-1 text-xs font-semibold ring-1", map[status])}>{label[status]}</span>;
}

export function Empty({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-200 p-10 text-center">
      <p className="font-semibold text-slate-700">{title}</p>
      {sub && <p className="mt-1 text-sm text-slate-500">{sub}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
