# Malerbetrieb Mancuso — Website

Premium-Website für einen Malerbetrieb: Next.js (App Router), TypeScript,
Tailwind CSS v4 und `motion` (motion/react), als statischer Export für
IONOS-Webspace gebaut. Designsystem siehe [`design-system/MASTER.md`](design-system/MASTER.md),
Projektregeln siehe [`CLAUDE.md`](CLAUDE.md).

## Development

```powershell
Set-Location 'C:\Users\enric\dev\GitHub\Malerbetrieb Mancuso'
npm install
npm run dev
```

Website: [http://localhost:3002](http://localhost:3002)

Beenden: <kbd>Strg</kbd> + <kbd>C</kbd>

## Quality Checks

```powershell
npm run lint
npm run typecheck
npm run test:e2e
npm run build
```

`npm run check` führt Lint, Typecheck und Build hintereinander aus,
`npm run verify` zusätzlich die E2E-Tests.

## Production Export

```powershell
npm run build
```

Der fertige statische Export liegt danach unter:

```
C:\Users\enric\dev\GitHub\Malerbetrieb Mancuso\out
```

Diesen Export lokal testen:

```powershell
npm run preview
```

→ [http://localhost:3002](http://localhost:3002) (serviert `out/` über einen
minimalen Node-Server, siehe `scripts/serve-static.mjs` — nur für die lokale
Vorschau, nicht Teil des Deployments).

## Projektstruktur

```
src/
├── app/                 Next.js App Router (Seiten, Layout, robots, sitemap)
├── components/
│   ├── layout/           Header, Footer, Mobile-Navigation, Bottom-Bar
│   ├── sections/         Homepage-Abschnitte (Hero, Leistungen, Farbwelten, …)
│   ├── ui/                Wiederverwendbare UI-Bausteine
│   └── motion/            Reveal-/Mask-/Magnetic-Motion-Wrapper
├── config/site.ts        Zentrale Firmenkonfiguration (siehe unten)
├── data/                  Statische Inhalte (Leistungen, Projekte, FAQ, …)
├── hooks/                 Reduced-Motion, Scroll-State, Active-Section, …
├── lib/                   Utilities, Fonts, strukturierte Daten
└── styles/globals.css     Tailwind-Theme-Tokens, Basis-Styles
```

## Unternehmensdaten ersetzen

Alle Kontakt-/Firmendaten stammen ausschließlich aus
[`src/config/site.ts`](src/config/site.ts). Mit `{{PLATZHALTER}}` markierte
Werte müssen vor dem Livegang durch echte Daten ersetzt werden — siehe die
Kommentare in der Datei sowie [`LEGAL_NOTES.md`](LEGAL_NOTES.md).

## Kontaktformular

Das Formular ist vollständig client-seitig validiert (Pflichtfelder,
E-Mail-Format, Honeypot, Lade-/Erfolgs-/Fehlerzustand), besitzt aber noch
**keinen angebundenen Versandweg** — der statische Export läuft ohne
Node-Server. Details und Anbindungsoptionen stehen im Kopfkommentar von
[`src/components/sections/contact-form.tsx`](src/components/sections/contact-form.tsx).

## Deployment

Siehe [`DEPLOY_IONOS.md`](DEPLOY_IONOS.md).

## Bildplatzhalter

Da keine lizenzierten Projektfotos vorliegen, verwendet die Website
generative Bildplatzhalter (`src/components/ui/artistic-placeholder.tsx`)
anstelle von Fotografie — siehe `design-system/MASTER.md` §10.
