# Rechtliche Prüfpunkte vor Livegang

**Dies ist keine Rechtsberatung.** Diese Liste fasst zusammen, welche
Platzhalter und Annahmen im Code vor der Veröffentlichung durch den
Betreiber (ggf. mit steuerlicher/rechtlicher Beratung) geprüft und ersetzt
werden müssen.

## 1. Firmenkonfiguration (`src/config/site.ts`)

Alle `{{PLATZHALTER}}`-Werte ersetzen:

- [ ] `siteUrl` — Produktionsdomain (wird für `sitemap.xml`, `robots.txt` und
      Open-Graph-Tags verwendet)
- [ ] `phone` / `phoneHref`
- [ ] `email`
- [ ] `address` (Straße, PLZ, Ort)
- [ ] `serviceArea` / `serviceAreaCities`
- [ ] `legal.registrationCourt`, `legal.registrationNumber`,
      `legal.vatId`, `legal.responsiblePerson`, `legal.chamber`
- [ ] `legalForm`
- [ ] `whatsappNumber` / `whatsappHref` — nur setzen, wenn ein echter
      WhatsApp-Business-Kontakt gewünscht ist (aktuell bewusst leer, daher
      wird der Kontaktweg auf der Website nicht angezeigt)
- [ ] `experienceYears`, `completedProjects`, `googleRating`,
      `googleReviewCount`, `googleReviewUrl` — nur befüllen, wenn real belegt

## 2. Impressum (`src/app/impressum/page.tsx`)

- [ ] Vollständigkeit gemäß § 5 TMG prüfen (insbesondere bei GmbH/UG:
      Geschäftsführung, Handelsregister, Stammkapitalangaben soweit
      erforderlich)
- [ ] Handwerksrechtliche Angaben (Handwerkskammer, Rolle-Nr.) mit der
      tatsächlichen Eintragung abgleichen
- [ ] Abschnitt zur EU-Streitschlichtung/Verbraucherschlichtung final
      formulieren (aktuell als Platzhalter-Formulierung markiert)
- [ ] `robots: noindex` in der Metadata entfernen, sobald der Inhalt final ist
      (aktuell bewusst `noindex`, solange Platzhalter enthalten sind)

## 3. Datenschutzerklärung (`src/app/datenschutz/page.tsx`)

- [ ] Abschnitt „Kontaktformular" aktualisieren, sobald ein echter Versandweg
      angebunden ist (Zweck, Rechtsgrundlage, Speicherdauer, ggf.
      Auftragsverarbeiter wie ein E-Mail-/Formular-Dienst ergänzen)
- [ ] Prüfen, ob durch den gewählten Versandweg (z. B. externer
      Formular-Dienst) ein AV-Vertrag nötig wird
- [ ] Abschnitt „Hosting" mit dem tatsächlichen IONOS-Produkt/Standort
      abgleichen
- [ ] `robots: noindex` entfernen, sobald final
- [ ] Falls später doch Analyse-/Trackingdienste oder eingebettete Karten
      hinzukommen: entsprechende Abschnitte ergänzen und ggf. eine
      Consent-Lösung (Cookie-Banner) einführen — aktuell bewusst **nicht**
      vorhanden, da keine zustimmungspflichtigen Dienste eingebunden sind

## 4. Kontaktformular

- [ ] Versandweg anbinden (siehe Kopfkommentar in
      `src/components/sections/contact-form.tsx`)
- [ ] Nach Anbindung: Datenschutzerklärung entsprechend aktualisieren
      (siehe Punkt 3)
- [ ] Prüfen, ob eine Double-Opt-in- oder Bestätigungslogik gewünscht ist

## 5. Bildmaterial

- [ ] Alle `ArtisticPlaceholder`-Flächen sind Platzhalter, keine Fotografie.
      Vor Livegang durch echte, lizenzierte Projektfotos ersetzen oder
      bewusst als Gestaltungselement beibehalten.
- [ ] Bei künftigem Einsatz von Stockfotografie: Lizenzbedingungen und
      Bildnachweise dokumentieren.
- [ ] Bei Fotos mit erkennbaren Personen: Einwilligungen (Recht am eigenen
      Bild) einholen.

## 6. Referenzen & Bewertungen

- [ ] Alle Projekte im Abschnitt „Ausgewählte Projekte" sind als
      Beispielprojekt/Symbolbild gekennzeichnet — vor Livegang durch echte
      Referenzen ersetzen oder Kennzeichnung beibehalten.
- [ ] Alle Bewertungen im Abschnitt „Bewertungen" sind Demo-Inhalte — erst
      nach Freigabe echter Google-Bewertungen (inkl. Verlinkung) ersetzen.
- [ ] „Über uns"-Text ist ein Platzhaltertext — vor Livegang durch einen
      authentischen, freigegebenen Text ersetzen.

## 7. Barrierefreiheit

- [ ] Sofern gesetzlich relevant (z. B. BFSG je nach Geschäftsmodell/Größe),
      prüfen, ob eine Barrierefreiheitserklärung erforderlich ist.

## 8. Allgemein

- [ ] Domain/Impressum-Adresse müssen übereinstimmen (kein Etikettenschwindel).
- [ ] Keine externen Tracking-/Analyse-Skripte ohne aktualisierte
      Datenschutzerklärung und ggf. Consent-Mechanismus einbinden.
