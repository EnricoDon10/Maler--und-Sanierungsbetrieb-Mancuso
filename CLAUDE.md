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
- Farben: kühles Stein-/Kalkweiß/Grafit als Basis, `--color-pigment`
  (gedecktes Waldgrün) nur als gezielter Akzent, `--color-brass` selten als
  Zweitakzent. **Bewusst kein warmes Creme + Terracotta-Rot mehr** — das
  wurde vom Betreiber als generischer „KI-Look" empfunden (siehe
  `design-system/MASTER.md` §3, Revisionshinweis). Bei zukünftigen
  Palettenänderungen diesen Kontext nicht ignorieren.
- Typografie: Manrope (`font-body`) für UI/Fließtext, Fraunces (`font-editorial`)
  für Display-/Headline-Typografie — beide über `next/font/google` self-hosted
  (siehe `src/lib/fonts.ts`).
- Motion: `motion` (motion/react) ist die einzige Animationsbibliothek. Kein
  GSAP, kein Three.js, keine zweite Motion-Library ohne zwingenden Grund.
- `prefers-reduced-motion: reduce` muss von jeder neuen Motion-Komponente
  respektiert werden (siehe `src/hooks/use-reduced-motion.ts`).

## Seitenstruktur (Stand nach Kundenfeedback)

Auf ausdrücklichen Wunsch des Betreibers wurden mehrere ursprünglich geplante
Abschnitte wieder entfernt, um die Seite nicht mit Platzhalterbildern zu
überladen — **nicht ohne Rücksprache wieder hinzufügen**:
- „Ausgewählte Projekte" (Bildergalerie) — entfernt, der Vorher/Nachher-
  Vergleich ist jetzt der alleinige Referenzpunkt (`id="projekte"` liegt auf
  `before-after.tsx`).
- „Handwerk/Detail" — komplett entfernt.
- „Einzugsgebiet" — komplett entfernt (Region wird stattdessen kurz in Hero/
  Footer über `siteConfig.serviceArea` erwähnt).

Die Farbwelten-Sektion nutzt statt eines Bildplatzhalters ein selbst
gezeichnetes, live einfärbendes Beispielwohnzimmer
(`src/components/sections/room-preview.tsx`).

## Firmenkonfiguration

Einzige Quelle für Unternehmensdaten: [`src/config/site.ts`](src/config/site.ts).
Keine Komponente darf Telefonnummern, Adressen, Bewertungen o. Ä. hart codieren.

**Es dürfen niemals erfundene Unternehmensdaten als real dargestellt werden**
(Telefonnummern, Adressen, Bewertungen, Meistertitel, Zertifizierungen,
Mitarbeiterzahlen, Jahreszahlen, Kunden, Referenzen). Fehlende Informationen
bleiben als gut erkennbare `{{PLATZHALTER}}` stehen, bis der Betreiber echte
Daten liefert. Demo-/Platzhalterinhalte (Bewertungen, Über-uns-Text) sind im
UI sichtbar mit `DemoBadge` gekennzeichnet.

Firmenname, Adresse und Telefonnummer sind seit dem Kunden-Feedback vom
07.08.2026 reale, vom Betreiber im Chat bestätigte Daten (Gelsenkirchen).
Weiterhin offen: `siteUrl` sowie alle Felder unter `legal.*`
(Handwerkskammer, USt-ID, Handelsregister, verantwortliche Person) — siehe
`docs/MISSING_INFORMATION.md` und `LEGAL_NOTES.md`.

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
bedienbar. Der statische Export verwendet die verifizierte geschäftliche
E-Mail-Adresse in `siteConfig` als `mailto:`-Transport. Das Formular öffnet
eine vorbereitete Nachricht im E-Mail-Programm; erst der Nutzer sendet sie
dort selbst ab. Es gibt keinen fingierten Server-Erfolg.

## Rechtliches / Tracking

Keine Analyse-/Trackingdienste (Google Analytics, Meta Pixel, Hotjar). Google
Maps wird im Kontaktbereich erst nach Consent geladen; die Freigabe kann über
`Cookie-Einstellungen` im Footer widerrufen werden. Vor Livegang zwingend
[`docs/FINAL_LAUNCH_REPORT.md`](docs/FINAL_LAUNCH_REPORT.md) und
[`LEGAL_NOTES.md`](LEGAL_NOTES.md) durcharbeiten.

## Deployment

Siehe [`DEPLOY_IONOS.md`](DEPLOY_IONOS.md). Das Remote-Zielverzeichnis ist als
`{{REMOTE_MALERBETRIEB_DIRECTORY}}` markiert und muss vor dem ersten
Produktivdeployment einmal geprüft und gesetzt werden — nicht raten.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
