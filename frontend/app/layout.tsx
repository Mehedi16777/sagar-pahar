import type { Metadata } from "next";
import { Outfit, Noto_Sans_Bengali } from "next/font/google";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { AuthProvider } from "@/lib/auth";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Bangla Unicode support (NFR-08)
const notoBengali = Noto_Sans_Bengali({
  variable: "--font-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Sagar Pahar | AI Travel Agent for Bangladesh",
    template: "%s | Sagar Pahar",
  },
  description:
    "Agentic AI trip planning, stays, packages and booking for Cox's Bazar, Saint Martin, Sajek, Bandarban, Sylhet and Rangamati — rule-aware and approval-controlled.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${notoBengali.variable}`}>
      <body className="antialiased">
        <AntdRegistry>
          <AuthProvider>{children}</AuthProvider>
        </AntdRegistry>
        <SpeedInsights />
      </body>
    </html>
  );
}
