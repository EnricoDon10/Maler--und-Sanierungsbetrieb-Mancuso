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
              Telefon: {siteConfig.phone}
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
            <h2 className="mb-3 font-editorial text-xl text-ink">3. Google Maps (Kartendarstellung)</h2>
            <p>
              Im Bereich „Kontakt&quot; binden wir einen Kartenausschnitt von Google Maps ein, um unseren
              Standort anzuzeigen. Anbieter ist Google Ireland Limited, Gordon House, Barrow Street,
              Dublin 4, Irland. Beim Aufruf der Kontaktsektion wird Ihre IP-Adresse an Google übertragen;
              Google kann diese Daten auch außerhalb der EU/des EWR (u. a. in den USA) verarbeiten.
              Rechtsgrundlage ist unser berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO) an einer
              anschaulichen, leicht auffindbaren Standortdarstellung. Weitere Informationen: Google-
              Datenschutzerklärung unter{" "}
              <a
                href="https://policies.google.com/privacy"
                className="underline underline-offset-4"
                target="_blank"
                rel="noreferrer"
              >
                policies.google.com/privacy
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-editorial text-xl text-ink">4. Kontaktformular &amp; WhatsApp</h2>
            <p>
              Das Kontaktformular verarbeitet Ihre Eingaben (Name, Telefon optional, E-Mail-Adresse,
              gewählte Leistung, Nachricht) zunächst ausschließlich lokal im Browser zur Eingabeprüfung.
              Beim Absenden öffnet die Website WhatsApp mit einer vorausgefüllten Nachricht an unsere
              Geschäftsnummer — es werden dabei noch keine Daten automatisch an uns oder an WhatsApp
              übertragen. Erst wenn Sie die Nachricht in WhatsApp selbst absenden, wird sie über den
              Dienst der WhatsApp Ireland Limited an uns übermittelt; ab diesem Zeitpunkt gilt die
              Datenschutzerklärung von WhatsApp/Meta. Rechtsgrundlage der Verarbeitung durch uns ist
              Art. 6 Abs. 1 lit. b DSGVO (Bearbeitung Ihrer Anfrage).
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-editorial text-xl text-ink">5. Keine Analyse- oder Trackingdienste</h2>
            <p>
              Diese Website bindet keine Analyse- oder Trackingdienste zu Marketingzwecken ein (z. B.
              Google Analytics, Meta Pixel, Hotjar) und setzt keine entsprechenden Cookies.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-editorial text-xl text-ink">6. Ihre Rechte</h2>
            <p>
              Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung
              Ihrer personenbezogenen Daten sowie ein Recht auf Datenübertragbarkeit und Widerspruch.
              Wenden Sie sich dazu an die oben genannte Kontaktadresse. Zudem besteht ein
              Beschwerderecht bei der zuständigen Datenschutzaufsichtsbehörde.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-editorial text-xl text-ink">7. Änderung dieser Datenschutzerklärung</h2>
            <p>
              Diese Datenschutzerklärung wird angepasst, sobald sich der Funktionsumfang der Website
              ändert (z. B. Anbindung eines zusätzlichen Formular-Versands, Einbindung weiterer Dienste).
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
