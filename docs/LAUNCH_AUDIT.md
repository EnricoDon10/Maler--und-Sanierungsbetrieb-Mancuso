# Launch-Audit — Maler- und Sanierungsbetrieb Mancuso

Audit-Basis: Quellcode, statischer Export und lokale Vorschau vor der Launch-Readiness-Runde.
Stand: 18.08.2026. Dies ist eine technische Bestandsaufnahme und keine Rechtsberatung.

## Kurzfazit vor der Umsetzung

Die Website ist als hochwertiger Next.js-Static-Export weit entwickelt. Der wichtigste technische
Datenschutzbefund ist der direkt geladene Google-Maps-iframe. Ein Consent-System fehlt. Außerdem
sind Kontakttransport, Produktionsdomain, E-Mail-Adresse und mehrere rechtliche Betreiberangaben
noch nicht verifiziert. Diese Punkte verhindern einen verantwortbaren Livegang mit vollständiger
Kontakt- und Rechtskonfiguration.

## Kategorien

| Bereich | Status | Befund vor der Umsetzung |
|---|---|---|
| Impressum | ⚠️ vorhanden / verbesserungswürdig | Route und Footer-Link vorhanden; rechtliche Platzhalter sichtbar, Überschrift verweist noch auf TMG, Angaben zu Vertretung, Kammer, Register, USt-ID und Schlichtung offen. |
| Datenschutz | ⚠️ vorhanden / verbesserungswürdig | Hosting, Map und WhatsApp werden beschrieben; Google Maps wird aber ohne vorherige Einwilligung geladen. Verantwortlicher/E-Mail und konkrete IONOS-Vertragsdaten fehlen. |
| Cookie / Consent | ❌ fehlt | Keine Consent-Oberfläche und keine versionierte Storage-Entscheidung. |
| Hosting | ✅ vorhanden / korrekt | Next.js Static Export; lokaler Preview-Server und IONOS-Dokumentation vorhanden. Exaktes Live-Remote-Verzeichnis ist offen. |
| Datenbank | ✅ keine Nutzung erkannt | Keine MySQL-Verbindung, keine API-Route und keine Datenbankabhängigkeit im Projekt gefunden. |
| Kontaktformular | ⚠️ vorhanden / verbesserungswürdig | Clientseitige Validierung und Honeypot vorhanden; kein Server-/E-Mail-Transport. Formular öffnet aktuell WhatsApp mit einer als Testnummer dokumentierten Nummer. |
| Externe Dienste | ⚠️ vorhanden / verbesserungswürdig | Google Maps als aktiver iframe; WhatsApp nur als externe Navigation nach Formularabsendung. Keine weiteren aktiven SDKs gefunden. |
| Tracking | ✅ keine Nutzung erkannt | Keine Analytics-, Pixel-, Tag-Manager- oder Session-Tracking-Ressourcen gefunden. |
| Schriftarten | ✅ vorhanden / korrekt | Manrope wird über `next/font` beim Build eingebunden und im Export lokal ausgeliefert; kein Runtime-Font-Request an Google. |
| Karten | ⚠️ vorhanden / verbesserungswürdig | Google Maps lädt vor Einwilligung und muss durch lokalen Placeholder mit gezielter Freigabe ersetzt werden. |
| Social Media | ✅ keine aktiven Einbindungen erkannt | Nur leere Konfigurationsfelder; keine Social-Plugins oder Social-Embeds. |
| Bilder | ⚠️ vorhanden / verbesserungswürdig | Lokale Logo-/Hero-Assets vorhanden; Hero-Motiv mit Quellenhinweis. Geschäftsführerfoto ist weiterhin `MISSING`; Reviews sind Demo-Inhalte. Rechte für weitere Betreiberfotos offen. |
| Sicherheit | ⚠️ vorhanden / verbesserungswürdig | Keine Secrets oder Server-APIs im aktuellen Quellcode erkannt. Statische Security-Header-/`.htaccess`-Strategie und Entfernung der Test-WhatsApp-Zielnummer aus dem Runtime-Code fehlen. |
| SEO | ⚠️ vorhanden / verbesserungswürdig | Metadata, robots, sitemap und LocalBusiness-Schema vorhanden; Domain fällt bei Platzhalterwert auf `example.com`, Canonical/OG-URL und OG-Bild fehlen. |
| Accessibility | ⚠️ vorhanden / verbesserungswürdig | Skip-Link, Labels, Focus-Styling, Mobile-Dialog, Slider und Reduced Motion vorhanden. Formularfehler und Consent-Dialog benötigen noch stärkere Verknüpfung/Fokusführung. |
| Performance | ⚠️ vorhanden / verbesserungswürdig | Self-hosted Font und komprimiertes Hero-Bild vorhanden. Favicon/Logo-PNGs sind groß; Map-iframe wird aktuell unnötig früh geladen. |
| Mobile | ⚠️ prüfen | Mobile Navigation und Fixed CTA sind vorhanden; Consent, Legal-Routen, Formular und Footer müssen in der neuen Launch-Matrix geprüft werden. |
| Fehlerseiten | ✅ vorhanden / korrekt | Eigene `not-found`-Route vorhanden; Status und direkte Static-Export-Auslieferung müssen im Export geprüft werden. |
| Deployment | ❌ fehlt | `out/` wird erzeugt, aber der standardisierte, bereinigte Upload-Stand `export/out/` sowie Manifest fehlen. |
| Rechtliche Betreiberinformationen | ❓ Betreiberangaben erforderlich | Produktionsdomain, geschäftliche E-Mail, vertretungsberechtigte Person, Kammer-/Register-/USt-Daten und Schlichtungsentscheidung sind nicht belegt. |

## Tatsächliche Runtime-Inventur

- Beim ersten lokalen Seitenaufruf existiert ein Google-Maps-iframe mit einer `maps.google.com`-URL.
- Es werden keine Cookies, `localStorage`- oder `sessionStorage`-Einträge angelegt.
- Es wurden keine Analytics-, Marketing-, Captcha-, Social-, Video- oder Chat-Skripte gefunden.
- Manrope, Logo und Hero-Bild werden aus dem lokalen Export geladen.
- Das Formular hat keinen `action`-Transport zu einem Backend; die aktuelle WhatsApp-Weiterleitung ist
  kein Website-Versand und darf nicht mit einer echten Anfrageübermittlung verwechselt werden.
- Die Seite erzeugt keine MySQL-Verbindung und speichert keine Anfrage serverseitig.

## Priorisierung

- **P0:** keine verifizierte vollständige Betreiber-/Kontaktkonfiguration für Legal-Seiten; kein
  belastbarer Formulartransport; Google Maps ohne Consent.
- **P1:** Consent-System, datensparsame Map-Gating-Logik, realistische SEO-Fallbacks, Security-Header,
  bereinigter Export und aktualisierte Datenschutz-/Impressumstexte.
- **P2:** Optimierung der großen Favicon-/Logo-Assets, echte Referenzen und Geschäftsführerfoto.
- **P3:** optionale spätere Analyse-/Marketingdienste — aktuell nicht installieren.

Die Umsetzung behebt alle sicheren technischen P1-Punkte. Betreiber- und Transportdaten bleiben
als offene Blocker dokumentiert und werden nicht erfunden.
