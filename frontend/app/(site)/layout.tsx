import Footer from "@/components/site/Footer";
import Navbar from "@/components/site/Navbar";
import { api } from "@/lib/api";
import type { DestinationSummary, SiteSettings } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  // The shell must render even if the API is briefly unavailable.
  const [settings, destinations] = await Promise.all([
    api<SiteSettings>("/settings").catch(() => ({}) as SiteSettings),
    api<DestinationSummary[]>("/destinations").catch(() => []),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <Navbar announcement={settings.home?.announcement} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} destinations={destinations} />
    </div>
  );
}
