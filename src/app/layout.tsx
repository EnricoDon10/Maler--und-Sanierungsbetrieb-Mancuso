import type { Metadata } from "next";
import type { ReactNode } from "react";
import { manrope } from "@/lib/fonts";
import { isConfiguredValue, siteConfig } from "@/config/site";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileBottomBar } from "@/components/layout/mobile-bottom-bar";
import { ConsentProvider } from "@/components/privacy/consent-provider";
import { ConsentManager } from "@/components/privacy/consent-manager";
import "@/styles/globals.css";

const title = `${siteConfig.companyName} | ${siteConfig.claim}`;
const description =
  "Innenanstriche, Fassadengestaltung, Lackierarbeiten und Sanierung mit Sorgfalt und Präzision ausgeführt.";
const siteUrl = isConfiguredValue(siteConfig.siteUrl) ? siteConfig.siteUrl.replace(/\/$/, "") : null;

export const metadata: Metadata = {
  title: {
    default: title,
    template: `%s | ${siteConfig.shortName}`,
  },
  description,
  robots: { index: true, follow: true },
  ...(siteUrl
    ? {
        metadataBase: new URL(siteUrl),
        alternates: { canonical: "/" },
      }
    : {}),
  openGraph: {
    title,
    description,
    siteName: siteConfig.companyName,
    locale: "de_DE",
    type: "website",
    ...(siteUrl
      ? {
          url: siteUrl,
          images: [
            {
              url: "/mancuso-logo-transparent.png",
              width: 1976,
              height: 475,
              alt: "Maler- und Sanierungsbetrieb Mancuso GmbH",
            },
          ],
        }
      : {}),
  },
  icons: {
    icon: "/mancuso-favicon.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" className={manrope.variable}>
      <body>
        <ConsentProvider>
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
          <ConsentManager />
        </ConsentProvider>
      </body>
    </html>
  );
}
