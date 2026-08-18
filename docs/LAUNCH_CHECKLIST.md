# Launch-Checkliste

## Vor dem Upload

- [x] Static Export technisch eingerichtet.
- [x] Build, TypeScript und Lint ohne Fehler.
- [x] E2E-Abdeckung für Consent, Navigation, Formular, Legal-Routen und
      responsive UI ergänzt.
- [x] Google Maps bis zur Auswahl blockiert.
- [x] Keine Test-WhatsApp-Nummer im Runtime-Code.
- [x] Keine Analyse-/Marketingdienste gefunden.
- [x] Security-Header-Strategie in `public/.htaccess` ergänzt.
- [x] `export/out/` als IONOS-Übergabestand erzeugt.
- [ ] Produktionsdomain und E-Mail in `src/config/site.ts` eintragen.
- [ ] Impressum/Datenschutz mit echten Betreiberangaben rechtlich prüfen.
- [x] Geschäftliche E-Mail als `mailto:`-Transport eingebunden und im Formularzustand berücksichtigt.
- [ ] Optionalen serverseitigen Formulartransport nur bei Bedarf planen.
- [ ] IONOS AVV, Log-/Hostingdetails und Remote-Verzeichnis bestätigen.
- [ ] Bildrechte, Geschäftsführerfoto, Referenzen und Reviews freigeben.

## Nach dem Upload auf IONOS

- [ ] HTTPS und kanonische Domain prüfen.
- [ ] `/`, `/impressum/`, `/datenschutz/`, `/robots.txt`, `/sitemap.xml`
      direkt öffnen und Statuscodes prüfen.
- [ ] Browserkonsole und fehlende `_next`-Assets prüfen.
- [ ] Erstbesuch: Karte bleibt blockiert.
- [ ] Consent „Externe Medien“: Karte lädt.
- [ ] Footer „Cookie-Einstellungen“: Widerruf entfernt die Karte.
- [ ] Mobile Navigation, Formvalidierung und `tel:`-Link prüfen.
- [ ] `.htaccess`-Header mit Browser-/Headerprüfung verifizieren.
