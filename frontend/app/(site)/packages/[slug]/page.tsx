import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Check, MapPin, Users, X } from "lucide-react";
import BookingWidget from "@/components/site/BookingWidget";
import { PackageCard, Stars } from "@/components/site/ui";
import { apiOrNull } from "@/lib/api";
import { date, taka } from "@/lib/format";
import type { Review, TourPackage } from "@/lib/types";

type Detail = TourPackage & {
  destination: TourPackage["destination"] & { rules: { title: string; description: string; source: string; lastVerified: string }[] };
  reviews: Review[];
  related: TourPackage[];
};
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await apiOrNull<Detail>(`/packages/${slug}`);
  return p ? { title: p.title, description: p.summary } : { title: "Package not found" };
}

export default async function PackagePage({ params }: Props) {
  const { slug } = await params;
  const p = await apiOrNull<Detail>(`/packages/${slug}`);
  if (!p) notFound();

  return (
    <>
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${p.image}')` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-[#0c2a66]/90" />
        <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6">
          <Link href={`/destinations/${p.destination.slug}`} className="flex items-center gap-1.5 text-sm text-white/80 hover:text-white">
            <MapPin className="h-4 w-4" /> {p.destination.name}
          </Link>
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl">{p.title}</h1>
          <p className="mt-2 max-w-2xl text-white/85">{p.summary}</p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 backdrop-blur"><CalendarDays className="h-4 w-4" /> {p.durationDays} days / {p.nights} nights</span>
            <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 backdrop-blur"><Users className="h-4 w-4" /> {p.minGroup}–{p.maxGroup} travellers</span>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0 space-y-10">
          <section>
            <h2 className="text-xl font-bold">Highlights</h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {p.highlights.map((h) => (
                <p key={h} className="flex items-center gap-2 rounded-lg bg-brand-soft px-3 py-2 text-sm text-brand-dark">
                  <Check className="h-4 w-4 text-brand" /> {h}
                </p>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold">Day-by-day itinerary</h2>
            <ol className="relative mt-5 space-y-6 border-l-2 border-brand-soft pl-6">
              {p.itinerary.map((d) => (
                <li key={d.day} className="relative">
                  <span className="absolute -left-[35px] grid h-7 w-7 place-items-center rounded-full bg-brand text-xs font-bold text-white">{d.day}</span>
                  <p className="font-semibold">{d.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{d.details}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="text-xl font-bold">Included</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {p.inclusions.map((i) => <li key={i} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-emerald-600" /> {i}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-bold">Not included</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {p.exclusions.map((i) => <li key={i} className="flex gap-2 text-slate-600"><X className="h-4 w-4 shrink-0 text-rose-500" /> {i}</li>)}
              </ul>
            </div>
          </section>

          {p.destination.rules.length > 0 && (
            <section>
              <h2 className="text-xl font-bold">Rules for {p.destination.name}</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {p.destination.rules.map((r) => (
                  <li key={r.title} className="rounded-lg border border-slate-200 p-3">
                    <p className="font-semibold">{r.title}</p>
                    <p className="text-slate-600">{r.description}</p>
                    <p className="mt-1 text-[11px] text-slate-400">Source: {r.source} · verified {date(r.lastVerified)}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {p.reviews.length > 0 && (
            <section>
              <h2 className="text-xl font-bold">Reviews</h2>
              <div className="mt-4 space-y-3">
                {p.reviews.map((r) => (
                  <div key={r.id} className="rounded-xl border border-slate-200 p-4">
                    <div className="flex justify-between"><p className="font-semibold">{r.authorName}</p><Stars value={r.rating} /></div>
                    <p className="mt-1 text-sm text-slate-700">{r.comment}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="mb-3 flex items-end justify-between">
            <div>
              {p.oldPrice && <p className="text-sm text-slate-400 line-through">{taka(p.oldPrice)}</p>}
              <p className="text-3xl font-extrabold text-brand">{taka(p.price)}</p>
            </div>
            <p className="text-sm text-slate-500">per person</p>
          </div>
          <BookingWidget type="PACKAGE" id={p.id} minGroup={p.minGroup} maxGroup={p.maxGroup} durationDays={p.durationDays} />
        </aside>
      </div>

      {p.related.length > 0 && (
        <section className="bg-slate-50 py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-2xl font-bold">More in {p.destination.name}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {p.related.map((r) => <PackageCard key={r.id} p={r} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
