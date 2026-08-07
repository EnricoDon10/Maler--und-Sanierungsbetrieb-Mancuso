# CLAUDE.md — Projektregeln für Malerbetrieb Mancuso

Diese Datei ist die dauerhafte Referenz für zukünftige Claude-Code-Sessions in
diesem Projekt. Bitte vor größeren Änderungen lesen.

## Projektpfad

```
C:\Users\enric\dev\GitHub\Malerbetrieb Mancuso
```

Immer zuerst dorthin wechseln:

```powershell
Set-Location 'C:\Users\enric\dev\GitHub\Malerbetrieb Mancuso'
```

## Ports & Kommandos

- Lokaler Dev-Server: **Port 3002** (`npm run dev` → `next dev -p 3002`), niemals 3000.
- `npm run preview` serviert den fertigen `out`-Export ebenfalls auf Port 3002.
- Pflichtbefehle vor jedem Abschluss einer Aufgabe:
  ```powershell
  npm run lint
  npm run typecheck
  npm run test:e2e
  npm run build
  ```

## Static Export — zwingend

- `next.config.ts` MUSS `output: "export"` und `images.unoptimized: true` behalten.
- Keine Server Actions, keine API-Routen für Kernfunktionen, kein Node-Runtime-
  Feature, keine Auth, keine Datenbank.
- Nach `npm run build` MUSS `out/` mit `index.html` existieren — das ist die
  einzige Deployment-Grundlage für IONOS (siehe `DEPLOY_IONOS.md`).

## Designsystem

Verbindliche Quelle: [`design-system/MASTER.md`](design-system/MASTER.md).
Farben, Typografie, Spacing, Motion-Regeln und Signature Moments sind dort
festgelegt. Änderungen am visuellen System zuerst dort dokumentieren, dann
implementieren.

Kurzfassung:
- Farben: warmes Weiß/Grafit/Stein als Basis, `--color-pigment` nur als
  gezielter Akzent. Farbwelten-Sektion darf gesättigter sein.
- Typografie: Manrope (`font-body`) für UI/Fließtext, Fraunces (`font-editorial`)
  für Display-/Headline-Typografie — beide über `next/font/google` self-hosted
  (siehe `src/lib/fonts.ts`).
- Motion: `motion` (motion/react) ist die einzige Animationsbibliothek. Kein
  GSAP, kein Three.js, keine zweite Motion-Library ohne zwingenden Grund.
- `prefers-reduced-motion: reduce` muss von jeder neuen Motion-Komponente
  respektiert werden (siehe `src/hooks/use-reduced-motion.ts`).

## Firmenkonfiguration

Einzige Quelle für Unternehmensdaten: [`src/config/site.ts`](src/config/site.ts).
Keine Komponente darf Telefonnummern, Adressen, Bewertungen o. Ä. hart codieren.

**Es dürfen niemals erfundene Unternehmensdaten als real dargestellt werden**
(Telefonnummern, Adressen, Bewertungen, Meistertitel, Zertifizierungen,
Mitarbeiterzahlen, Jahreszahlen, Kunden, Referenzen). Fehlende Informationen
bleiben als gut erkennbare `{{PLATZHALTER}}` stehen, bis der Betreiber echte
Daten liefert. Demo-/Platzhalterinhalte (Bewertungen, Über-uns-Text,
Referenzprojekte) sind im UI sichtbar mit `DemoBadge` gekennzeichnet.

## Bildsprache

Es liegen keine lizenzierten Projektfotos vor; das Herunterladen externer
Stockfotos wurde für dieses Projekt bewusst nicht autorisiert (siehe
`design-system/MASTER.md` §10). Alle Bildflächen nutzen
`src/components/ui/artistic-placeholder.tsx` (generative Farbfläche + Rauschen
+ Label). Sobald echte Fotografie vorliegt, können einzelne Vorkommen 1:1
gegen `<Image>`/`<img>` mit denselben `alt`-Texten ausgetauscht werden.

## Coding Standards

- TypeScript strict, `noUncheckedIndexedAccess` aktiv. Kein `any` ohne Kommentar.
- `src/` Struktur: `app/`, `components/{layout,sections,ui,motion}/`, `config/`,
  `data/`, `hooks/`, `lib/`, `styles/`.
- Utility-Styling mit Tailwind v4 (`@theme`-Tokens in `src/styles/globals.css`).
  Klassenkonflikte über `cn()` (`clsx` + `tailwind-merge`) auflösen, nicht mit
  `!important`.
- Sektionskomponenten (`src/components/sections/*`) sind bewusst pro Aufgabe
  eine Datei — nicht künstlich weiter aufsplitten, aber auch keine 500-Zeilen-
  Monsterkomponenten.

## Kontaktformular

`src/components/sections/contact-form.tsx` ist vollständig validiert und
bedienbar, aber **es existiert aktuell kein Versand-Backend** (statischer
Export ohne Node-Server). `CONTACT_ENDPOINT` ist bewusst leer. Es wird niemals
ein Fake-Erfolg vorgetäuscht — bei leerem Endpoint zeigt das Formular
transparent den Status „Versand noch nicht angebunden" mit Telefon-/E-Mail-
Fallback. Anbindungsoptionen sind im Kopfkommentar der Datei dokumentiert.

## Rechtliches / Tracking

Keine Analyse-/Trackingdienste (Google Analytics, Meta Pixel, Hotjar) und
keine eingebettete Google Maps ohne expliziten Auftrag einbauen. Vor Livegang
zwingend [`LEGAL_NOTES.md`](LEGAL_NOTES.md) durcharbeiten.

## Deployment

Siehe [`DEPLOY_IONOS.md`](DEPLOY_IONOS.md). Das Remote-Zielverzeichnis ist als
`{{REMOTE_MALERBETRIEB_DIRECTORY}}` markiert und muss vor dem ersten
Produktivdeployment einmal geprüft und gesetzt werden — nicht raten.
