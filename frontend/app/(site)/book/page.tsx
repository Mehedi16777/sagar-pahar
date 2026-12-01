import type { Metadata } from "next";
import Checkout from "@/components/site/Checkout";

export const metadata: Metadata = { title: "Review & book" };

type Props = { searchParams: Promise<Record<string, string | undefined>> };

export default async function BookPage({ searchParams }: Props) {
  const sp = await searchParams;
  const type = (sp.type ?? "PACKAGE").toUpperCase() as "PACKAGE" | "LISTING" | "PLAN";
  return (
    <Checkout
      request={{
        type,
        packageId: type === "PACKAGE" ? sp.id : undefined,
        listingId: type === "LISTING" ? sp.id : undefined,
        destination: type === "PLAN" ? sp.destination : undefined,
        startDate: sp.start ?? "",
        endDate: sp.end,
        travellers: Number(sp.travellers ?? 1),
        origin: type === "PLAN" ? sp.origin : undefined,
        style: sp.style as "budget" | "standard" | "premium" | undefined,
      }}
    />
  );
}
