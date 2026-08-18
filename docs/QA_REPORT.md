# QA-Report — Launch Readiness

Stand: 18.08.2026 · lokaler Static Export · technische Prüfung, keine Rechtsberatung

## Durchgeführte Prüfungen

| Prüfung | Ergebnis | Hinweis |
|---|---:|---|
| `npm run lint` | ✅ | ESLint ohne Fehler |
| `npm run typecheck` | ✅ | TypeScript strict ohne Fehler |
| `npm run build` | ✅ | Next.js Static Export, alle Routen prerendered |
| `npm run test:e2e` | ✅ | 58 Tests, Chromium und Mobile Safari, 58 bestanden |
| `export/out` Browser-Smoke | ✅ | 49 Dateien; Startbanner, Map-Freigabe, Widerruf, Legal-Routen, Logo-/Footer-Navigation, permanenter Cookie-Icon-Button und animierte Zahlenkarte ohne Beispielwert-Banner geprüft |
| Consent-Erstbesuch | ✅ | Banner sichtbar; Karte bleibt lokal blockiert |
| Consent „Alle akzeptieren“ | ✅ | Google-Maps-iframe wird erst danach erzeugt |
| Consent-Einstellungen/Footer-Widerruf | ✅ | Auswahl kann geändert und Map wieder entfernt werden |
| Formular ohne Server | ✅ | `mailto:`-Vorbereitung; kein fingierter Server-Erfolg |
| Mobile/Desktop Overflow | ✅ | bestehende Chromium-/Mobile-Safari-Abdeckung |
| Legal-Routen | ✅ | `/impressum/` und `/datenschutz/` laden statisch |

## Runtime-Inventur nach Umsetzung

- Externe Medien: nur Google Maps, erst nach expliziter Freigabe.
- Consent: versionierter Eintrag `mancuso-consent` in `localStorage`;
  Footer-Schaltfläche `Cookie-Einstellungen` bleibt dauerhaft verfügbar.
- Tracking/Marketing/Analytics/Chat/Captcha/Video: nicht gefunden.
- Fonts und Kernassets: lokal im Export.
- Formular: kein Backend und keine Datenbank; `Info@malerbetrieb-mancuso.de`
  wird als `mailto:`-Ziel vorbereitet, der Nutzer sendet selbst ab.
- Security: `public/.htaccess` mit MIME-, Referrer-, Permissions- und CSP-
  Headerstrategie ergänzt; auf dem echten IONOS-Webspace nach dem Upload prüfen.

## Offene Launch-Blocker

1. Produktionsdomain fehlt.
2. Vertretungsberechtigte Person sowie Kammer-/Register-/USt-Daten fehlen.
3. IONOS-Produkt/AVV, Remote-Zielverzeichnis und konkrete Vertragsdetails
   müssen Betreiber-seitig bestätigt werden.
4. Foto-/Review-Rechte sowie echte Über-uns-/Referenzinhalte fehlen.

Diese Punkte sind bewusst nicht erfunden und in
[`MISSING_INFORMATION.md`](MISSING_INFORMATION.md) einzeln beschrieben.
