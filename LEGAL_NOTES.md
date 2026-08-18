# Rechtliche und betriebliche Prüfpunkte vor Livegang

**Dies ist keine Rechtsberatung.** Die Website enthält keine erfundenen
Register-, Steuer-, Kammer- oder Verantwortlichkeitsangaben. Die offenen
Punkte sind zusätzlich in [`docs/MISSING_INFORMATION.md`](docs/MISSING_INFORMATION.md)
gebündelt.

## 1. Zentrale Konfiguration

In [`src/config/site.ts`](src/config/site.ts) sind derzeit nur die im Projekt
bestätigten Firmen-, Telefon- und Adressdaten befüllt. Vor Veröffentlichung
prüfen und ergänzen:

- [ ] Produktionsdomain `siteUrl`
- [ ] vertretungsberechtigte Person und redaktionell Verantwortliche:r
- [ ] Handwerkskammer/Handwerksrolle, falls einschlägig
- [ ] Registergericht und Registernummer
- [ ] USt-IdNr., falls vorhanden
- [ ] echte Geschäfts-WhatsApp-Nummer nur nach ausdrücklicher Verifizierung
- [ ] reale Referenzen, Bewertungen und Bildrechte

## 2. Impressum und Datenschutz

Das Impressum verwendet die aktuelle Bezeichnung „Angaben gemäß § 5 DDG“
und zeigt offene Betreiberangaben sichtbar als offen. Die Pflichtangaben, die
Verbraucherstreitbeilegung und die verantwortliche Person müssen vor dem
Livegang mit den echten Unternehmensunterlagen geprüft werden. Die frühere
EU-ODR-Verlinkung wurde nicht übernommen, weil die Plattform zum 20.07.2025
eingestellt wurde.

Die Datenschutzerklärung bildet den aktuell gefundenen technischen Stand ab:
statisches IONOS-Hosting, lokale Manrope-Schrift und lokale Assets, keine
Analyse-/Marketing-SDKs und eine optionale Google-Maps-Einbindung. Hosting-,
AVV-, Logaufbewahrungs- und Drittlanddetails müssen mit dem konkret gebuchten
IONOS-Produkt und dem Betreibervertrag abgeglichen werden.

## 3. Consent und externe Dienste

Google Maps wird nicht initial geladen. Erst die Einwilligung „Externe Medien“
setzt das iframe ein; die Auswahl kann über `Cookie-Einstellungen` im Footer
geändert werden. Keine nicht notwendigen Cookies, Analyse- oder Marketing-
Dienste wurden im Projekt gefunden.

- [ ] vor Veröffentlichung die Datenschutzbewertung der Google-Maps-
      Einbindung und den konkreten Anbieterstand prüfen
- [ ] bei jedem neuen externen Dienst dessen Zweck, Anbieter, Speicherort,
      Rechtsgrundlage und Widerruf in Consent und Datenschutz ergänzen

## 4. Formular

Der Export enthält keinen Server, keine Datenbank und keinen E-Mail-Endpunkt.
Das Formular nutzt die verifizierte geschäftliche E-Mail-Adresse
`Info@malerbetrieb-mancuso.de` als `mailto:`-Transport. Die Nutzer:innen
senden die vorbereitete Nachricht selbst ab; es wird kein Erfolg behauptet,
bevor das externe Programm sie nicht tatsächlich übernommen hat. Vor dem
Livegang sollte der Betreiber den Mail-Client-Workflow auf den Zielgeräten
noch einmal prüfen.

## 5. Bildmaterial und Inhalte

- [ ] Symbolbilder/Platzhalter vor Livegang durch eigene, lizenzierte oder
      ausdrücklich freigegebene Bilder ersetzen oder als Platzhalter belassen
- [ ] bei erkennbaren Personen Einwilligung und Ablage der Nachweise sichern
- [ ] Demo-Bewertungen und der markierte Über-uns-Platzhalter erst nach
      Freigabe mit echten Inhalten ersetzen

## 6. Deployment und Sicherheit

- [ ] Produktionsdomain und Zielverzeichnis mit IONOS verifizieren; nichts
      aus Platzhaltern erraten
- [ ] AVV und Verzeichnis der Verarbeitungstätigkeiten betrieblich prüfen
- [ ] `public/.htaccess` nach dem Upload auf Apache/IONOS testen; besonders
      CSP und die Google-Maps-Freigabe müssen funktional zusammenpassen
- [ ] HTTPS, Redirects, Statuscodes, direkte `/impressum/`- und
      `/datenschutz/`-Aufrufe, mobile Darstellung und Browserkonsole prüfen
