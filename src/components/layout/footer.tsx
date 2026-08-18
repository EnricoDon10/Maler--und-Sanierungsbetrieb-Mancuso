"use client";

import { isConfiguredValue, siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Wordmark } from "./wordmark";
import { services } from "@/data/services";
import { useConsent } from "@/components/privacy/consent-provider";

export function Footer() {
  const year = new Date().getFullYear();
  const emailAvailable = isConfiguredValue(siteConfig.email);
  const { openSettings } = useConsent();

  return (
    <footer className="border-t border-stone bg-ink pb-28 pt-16 text-paper sm:pb-16 lg:pb-16">
      <Container>
        <div className="grid grid-cols-1 gap-12 pb-16 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Wordmark light full />
            <p className="mt-6 text-sm leading-relaxed text-white/60">
              {siteConfig.claim} für {siteConfig.serviceArea || "Ihre Region"}. Präzise Ausführung,
              klare Kommunikation, hochwertige Materialien.
            </p>
          </div>

          <div>
            <p className="mb-4 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-white/60">
              Navigation
            </p>
            <ul className="space-y-3">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-white/75 transition-colors hover:text-pigment">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-white/60">
              Leistungen
            </p>
            <ul className="space-y-3">
              {services.slice(0, 5).map((service) => (
                <li key={service.title} className="text-sm text-white/75">
                  {service.title}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-white/60">
              Kontakt
            </p>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <a href={siteConfig.phoneHref} className="transition-colors hover:text-pigment">
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                {emailAvailable ? (
                  <a href={`mailto:${siteConfig.email}`} className="transition-colors hover:text-pigment">
                    {siteConfig.email}
                  </a>
                ) : (
                  <span className="text-white/55">E-Mail-Adresse folgt</span>
                )}
              </li>
              <li className="pt-2 text-white/65">
                {siteConfig.address.street}
                <br />
                {siteConfig.address.postalCode} {siteConfig.address.city}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.companyName}.
            <span className="block">
              Powered by{" "}
              <a
                href={siteConfig.contentResponsible.url}
                className="transition-colors hover:text-pigment"
              >
                {siteConfig.contentResponsible.name}
              </a>
            </span>
          </p>
          <div className="flex gap-6">
            <a href="/impressum/" className="transition-colors hover:text-pigment">
              Impressum
            </a>
            <a href="/datenschutz/" className="transition-colors hover:text-pigment">
              Datenschutz
            </a>
            <button
              type="button"
              onClick={(event) => openSettings(event.currentTarget)}
              className="transition-colors hover:text-pigment"
            >
              Cookie-Einstellungen
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
