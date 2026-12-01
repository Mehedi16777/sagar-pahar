import type { Metadata } from "next";
import { SlidersHorizontal } from "lucide-react";
import Pager from "@/components/site/Pager";
import { Empty, PackageCard, PageHero } from "@/components/site/ui";
import { api } from "@/lib/api";
import type { DestinationSummary, Page, TourPackage } from "@/lib/types";

export const metadata: Metadata = { title: "Tour packages" };

type Props = { searchParams: Promise<Record<string, string | undefined>> };

export default async function PackagesPage({ searchParams }: Props) {
  const sp = await searchParams;
  const params = { destination: sp.destination, q: sp.q, sort: sp.sort, max: sp.max, page: sp.page };
  const query = new URLSearchParams(Object.entries({ ...params, pageSize: "9" }).filter(([, v]) => v) as [string, string][]);
  const [data, destinations] = await Promise.all([
    api<Page<TourPackage>>(`/packages?${query}`),
    api<DestinationSummary[]>("/destinations"),
  ]);

  return (
    <>
      <PageHero title="Tour packages" sub="Transport, stays and guides bundled with season rules already checked." image="/destinations/coxsbazar.jpg" />
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <form className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr_auto]">
          <input name="q" defaultValue={sp.q} placeholder="Search packages…" className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand" />
          <select name="destination" defaultValue={sp.destination ?? ""} className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand">
            <option value="">All destinations</option>
            {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
          </select>
          <select name="max" defaultValue={sp.max ?? ""} className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand">
            <option value="">Any price</option>
            <option value="6000">Up to ৳6,000</option>
            <option value="10000">Up to ৳10,000</option>
            <option value="15000">Up to ৳15,000</option>
          </select>
          <select name="sort" defaultValue={sp.sort ?? ""} className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand">
            <option value="">Recommended</option>
            <option value="price_asc">Price: low to high</option>
            <option value="price_desc">Price: high to low</option>
            <option value="duration">Shortest first</option>
          </select>
          <button className="flex items-center justify-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
            <SlidersHorizontal className="h-4 w-4" /> Filter
          </button>
        </form>

        <p className="mt-6 text-sm text-slate-500">{data.total} package{data.total === 1 ? "" : "s"} found</p>
        {data.items.length ? (
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((p) => <PackageCard key={p.id} p={p} />)}
          </div>
        ) : (
          <div className="mt-4"><Empty title="No packages match these filters" sub="Try another destination or a higher budget." /></div>
        )}
        <Pager page={data.page} pages={data.pages} basePath="/packages" params={params} />
      </section>
    </>
  );
}
