import type { Metadata } from "next";
import { SlidersHorizontal } from "lucide-react";
import Pager from "@/components/site/Pager";
import { Empty, ListingCard, PageHero } from "@/components/site/ui";
import { api } from "@/lib/api";
import type { DestinationSummary, Listing, Page } from "@/lib/types";

export const metadata: Metadata = { title: "Hotels, cottages & homestays" };

type Props = { searchParams: Promise<Record<string, string | undefined>> };

export default async function StaysPage({ searchParams }: Props) {
  const sp = await searchParams;
  const params = { destination: sp.destination, type: sp.type, guests: sp.guests, max: sp.max, sort: sp.sort, q: sp.q, page: sp.page };
  const query = new URLSearchParams(Object.entries({ ...params, pageSize: "9" }).filter(([, v]) => v) as [string, string][]);
  const [data, destinations] = await Promise.all([
    api<Page<Listing>>(`/listings?${query}`),
    api<DestinationSummary[]>("/destinations"),
  ]);

  const field = "rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand";
  return (
    <>
      <PageHero title="Hotels, cottages & homestays" sub="Real room inventory with weekend pricing — book a stay on its own or inside a trip plan." image="/destinations/sajek.jpg" />
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <form className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-3 lg:grid-cols-[1.2fr_1fr_1fr_0.8fr_1fr_auto]">
          <input name="q" defaultValue={sp.q} placeholder="Search by name…" className={field} />
          <select name="destination" defaultValue={sp.destination ?? ""} className={field}>
            <option value="">All destinations</option>
            {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
          </select>
          <select name="type" defaultValue={sp.type ?? ""} className={field}>
            <option value="">All stay types</option>
            <option value="HOTEL">Hotels</option>
            <option value="COTTAGE">Cottages</option>
            <option value="HOMESTAY">Homestays</option>
          </select>
          <select name="guests" defaultValue={sp.guests ?? ""} className={field}>
            <option value="">Guests</option>
            {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}+ per room</option>)}
          </select>
          <select name="sort" defaultValue={sp.sort ?? ""} className={field}>
            <option value="">Top rated</option>
            <option value="price_asc">Price: low to high</option>
            <option value="price_desc">Price: high to low</option>
          </select>
          <button className="flex items-center justify-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
            <SlidersHorizontal className="h-4 w-4" /> Filter
          </button>
        </form>

        <p className="mt-6 text-sm text-slate-500">{data.total} stay{data.total === 1 ? "" : "s"} found</p>
        {data.items.length ? (
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((l) => <ListingCard key={l.id} l={l} />)}
          </div>
        ) : (
          <div className="mt-4"><Empty title="No stays match these filters" /></div>
        )}
        <Pager page={data.page} pages={data.pages} basePath="/stays" params={params} />
      </section>
    </>
  );
}
