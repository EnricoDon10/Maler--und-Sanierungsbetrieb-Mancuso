import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { DemoBadge } from "@/components/ui/demo-badge";

export const metadata: Metadata = {
  title: "Impressum",
  robots: { index: false, follow: true },
};

export default function ImpressumPage() {
  return (
    <div className="py-32 sm:py-40">
      <Container className="max-w-3xl">
        <div className="mb-8">
          <DemoBadge>Vor Livegang prüfen — siehe LEGAL_NOTES.md</DemoBadge>
        </div>
        <h1 className="font-editorial text-display-md text-ink">Impressum</h1>

        <div className="mt-12 space-y-10 text-sm leading-relaxed text-ink-soft">
          <section>
            <h2 className="mb-3 font-editorial text-xl text-ink">Angaben gemäß § 5 TMG</h2>
            <p>
              {siteConfig.companyName}
              {siteConfig.legalForm !== "{{RECHTSFORM}}" ? ` (${siteConfig.legalForm})` : " {{RECHTSFORM}}"}
              <br />
              {siteConfig.address.street}
              <br />
              {siteConfig.address.postalCode} {siteConfig.address.city}
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-editorial text-xl text-ink">Vertreten durch</h2>
            <p>{siteConfig.legal.responsiblePerson}</p>
          </section>

          <section>
            <h2 className="mb-3 font-editorial text-xl text-ink">Kontakt</h2>
            <p>
              Telefon: {siteConfig.phone}
              <br />
              E-Mail: {siteConfig.email}
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-editorial text-xl text-ink">Handwerksrechtliche Angaben</h2>
            <p>
              Zuständige Handwerkskammer: {siteConfig.legal.chamber}
              <br />
              Eintragungsnummer Handwerksrolle: {siteConfig.legal.registrationNumber}
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-editorial text-xl text-ink">Umsatzsteuer-ID</h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz: {siteConfig.legal.vatId}
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-editorial text-xl text-ink">Registereintrag</h2>
            <p>{siteConfig.legal.registrationCourt}</p>
          </section>

          <section>
            <h2 className="mb-3 font-editorial text-xl text-ink">
              Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
            </h2>
            <p>{siteConfig.legal.responsiblePerson}</p>
          </section>

          <section>
            <h2 className="mb-3 font-editorial text-xl text-ink">EU-Streitschlichtung</h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{" "}
              <a
                href="https://ec.europa.eu/consumers/odr/"
                className="underline underline-offset-4"
                target="_blank"
                rel="noreferrer"
              >
                https://ec.europa.eu/consumers/odr/
              </a>
              . Unsere E-Mail-Adresse finden Sie oben im Impressum. Wir sind nicht bereit oder verpflichtet, an
              Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen — dies ist vor
              Livegang final zu prüfen und ggf. anzupassen.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
