import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, Check, MapPin, Users } from "lucide-react";
import BookingWidget from "@/components/site/BookingWidget";
import { ListingCard, Photo, Stars } from "@/components/site/ui";
import { apiOrNull } from "@/lib/api";
import { date, taka, TYPE_LABEL, UNIT_LABEL } from "@/lib/format";
import type { Listing, Review } from "@/lib/types";

type Detail = Listing & {
  provider: { businessName: string; verified: boolean };
  reviews: Review[];
  availability: { date: string; slots: number; price: number }[];
  similar: Listing[];
};
type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const l = await apiOrNull<Detail>(`/listings/${id}`);
  return l ? { title: l.title } : { title: "Stay not found" };
}

export default async function StayPage({ params }: Props) {
  const { id } = await params;
  const l = await apiOrNull<Detail>(`/listings/${id}`);
  if (!l) notFound();
  const isStay = ["HOTEL", "COTTAGE", "HOMESTAY"].includes(l.type);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-slate-500">
        <Link href="/stays" className="hover:text-brand">Stays</Link> /{" "}
        <Link href={`/destinations/${l.destination.slug}`} className="hover:text-brand">{l.destination.name}</Link>
      </nav>
      <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="rounded-md bg-brand-soft px-2 py-1 text-xs font-semibold text-brand">{TYPE_LABEL[l.type]}</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight">{l.title}</h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
            <MapPin className="h-4 w-4" /> {l.address ?? `${l.area?.name ?? ""} ${l.destination.name}`}
          </p>
        </div>
        <Stars value={l.rating} count={l.reviewCount} />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3 sm:grid-rows-2">
        <Photo src={l.images[0] ?? l.destination.heroImage} alt={l.title} className="h-64 rounded-2xl sm:col-span-2 sm:row-span-2 sm:h-[380px]" />
        <Photo src={l.destination.heroImage} alt={l.destination.name} className="hidden rounded-2xl sm:block" />
        <div className="hidden flex-col justify-center rounded-2xl bg-brand-soft p-5 sm:flex">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">From</p>
          <p className="text-3xl font-extrabold text-brand-dark">{taka(l.basePrice)}</p>
          <p className="text-sm text-slate-600">{UNIT_LABEL[l.priceUnit]}</p>
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0 space-y-10">
          <section>
            <h2 className="text-xl font-bold">About this {TYPE_LABEL[l.type].toLowerCase()}</h2>
            <p className="mt-3 leading-relaxed text-slate-700">{l.description}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
              <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-brand" /> Up to {l.capacity} per {isStay ? "room" : "booking"}</span>
              <span className="flex items-center gap-1.5">
                <BadgeCheck className={`h-4 w-4 ${l.provider.verified ? "text-emerald-600" : "text-slate-400"}`} /> {l.provider.businessName}
              </span>
            </div>
          </section>

          {l.amenities.length > 0 && (
            <section>
              <h2 className="text-xl font-bold">Amenities</h2>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {l.amenities.map((a) => (
                  <p key={a} className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-emerald-600" /> {a}</p>
                ))}
              </div>
            </section>
          )}

          {l.availability.length > 0 && (
            <section>
              <h2 className="text-xl font-bold">Availability — next 2 weeks</h2>
              <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-7">
                {l.availability.slice(0, 14).map((a) => (
                  <div key={a.date} className={`rounded-lg border p-2 text-center text-xs ${a.slots > 0 ? "border-slate-200" : "border-rose-200 bg-rose-50"}`}>
                    <p className="font-semibold">{date(a.date, { day: "numeric", month: "short" })}</p>
                    <p className="mt-1 font-bold text-brand">{taka(a.price)}</p>
                    <p className={a.slots > 0 ? "text-slate-500" : "text-rose-600"}>{a.slots > 0 ? `${a.slots} left` : "Sold out"}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {l.reviews.length > 0 && (
            <section>
              <h2 className="text-xl font-bold">Guest reviews</h2>
              <div className="mt-4 space-y-3">
                {l.reviews.map((r) => (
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
          <BookingWidget type="LISTING" id={l.id} isStay={isStay} capacity={l.capacity} />
        </aside>
      </div>

      {l.similar.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold">Similar stays in {l.destination.name}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {l.similar.map((s) => <ListingCard key={s.id} l={s} />)}
          </div>
        </section>
      )}
    </div>
  );
}
