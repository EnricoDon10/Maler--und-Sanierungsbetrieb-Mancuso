import type { Metadata } from "next";
import type { ReactNode } from "react";
import { manrope, fraunces } from "@/lib/fonts";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileBottomBar } from "@/components/layout/mobile-bottom-bar";
import "@/styles/globals.css";

const title = `${siteConfig.companyName} — ${siteConfig.claim}`;
const description =
  "Innenanstriche, Fassadengestaltung, Lackierarbeiten und Sanierung mit Sorgfalt und Präzision ausgeführt.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: `%s — ${siteConfig.shortName}`,
  },
  description,
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    siteName: siteConfig.companyName,
    locale: "de_DE",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" className={`${manrope.variable} ${fraunces.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:text-paper"
        >
          Zum Hauptinhalt springen
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBottomBar />
      </body>
    </html>
  );
}
