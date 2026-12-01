import type { Metadata } from "next";
import Link from "next/link";
import { Bot, Scale, ShieldCheck, Waves } from "lucide-react";
import { PageHero } from "@/components/site/ui";
import { api } from "@/lib/api";
import type { HomeData } from "@/lib/types";

export const metadata: Metadata = { title: "About us" };

const principles = [
  { icon: Bot, title: "The AI suggests", desc: "It reads your request in Bangla or English and drafts an itinerary." },
  { icon: Scale, title: "The backend decides", desc: "Prices, availability and rules come from our database — never invented." },
  { icon: ShieldCheck, title: "You approve", desc: "No booking, rental or payment happens without your explicit confirmation." },
  { icon: Waves, title: "Rules carry sources", desc: "Every season window and advisory shows its source and last-verified date." },
];

export default async function AboutPage() {
  const home = await api<HomeData>("/home").catch(() => null);
  const site = home?.settings.site;
  return (
    <>
      <PageHero title={`About ${site?.name ?? "Sagar Pahar"}`} sub={site?.tagline} image="/destinations/saintmartin.jpg" />
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <p className="text-lg leading-relaxed text-slate-700">{site?.description}</p>
        <p className="mt-4 leading-relaxed text-slate-700">{home?.settings.footer?.about}</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {principles.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="rounded-2xl border border-slate-200 p-6">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-soft text-brand"><Icon className="h-5 w-5" /></span>
                <h3 className="mt-4 font-bold">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{p.desc}</p>
              </div>
            );
          })}
        </div>
        {home && (
          <div className="mt-10 grid grid-cols-2 gap-4 rounded-2xl bg-brand-soft p-6 text-center sm:grid-cols-4">
            {[
              [home.stats.destinations, "Destinations"],
              [home.stats.listings, "Listings"],
              [home.stats.packages, "Packages"],
              [home.stats.bookings, "Confirmed bookings"],
            ].map(([n, l]) => (
              <div key={l}><p className="text-3xl font-extrabold text-brand-dark">{n}</p><p className="text-xs text-slate-600">{l}</p></div>
            ))}
          </div>
        )}
        <p className="mt-10 text-sm text-slate-500">
          SE331 Capstone Project — Daffodil International University, Group 3. <Link href="/contact" className="font-semibold text-brand">Get in touch</Link>.
        </p>
      </section>
    </>
  );
}
