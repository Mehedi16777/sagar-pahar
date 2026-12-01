import type { Metadata } from "next";
import { PageHero } from "@/components/site/ui";

export const metadata: Metadata = { title: "Privacy policy" };

const sections = [
  ["What we collect", "Your name, email, optional mobile number, the trips you plan and the bookings you make. Free-text requests to the AI planner are stored with each planning run so we can improve answers."],
  ["How we use it", "To build itineraries, process bookings, send booking updates and — only if you subscribe — travel deals. We never sell personal data."],
  ["Payments", "This prototype runs payments in sandbox mode. No card, bKash or Nagad credentials are collected or stored."],
  ["AI processing", "When an AI model is enabled, your trip request and the generated plan are sent to the model provider to write the summary. Prices and rules are always computed by our own servers."],
  ["Your choices", "You can cancel bookings from your account, unsubscribe at any time, and ask us to delete your account by emailing support."],
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy policy" sub="How Sagar Pahar handles your data." />
      <section className="mx-auto max-w-3xl space-y-8 px-4 py-14 sm:px-6">
        {sections.map(([h, p]) => (
          <div key={h}><h2 className="text-xl font-bold">{h}</h2><p className="mt-2 leading-relaxed text-slate-700">{p}</p></div>
        ))}
      </section>
    </>
  );
}
