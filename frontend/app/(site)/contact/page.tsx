import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/ui";
import { api } from "@/lib/api";
import type { SiteSettings } from "@/lib/types";

export const metadata: Metadata = { title: "Contact us" };

export default async function ContactPage() {
  const settings = await api<SiteSettings>("/settings").catch(() => ({}) as SiteSettings);
  const c = settings.contact;
  const items = [
    { icon: Phone, label: "Call us", value: c?.phone },
    { icon: Mail, label: "Email", value: c?.email },
    { icon: MapPin, label: "Office", value: c?.address },
    { icon: Clock, label: "Hours", value: c?.hours },
  ].filter((i) => i.value);

  return (
    <>
      <PageHero title="Contact us" sub="Group tours, corporate trips or a question about a booking — we reply within 24 hours." image="/destinations/bandarban.jpg" />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          {items.map((i) => {
            const Icon = i.icon;
            return (
              <div key={i.label} className="flex gap-4 rounded-2xl border border-slate-200 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand"><Icon className="h-5 w-5" /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{i.label}</p>
                  <p className="mt-0.5 font-medium">{i.value}</p>
                </div>
              </div>
            );
          })}
        </div>
        <ContactForm />
      </section>
    </>
  );
}
