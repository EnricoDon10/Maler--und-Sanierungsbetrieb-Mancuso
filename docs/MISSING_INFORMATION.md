# Fehlende Betreiberinformationen

Diese Liste enthält nur Angaben, die nicht zuverlässig aus dem Projekt abgeleitet werden können.
Keine Platzhalter in dieser Datei als echte Produktionsdaten übernehmen. Die technische Website-
Implementierung bleibt bis zur Bestätigung bewusst defensiv.

1. **Produktionsdomain**
   - **Warum:** Für Canonical-URL, Open Graph, Sitemap, robots und LocalBusiness-Schema.
   - **Wo:** `src/config/site.ts` → `siteUrl`; danach Build/Export.

2. **Vertretungsberechtigte Person**
   - **Warum:** Pflichtangabe für die Mancuso GmbH im Impressum.
   - **Wo:** `src/config/site.ts` → `legal.responsiblePerson`.

3. **Verantwortung für redaktionelle Inhalte**
   - **Status:** Ergänzt: ME Digitale Max Dirr & Enrico Mancuso GbR.
   - **Website:** [medigitale.de](https://medigitale.de)

4. **Zuständige Handwerkskammer und ggf. Eintragung/Nummer**
   - **Warum:** Handwerksrechtliche Angaben müssen korrekt und vollständig sein.
   - **Wo:** `legal.chamber` und `legal.registrationNumber`.

5. **Registergericht und Registernummer, falls vorhanden**
   - **Warum:** Eine GmbH kann registerpflichtige Angaben benötigen; nichts davon darf geraten werden.
   - **Wo:** `legal.registrationCourt` und ergänzende Registerdaten im Impressum.

6. **Umsatzsteuer-Identifikationsnummer, falls vorhanden**
   - **Warum:** Nur bei tatsächlicher Vergabe im Impressum angeben; keine Fantasie-ID verwenden.
   - **Wo:** `legal.vatId`.

7. **Entscheidung zur Verbraucherschlichtung**
   - **Warum:** Das Impressum muss die tatsächliche Bereitschaft oder Nichtbereitschaft korrekt abbilden.
   - **Wo:** Impressum, Abschnitt Verbraucherstreitbeilegung.

8. **Optionaler serverseitiger Formulartransport**
   - **Status:** Der aktuelle Static Export nutzt die bereitgestellte geschäftliche E-Mail als
     `mailto:`-Transport; es gibt keinen Server-/CRM-Endpunkt.
   - **Benötigt nur bei späterem Ausbau:** freigegebene hosting-kompatible Versandlösung, z. B.
     IONOS-PHP-Endpunkt oder geprüfter Anbieter.
   - **Wo:** `src/components/sections/contact-form.tsx` und Datenschutzerklärung.

9. **Bestätigung der Rechte an Betreiber-/Kundenfotos**
   - **Warum:** Personen- und Referenzbilder brauchen eine nachvollziehbare Nutzungsgrundlage.
   - **Wo:** Geschäftsführer-Platzhalter und spätere Referenzsektion.

10. **IONOS-Vertrags-/AVV- und Remote-Verzeichnis-Bestätigung**
    - **Warum:** Für eine belastbare Datenschutz- und Deployment-Dokumentation.
    - **Wo:** `export/IONOS_DEPLOYMENT.md` und Datenschutzerklärung.

## Nicht benötigt / nicht gefunden

- Keine MySQL-Zugangsdaten oder Datenbankkonfiguration.
- Keine Analytics-, Marketing-, Pixel-, Social-, Video-, Captcha- oder Chat-Anbieter.
- Keine Shop-, Buchungs- oder Online-Vertragsabschluss-Funktion; daher keine generischen AGB ergänzt.
