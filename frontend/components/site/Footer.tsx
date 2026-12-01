import Link from "next/link";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import type { DestinationSummary, SiteSettings } from "@/lib/types";
import NewsletterForm from "./NewsletterForm";

function SocialIcon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    facebook: "M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H6v4h3v7h4v-7h3l1-4h-4V9c0-.6.4-1 1-1z",
    instagram:
      "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2A3.2 3.2 0 1 1 12 8.8a3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2c-2.7 0-3 0-4.1.1C4.4 2.3 2.3 4.4 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.2 3.5 2.3 5.6 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.5-.2 5.6-2.3 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.2-3.5-2.3-5.6-5.8-5.8C15 2 14.7 2 12 2z",
    youtube:
      "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.1V8.9L15.5 12z",
    linkedin:
      "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z",
  };
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d={paths[name] ?? paths.facebook} />
    </svg>
  );
}

export default function Footer({
  settings,
  destinations,
}: {
  settings: SiteSettings;
  destinations: Pick<DestinationSummary, "name" | "slug">[];
}) {
  const year = new Date().getFullYear();
  const site = settings.site;
  const contact = settings.contact;
  const social = Object.entries(settings.social ?? {}).filter(([, url]) => url);

  return (
    <footer className="relative mt-auto overflow-hidden bg-[#071a3d] text-slate-300">
      {/* wave edge */}
      <svg className="absolute inset-x-0 top-0 h-6 w-full text-white" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0 0h1440v16c-120 20-240 30-360 24S840 16 720 16 480 36 360 40 120 36 0 24z" />
      </svg>

      <div className="mx-auto max-w-6xl px-4 pb-10 pt-20 sm:px-6">
        {/* newsletter strip */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 md:flex-row md:items-center md:p-8">
          <div>
            <h3 className="text-xl font-bold text-white">Get seasonal deals & rule updates</h3>
            <p className="mt-1 text-sm text-slate-400">
              Saint Martin season dates, Sajek convoy changes and new packages — straight to your inbox.
            </p>
          </div>
          <NewsletterForm />
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-white">
                <MapPin className="h-5 w-5" />
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                {site?.name ?? "Sagar Pahar"}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {settings.footer?.about ?? site?.description}
            </p>
            {social.length > 0 && (
              <div className="mt-5 flex gap-2">
                {social.map(([name, url]) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={name}
                    className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-slate-300 ring-1 ring-white/10 transition hover:bg-brand hover:text-white"
                  >
                    <SocialIcon name={name} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Destinations</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {destinations.map((d) => (
                <li key={d.slug}>
                  <Link href={`/destinations/${d.slug}`} className="transition hover:text-white">
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ["/plan", "AI trip planner"],
                ["/packages", "Tour packages"],
                ["/stays", "Hotels & cottages"],
                ["/account", "My bookings"],
                ["/about", "About us"],
                ["/contact", "Contact"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="transition hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Get in touch</h4>
            <ul className="mt-4 space-y-3 text-sm">
              {contact?.phone && (
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="hover:text-white">{contact.phone}</a>
                </li>
              )}
              {contact?.email && (
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <a href={`mailto:${contact.email}`} className="hover:text-white">{contact.email}</a>
                </li>
              )}
              {contact?.address && (
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <span>{contact.address}</span>
                </li>
              )}
              {contact?.hours && (
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <span>{contact.hours}</span>
                </li>
              )}
            </ul>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
              <span className="text-slate-500">We accept</span>
              {["bKash", "Nagad", "VISA", "Mastercard"].map((m) => (
                <span key={m} className="rounded-md bg-white px-2 py-1 text-slate-700">{m}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-500 sm:px-6 md:flex-row">
          <p>
            © {year} <span className="font-semibold text-slate-300">Sagar Pahar</span>. All rights reserved.
          </p>
          {settings.footer?.disclaimer && (
            <p className="flex items-center gap-1.5 text-center">
              <ShieldCheck className="h-3.5 w-3.5" /> {settings.footer.disclaimer}
            </p>
          )}
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-slate-300">Privacy</Link>
            <Link href="/terms" className="hover:text-slate-300">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
