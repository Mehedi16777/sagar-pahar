import type { Metadata } from "next";
import Reveal from "@/components/site/Reveal";
import { DestinationCard, PageHero } from "@/components/site/ui";
import { api } from "@/lib/api";
import type { DestinationSummary } from "@/lib/types";

export const metadata: Metadata = { title: "Destinations" };

export default async function DestinationsPage() {
  const destinations = await api<DestinationSummary[]>("/destinations");
  return (
    <>
      <PageHero
        title="Destinations"
        sub="From the world's longest sea beach to the valley of clouds, the tea hills of Sylhet and the lakes of Rangamati — each with live season rules, stays and packages."
        image="/destinations/hero.jpg"
      />
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <Reveal stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d) => (
            <DestinationCard key={d.id} d={d} />
          ))}
        </Reveal>
      </section>
    </>
  );
}
