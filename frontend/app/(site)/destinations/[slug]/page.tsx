import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, Bus, CalendarDays, Clock, Compass, MapPin, Route as RouteIcon, Sparkles } from "lucide-react";
import { ListingCard, PackageCard, RuleList, SectionHead, StatusPill, Stars } from "@/components/site/ui";
import { apiOrNull } from "@/lib/api";
import { date, taka, TYPE_LABEL, UNIT_LABEL } from "@/lib/format";
import type { DestinationDetail, RuleFinding } from "@/lib/types";

type Props = { params: Promise<{ slug: string }> };

/** An advisory that has not started yet (e.g. a dry-season warning from next month). */
const isUpcoming = (start: string) => new Date(start).getTime() > Date.now();

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = await apiOrNull<DestinationDetail>(`/destinations/${slug}`);
  return d ? { title: d.name, description: d.tagline } : { title: "Destination not found" };
}

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  const d = await apiOrNull<DestinationDetail>(`/destinations/${slug}`);
  if (!d) notFound();

  const stays = d.listings.filter((l) => ["HOTEL", "COTTAGE", "HOMESTAY"].includes(l.type));
  const transport = d.listings.filter((l) => l.type === "TRANSPORT" || l.type === "GUIDE");
  const ruleFindings: RuleFinding[] = d.rules.map((r) => ({
    level: r.kind === "INFO" || r.kind === "DAILY_CAP" ? "INFO" : "WARN",
    title: r.title || r.kind,
    message: r.description,
    source: r.source,
    lastVerified: date(r.lastVerified),
  }));

  return (
    <>
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${d.heroImage}')` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/30 to-[#0c2a66]/90" />
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-36">
          <p className="font-bn text-white/80">{d.nameBn}</p>
          <h1 className="mt-1 text-4xl font-extrabold tracking-tight sm:text-5xl">{d.name}</h1>
          <p className="mt-2 text-lg text-white/85">{d.tagline}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
            <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 backdrop-blur"><MapPin className="h-4 w-4" /> {d.district}</span>
            <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 backdrop-blur"><CalendarDays className="h-4 w-4" /> Best: {d.bestSeason}</span>
            <span className="rounded-full bg-white px-1 py-0.5"><StatusPill status={d.currentStatus.status} today /></span>
          </div>
          <Link
            href={`/plan?destination=${d.slug}`}
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-brand-dark hover:bg-slate-100"
          >
            <Sparkles className="h-4 w-4" /> Plan a {d.name} trip
          </Link>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-12">
          <section>
            <h2 className="text-2xl font-bold">About {d.name}</h2>
            <p className="mt-3 leading-relaxed text-slate-700">{d.description}</p>
            <div className="mt-5 flex gap-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
              <Bus className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <div>
                <p className="font-semibold text-ink">How to get there</p>
                <p className="mt-1">{d.howToReach}</p>
              </div>
            </div>
          </section>

          {d.areas.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold">Places to see</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {d.areas.map((a) => (
                  <div key={a.id} className="rounded-xl border border-slate-200 p-4">
                    <p className="flex items-center gap-2 font-semibold"><Compass className="h-4 w-4 text-brand" /> {a.name}</p>
                    {a.description && <p className="mt-1 text-sm text-slate-600">{a.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {d.packages.length > 0 && (
            <section>
              <SectionHead align="left" kicker="Packages" title={`${d.name} tour packages`} />
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {d.packages.map((p) => (
                  <PackageCard key={p.id} p={{ ...p, destination: { name: d.name, slug: d.slug } }} />
                ))}
              </div>
            </section>
          )}

          {stays.length > 0 && (
            <section>
              <SectionHead align="left" kicker="Stays" title="Where to stay" />
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {stays.map((l) => (
                  <ListingCard key={l.id} l={{ ...l, destination: { name: d.name, slug: d.slug, heroImage: d.heroImage } }} />
                ))}
              </div>
            </section>
          )}

          {d.experiences.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold">Things to do</h2>
              <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200">
                {d.experiences.map((e) => (
                  <div key={e.id} className="flex items-start justify-between gap-4 p-4">
                    <div>
                      <p className="flex items-center gap-2 font-semibold">
                        {e.title}
                        {e.operatorVerified && <BadgeCheck className="h-4 w-4 text-emerald-600" aria-label="Verified operator" />}
                      </p>
                      {e.description && <p className="mt-0.5 text-sm text-slate-600">{e.description}</p>}
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-400"><Clock className="h-3.5 w-3.5" /> {e.durationHours} h · {e.interests.join(", ")}</p>
                    </div>
                    <p className="shrink-0 font-bold text-brand">{taka(e.price)}<span className="text-xs font-normal text-slate-500"> /person</span></p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {d.routes.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold">Ride routes</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {d.routes.map((r) => {
                  const km = r.segments.reduce((s, x) => s + Number(x.distanceKm), 0);
                  return (
                    <div key={r.id} className="rounded-xl border border-slate-200 p-4">
                      <p className="flex items-center gap-2 font-semibold"><RouteIcon className="h-4 w-4 text-brand" /> {r.name}</p>
                      <p className="mt-1 text-xs text-slate-500">{r.terrainType} · {km.toFixed(1)} km · ~{r.durationHours} h</p>
                      <ol className="mt-3 space-y-1.5 text-sm text-slate-700">
                        {r.segments.map((s, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                            {s.fromPoint} → {s.toPoint} <span className="text-xs text-slate-400">{Number(s.distanceKm)} km{s.restStop ? " · rest stop" : ""}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {d.reviews.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold">What travellers say</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {d.reviews.map((r) => (
                  <div key={r.id} className="rounded-xl border border-slate-200 p-4">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">{r.authorName}</p>
                      <Stars value={r.rating} />
                    </div>
                    <p className="mt-2 text-sm text-slate-700">{r.comment}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {d.advisories.length > 0 && (
            <div className={`rounded-2xl border p-5 ${d.advisories.some((a) => a.type === "CLOSURE" && !isUpcoming(a.startDate)) ? "border-red-200 bg-red-50/60" : "border-amber-200 bg-amber-50/50"}`}>
              <h3 className="font-bold">Advisories</h3>
              <p className="mt-1 text-xs text-slate-500">As of {date(new Date())}</p>
              <ul className="mt-3 space-y-3 text-sm">
                {d.advisories.map((a) => (
                  <li key={a.id}>
                    <p className={`font-semibold ${a.type === "CLOSURE" ? "text-red-800" : "text-amber-900"}`}>
                      <span className={`mr-1.5 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${isUpcoming(a.startDate) ? "bg-slate-200 text-slate-600" : a.type === "CLOSURE" ? "bg-red-600 text-white" : "bg-amber-200 text-amber-900"}`}>
                        {isUpcoming(a.startDate) ? `From ${date(a.startDate, { day: "numeric", month: "short" })}` : "Now"}
                      </span>
                      {a.type.toLowerCase()} {a.area ? `· ${a.area}` : ""}
                    </p>
                    <p className="text-slate-700">{a.message}</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {date(a.startDate)} – {a.endDate ? date(a.endDate) : "until further notice"} · {a.source}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="rounded-2xl border border-slate-200 p-5">
            <h3 className="font-bold">Rules & seasons</h3>
            <p className="mb-4 mt-1 text-xs text-slate-500">Checked automatically against your dates when you plan.</p>
            <RuleList findings={ruleFindings} compact />
          </div>
          {transport.length > 0 && (
            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="font-bold">Transport & guides</h3>
              <ul className="mt-3 space-y-3 text-sm">
                {transport.map((t) => (
                  <li key={t.id} className="flex items-start justify-between gap-3">
                    <span>
                      <span className="block font-medium">{t.title}</span>
                      <span className="text-xs text-slate-500">{TYPE_LABEL[t.type]}</span>
                    </span>
                    <span className="shrink-0 font-semibold">{taka(t.basePrice)}<span className="text-xs font-normal text-slate-500"> {UNIT_LABEL[t.priceUnit]}</span></span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
