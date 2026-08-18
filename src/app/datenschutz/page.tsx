import type { Metadata } from "next";
import { isConfiguredValue, siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { DemoBadge } from "@/components/ui/demo-badge";

export const metadata: Metadata = {
  title: "Datenschutz",
  robots: { index: false, follow: true },
};

export default function DatenschutzPage() {
  const transportConfigured = isConfiguredValue(siteConfig.whatsappNumber) || isConfiguredValue(siteConfig.email);

  return (
    <div className="py-32 sm:py-40">
      <Container className="max-w-3xl">
        <div className="mb-8">
          <DemoBadge>Betreiberangaben und Vertragsdetails teilweise offen, bitte vor Livegang prüfen</DemoBadge>
        </div>
        <h1 className="font-body text-display-md text-ink">Datenschutzerklärung</h1>

        <div className="mt-12 space-y-10 text-sm leading-relaxed text-ink-soft">
          <section>
            <h2 className="mb-3 font-body text-xl text-ink">1. Verantwortlicher</h2>
            <p>
              {siteConfig.companyName}
              <br />
              {siteConfig.address.street}, {siteConfig.address.postalCode} {siteConfig.address.city}
              <br />
              Telefon: {siteConfig.phone}
              <br />
              E-Mail:{" "}
              {isConfiguredValue(siteConfig.email) ? (
                <a href={`mailto:${siteConfig.email}`} className="underline underline-offset-4 hover:text-pigment">
                  {siteConfig.email}
                </a>
              ) : (
                "Betreiberangabe erforderlich"
              )}
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-body text-xl text-ink">2. Hosting und Server-Logfiles</h2>
            <p>
              Diese Website wird als statischer Export für IONOS-Webhosting bereitgestellt. Beim Aufruf werden
              technisch erforderliche Zugriffsdaten verarbeitet, insbesondere angeforderte Datei, Zeitpunkt,
              Referrer, Browser-/Betriebssystemdaten und eine anonymisierte IP-Adresse. Nach den aktuellen
              Produktinformationen von IONOS werden Webhosting-Besucherdaten 8 Wochen gespeichert. Der konkrete
              Vertrag, die verwendete IONOS-Produktvariante und ein gegebenenfalls erforderlicher Vertrag zur
              Auftragsverarbeitung sind vom Betreiber zu bestätigen.
            </p>
            <p className="mt-3">
              Weitere Informationen: {" "}
              <a
                href="https://www.ionos.de/hilfe/datenschutz/datenverarbeitung-durch-ihr-ionos-produktes/datenverarbeitung-durch-webhosting-produkte/"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                IONOS: Datenverarbeitung durch Webhosting-Produkte
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-body text-xl text-ink">3. Lokal eingebundene Schriftarten und Medien</h2>
            <p>
              Die Website verwendet Manrope über `next/font` und liefert die erzeugten Schriftdateien aus dem
              eigenen Export aus. Beim normalen Seitenaufruf wird kein Google-Font-Server kontaktiert. Logo und
              Hero-Bild werden ebenfalls lokal geladen. Für das Hero-Bild liegt ein Quellenhinweis im Projekt vor.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-body text-xl text-ink">4. Kontaktaufnahme</h2>
            <p>
              Telefon- und E-Mail-Links öffnen das jeweils gewählte Kommunikationsprogramm. Die weitere
              Verarbeitung erfolgt beim jeweiligen Telekommunikations- oder E-Mail-Anbieter und nach dessen
              Informationen. Die geschäftliche E-Mail-Adresse ist als {siteConfig.email} hinterlegt.
            </p>
            <p className="mt-3">
              {transportConfigured
                ? "Das Formular bereitet eine Nachricht für den konfigurierten Kontaktweg vor. Die Übertragung erfolgt erst, wenn die Nachricht im geöffneten Programm selbst abgesendet wird."
                : "Das Formular prüft Eingaben derzeit ausschließlich lokal im Browser. Es ist noch kein verifizierter Versandtransport konfiguriert; beim Absenden werden keine Formulardaten automatisch übertragen."}
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-body text-xl text-ink">5. Google Maps und externe Medien</h2>
            <p>
              Im Kontaktbereich wird zunächst nur ein lokaler Hinweis angezeigt. Ein Google-Maps-iframe wird erst
              erzeugt, wenn du über „Externe Karte laden&quot; oder eine entsprechende Consent-Auswahl die Kategorie
              „Externe Medien&quot; freigibst. Anbieter ist Google Ireland Limited, Gordon House, Barrow Street,
              Dublin 4, Irland. Dabei können insbesondere IP-Adresse und technische Zugriffsdaten an Google
              übermittelt und unter Umständen außerhalb des EWR verarbeitet werden. Rechtsgrundlage ist die
              Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO. Der Widerruf ist jederzeit über „Cookie-Einstellungen&quot;
              im Footer möglich; der iframe wird dann aus dem DOM entfernt.
            </p>
            <p className="mt-3">
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                Google-Datenschutzerklärung
              </a>
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-body text-xl text-ink">6. Consent-Speicherung</h2>
            <p>
              Die Website speichert eine minimale, versionierte Einwilligungsentscheidung im Local Storage des
              Browsers unter dem Schlüssel `mancuso-consent`. Gespeichert werden Consent-Version, Zeitpunkt,
              notwendiger Betrieb und die Auswahl für externe Medien. Es werden dabei keine Analyse- oder
              Marketingdaten erfasst. Ist der Browser-Speicher nicht verfügbar, gilt die Auswahl nur für die
              aktuelle Sitzung.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-body text-xl text-ink">7. Keine Analyse- oder Marketingdienste</h2>
            <p>
              Im Projekt wurden keine Analyse-, Marketing-, Pixel-, Tag-Manager-, Social-, Video-, Captcha- oder
              Chat-Dienste gefunden. Es werden keine entsprechenden Cookies gesetzt.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-body text-xl text-ink">8. Betroffenenrechte</h2>
            <p>
              Betroffene haben nach Maßgabe der gesetzlichen Voraussetzungen insbesondere Rechte auf Auskunft,
              Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Eine
              erteilte Einwilligung kann mit Wirkung für die Zukunft widerrufen werden. Außerdem besteht ein
              Beschwerderecht bei einer Datenschutzaufsichtsbehörde. Für die Ausübung der Rechte kann die oben
              genannte geschäftliche E-Mail-Adresse verwendet werden; die finale Betreiberzuständigkeit ist vor
              Veröffentlichung noch mit den Unternehmensunterlagen abzugleichen.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-body text-xl text-ink">9. Stand und Prüfung</h2>
            <p>
              Diese Erklärung beschreibt den aktuellen technischen Projektstand. Betreiberdaten, IONOS-Vertrag,
              Aufbewahrung konkreter Kontaktanfragen und die finale rechtliche Formulierung sind vor der
              Veröffentlichung zu prüfen und zu vervollständigen.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
