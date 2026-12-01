import type { Metadata } from "next";
import Planner from "@/components/site/Planner";
import { api } from "@/lib/api";
import type { DestinationSummary, Origin } from "@/lib/types";

export const metadata: Metadata = { title: "AI trip planner" };

type Props = { searchParams: Promise<Record<string, string | undefined>> };

export default async function PlanPage({ searchParams }: Props) {
  const sp = await searchParams;
  const [destinations, origins] = await Promise.all([
    api<DestinationSummary[]>("/destinations"),
    api<Origin[]>("/planner/origins").catch(() => [{ slug: "dhaka", name: "Dhaka" }]),
  ]);
  return (
    <Planner
      destinations={destinations.map((d) => ({ slug: d.slug, name: d.name, bestSeason: d.bestSeason }))}
      origins={origins}
      initial={{
        destination: sp.destination,
        origin: sp.origin,
        start: sp.start,
        end: sp.end,
        travellers: sp.travellers ? Number(sp.travellers) : undefined,
        autorun: Boolean(sp.destination && sp.start),
      }}
    />
  );
}
