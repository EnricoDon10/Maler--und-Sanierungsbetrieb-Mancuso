import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { DemoBadge } from "@/components/ui/demo-badge";

export const metadata: Metadata = {
  title: "Datenschutz",
  robots: { index: false, follow: true },
};

export default function DatenschutzPage() {
  return (
    <div className="py-32 sm:py-40">
      <Container className="max-w-3xl">
        <div className="mb-8">
          <DemoBadge>Vor Livegang prüfen — siehe LEGAL_NOTES.md</DemoBadge>
        </div>
        <h1 className="font-editorial text-display-md text-ink">Datenschutzerklärung</h1>

        <div className="mt-12 space-y-10 text-sm leading-relaxed text-ink-soft">
          <section>
            <h2 className="mb-3 font-editorial text-xl text-ink">1. Verantwortlicher</h2>
            <p>
              {siteConfig.companyName}
              <br />
              {siteConfig.address.street}, {siteConfig.address.postalCode} {siteConfig.address.city}
              <br />
              E-Mail: {siteConfig.email}
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-editorial text-xl text-ink">2. Hosting</h2>
            <p>
              Diese Website wird als statischer Export bei IONOS gehostet. Beim Aufruf der Seiten
              verarbeitet der Hosting-Anbieter technisch notwendige Zugriffsdaten (z. B. IP-Adresse,
              Datum/Uhrzeit, aufgerufene Seite) in Server-Logfiles. Details zur Verarbeitung durch IONOS
              entnehmen Sie bitte der Datenschutzerklärung von IONOS.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-editorial text-xl text-ink">3. Keine Analyse- oder Trackingdienste</h2>
            <p>
              Diese Website bindet standardmäßig keine Analyse- oder Trackingdienste (z. B. Google
              Analytics, Meta Pixel, Hotjar) und keine externen Karten-Einbettungen ein. Es werden keine
              Cookies zu Marketing- oder Analysezwecken gesetzt.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-editorial text-xl text-ink">4. Kontaktformular</h2>
            <p>
              Das Kontaktformular verarbeitet Ihre Eingaben (Name, Telefon optional, E-Mail-Adresse,
              gewählte Leistung, Nachricht) ausschließlich lokal im Browser zur Eingabeprüfung.
              Solange der Online-Versand technisch nicht angebunden ist, werden diese Daten{" "}
              <strong>nicht</strong> an einen Server übertragen oder gespeichert. Sobald ein echter
              Versandweg eingerichtet ist, wird dieser Abschnitt entsprechend aktualisiert und beschreibt
              dann Zweck, Rechtsgrundlage (Art. 6 Abs. 1 lit. b DSGVO, Vertragsanbahnung) und
              Speicherdauer der Verarbeitung.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-editorial text-xl text-ink">5. Ihre Rechte</h2>
            <p>
              Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung
              Ihrer personenbezogenen Daten sowie ein Recht auf Datenübertragbarkeit und Widerspruch.
              Wenden Sie sich dazu an die oben genannte Kontaktadresse. Zudem besteht ein
              Beschwerderecht bei der zuständigen Datenschutzaufsichtsbehörde.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-editorial text-xl text-ink">6. Änderung dieser Datenschutzerklärung</h2>
            <p>
              Diese Datenschutzerklärung wird angepasst, sobald sich der Funktionsumfang der Website
              ändert (z. B. Anbindung des Kontaktformular-Versands, Einbindung weiterer Dienste).
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
