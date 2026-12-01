import type { Metadata } from "next";
import { PageHero } from "@/components/site/ui";

export const metadata: Metadata = { title: "Terms of use" };

const sections = [
  ["Prototype service", "Sagar Pahar is an academic prototype. Listings, operators and reviews are sample data, and payments are simulated."],
  ["Bookings", "A booking is created only after you review and approve it. Prices are calculated by our servers from current listings at the time of booking."],
  ["Rules and advisories", "Season windows, permits and advisories are shown with their source and last-verified date. Government rules can change at short notice — always confirm with the relevant authority before travelling."],
  ["Cancellations", "Bookings can be cancelled from your account before the travel date. Reserved inventory is released immediately and sandbox payments are marked refunded."],
  ["Responsible travel", "Respect protected areas — particularly Saint Martin's coral reef — and follow local guidance in the Chittagong Hill Tracts."],
];

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms of use" sub="The ground rules for using Sagar Pahar." />
      <section className="mx-auto max-w-3xl space-y-8 px-4 py-14 sm:px-6">
        {sections.map(([h, p]) => (
          <div key={h}><h2 className="text-xl font-bold">{h}</h2><p className="mt-2 leading-relaxed text-slate-700">{p}</p></div>
        ))}
      </section>
    </>
  );
}
