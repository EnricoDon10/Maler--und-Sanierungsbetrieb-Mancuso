import type { Metadata } from "next";
import { isConfiguredValue, siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { DemoBadge } from "@/components/ui/demo-badge";

export const metadata: Metadata = {
  title: "Impressum",
  robots: { index: false, follow: true },
};

function LegalValue({ value, label = "Betreiberangabe erforderlich" }: { value: string; label?: string }) {
  return isConfiguredValue(value) ? <>{value}</> : <span className="font-semibold text-pigment">{label}</span>;
}

export default function ImpressumPage() {
  return (
    <div className="py-32 sm:py-40">
      <Container className="max-w-3xl">
        <div className="mb-8">
          <DemoBadge>Betreiberangaben teilweise offen, bitte vor Livegang prüfen</DemoBadge>
        </div>
        <h1 className="font-body text-display-md text-ink">Impressum</h1>

        <div className="mt-12 space-y-10 text-sm leading-relaxed text-ink-soft">
          <section>
            <h2 className="mb-3 font-body text-xl text-ink">Angaben gemäß § 5 DDG</h2>
            <p>
              {siteConfig.companyName}
              <br />
              {siteConfig.address.street}
              <br />
              {siteConfig.address.postalCode} {siteConfig.address.city}
              <br />
              {siteConfig.address.country}
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-body text-xl text-ink">Vertretungsberechtigte Person</h2>
            <p><LegalValue value={siteConfig.legal.responsiblePerson} /></p>
          </section>

          <section>
            <h2 className="mb-3 font-body text-xl text-ink">Kontakt</h2>
            <p>
              Telefon: {siteConfig.phone}
              <br />
              E-Mail: <LegalValue value={siteConfig.email} />
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-body text-xl text-ink">Handwerksrechtliche Angaben</h2>
            <p>
              Zuständige Handwerkskammer: <LegalValue value={siteConfig.legal.chamber} />
              <br />
              Eintragung / Nummer: <LegalValue value={siteConfig.legal.registrationNumber} />
              <br />
              Gesetzliche Berufsbezeichnung und Verleihungsstaat: Betreiberangabe erforderlich
              <br />
              Berufsrechtliche Regelungen und Fundstelle: Betreiberangabe erforderlich
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-body text-xl text-ink">Register und Umsatzsteuer</h2>
            <p>
              Registergericht und Registernummer, falls vorhanden: <LegalValue value={siteConfig.legal.registrationCourt} />
              <br />
              Umsatzsteuer-Identifikationsnummer, falls vorhanden: <LegalValue value={siteConfig.legal.vatId} />
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-body text-xl text-ink">Verantwortlich für den Inhalt</h2>
            <p>
              Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV:{" "}
              <a
                href={siteConfig.contentResponsible.url}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:text-pigment"
              >
                {siteConfig.contentResponsible.name}
              </a>
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-body text-xl text-ink">Verbraucherstreitbeilegung</h2>
            <p>
              Die Betreiberentscheidung zur Bereitschaft oder Verpflichtung zur Teilnahme an einem
              Verbraucherschlichtungsverfahren ist noch zu bestätigen. Eine veraltete Verlinkung zur
              früheren EU-Online-Streitbeilegungsplattform wird nicht verwendet.
            </p>
          </section>

          <p className="border-t border-stone pt-6 text-xs text-muted">
            Dieses Impressum enthält bewusst keine geratenen Register-, Kammer-, Steuer- oder
            Vertretungsangaben. Vor der Veröffentlichung ist eine abschließende Prüfung durch den Betreiber
            beziehungsweise eine geeignete Rechtsberatung erforderlich.
          </p>
        </div>
      </Container>
    </div>
  );
}
