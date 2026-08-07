# Rechtliche Prüfpunkte vor Livegang

**Dies ist keine Rechtsberatung.** Diese Liste fasst zusammen, welche
Platzhalter und Annahmen im Code vor der Veröffentlichung durch den
Betreiber (ggf. mit steuerlicher/rechtlicher Beratung) geprüft und ersetzt
werden müssen.

## 1. Firmenkonfiguration (`src/config/site.ts`)

Bereits mit realen, vom Betreiber bestätigten Daten befüllt: `companyName`,
`phone`/`phoneHref`, `address` (Straße, PLZ, Ort), `serviceArea`.

Noch offene `{{PLATZHALTER}}`-Werte ersetzen:

- [ ] `siteUrl` — Produktionsdomain (wird für `sitemap.xml`, `robots.txt` und
      Open-Graph-Tags verwendet)
- [ ] `email`
- [ ] `legal.registrationCourt`, `legal.registrationNumber`,
      `legal.vatId`, `legal.responsiblePerson`, `legal.chamber`
- [ ] `experienceYears`, `completedProjects`, `googleRating`,
      `googleReviewCount`, `googleReviewUrl` — nur befüllen, wenn real belegt

## 2. WhatsApp-Nummer im Kontaktformular — WICHTIG

`src/components/sections/contact-form.tsx` öffnet beim Absenden WhatsApp mit
einer vorausgefüllten Nachricht an die Nummer `4915168488353`. Diese Nummer
wurde vom Betreiber im Chat **ausdrücklich als Testnummer** genannt.

- [ ] Vor Livegang zwingend durch die echte Geschäfts-WhatsApp-Nummer ersetzen
      (Konstante `WHATSAPP_NUMBER` in der Datei).
- [ ] Prüfen, ob die genutzte WhatsApp-Nummer den WhatsApp-Business-Nutzungs­
      bedingungen entsprechend eingerichtet ist.
- [ ] Datenschutzerklärung (Abschnitt „Kontaktformular & WhatsApp") nach
      einer Nummernänderung auf Aktualität prüfen.

## 3. Google Maps im Kontaktbereich

Der Kontaktbereich bindet auf ausdrücklichen Wunsch des Betreibers einen
Google-Maps-Kartenausschnitt direkt ein (`src/components/sections/contact.tsx`
→ `MapEmbed`), ohne vorgeschaltete Klick-zum-Laden-Bestätigung. Dabei wird
beim Aufruf der Seite die IP-Adresse an Google übertragen.

- [ ] Prüfen, ob eine direkte Einbindung ohne Consent-Mechanismus für die
      Zielgruppe/Rechtslage akzeptiert wird, oder ob stattdessen eine
      Zwei-Klick-Lösung (Karte erst nach Nutzerinteraktion laden) gewünscht
      ist — technisch mit vertretbarem Aufwand nachrüstbar.
- [ ] Adresse/Firmenname im Karten-Query (`MapEmbed`) auf Aktualität prüfen.

## 4. Impressum (`src/app/impressum/page.tsx`)

- [ ] Vollständigkeit gemäß § 5 TMG prüfen (bei GmbH: Geschäftsführung,
      Handelsregister, ggf. Stammkapitalangaben)
- [ ] Handwerksrechtliche Angaben (Handwerkskammer, Rolle-Nr.) mit der
      tatsächlichen Eintragung abgleichen
- [ ] Abschnitt zur EU-Streitschlichtung/Verbraucherschlichtung final
      formulieren (aktuell als Platzhalter-Formulierung markiert)
- [ ] `robots: noindex` in der Metadata entfernen, sobald der Inhalt final ist

## 5. Datenschutzerklärung (`src/app/datenschutz/page.tsx`)

- [ ] Abschnitt „Google Maps" bei Änderungen an der Einbindung aktuell halten
- [ ] Abschnitt „Kontaktformular & WhatsApp" bei Nummernänderung prüfen
- [ ] Abschnitt „Hosting" mit dem tatsächlichen IONOS-Produkt/Standort
      abgleichen
- [ ] `robots: noindex` entfernen, sobald final

## 6. Bildmaterial

- [ ] Alle `ArtisticPlaceholder`-Flächen (Hero, Leistungen, Über uns,
      Vorher/Nachher) sind Platzhalter, keine Fotografie. Vor Livegang durch
      echte, lizenzierte Fotos ersetzen oder bewusst als Gestaltungselement
      beibehalten.
- [ ] Bei künftigem Einsatz von Stockfotografie: Lizenzbedingungen und
      Bildnachweise dokumentieren.
- [ ] Bei Fotos mit erkennbaren Personen: Einwilligungen (Recht am eigenen
      Bild) einholen.

## 7. Bewertungen & Über uns

- [ ] Alle Bewertungen im Abschnitt „Bewertungen" sind Demo-Inhalte — erst
      nach Freigabe echter Google-Bewertungen (inkl. Verlinkung) ersetzen.
- [ ] „Über uns"-Text ist ein Platzhaltertext — vor Livegang durch einen
      authentischen, freigegebenen Text ersetzen.

## 8. Barrierefreiheit

- [ ] Sofern gesetzlich relevant (z. B. BFSG je nach Geschäftsmodell/Größe),
      prüfen, ob eine Barrierefreiheitserklärung erforderlich ist.

## 9. Allgemein

- [ ] Domain/Impressum-Adresse müssen übereinstimmen (kein Etikettenschwindel).
- [ ] Keine externen Tracking-/Analyse-Skripte ohne aktualisierte
      Datenschutzerklärung und ggf. Consent-Mechanismus einbinden.
