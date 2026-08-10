# Malerbetrieb Mancuso — Design System MASTER

Diese Datei ist die verbindliche Designquelle für das Projekt. Sie wurde manuell
als Art-Direction-Dokument erstellt (siehe Hinweis zum UI/UX-Skill am Ende dieser
Datei) und hat Vorrang vor Ad-hoc-Entscheidungen einzelner Komponenten.

## 1. Markenwirkung

Mancuso soll wahrgenommen werden wie ein spezialisiertes Atelier für Oberflächen
und Räume — nicht wie ein austauschbarer Malerbetrieb. Referenzniveau: Premium-
Architekturbüros, Interior-Design-Marken, hochwertige Baubetriebe. Präzision,
Ruhe und Materialverständnis stehen vor Verkaufsdruck.

**Zielgruppe:** Eigentümer:innen hochwertiger Bestands- und Altbauimmobilien,
Bauherr:innen im gehobenen Neubau- und Sanierungssegment, Architekturbüros und
gewerbliche Auftraggeber mit Anspruch an Gestaltung und Ausführungsqualität.

## 2. Visuelle Hierarchie

1. Große editoriale Typografie trägt die Aussage — nicht Icons oder Buttons.
2. Bildkompositionen sind asymmetrisch und großformatig, nie als gleichförmige
   Kachel-Raster.
3. Farbe wird gezielt eingesetzt (Pigment-Akzent, Farbwelten-Bereich), der
   Rest der Seite bleibt neutral und ruhig.
4. Jede Sektion hat genau einen klaren Fokuspunkt.

## 3. Farbsystem (Design Tokens)

Basis: kühles Stein-/Kalkweiß, Grafit, Stein. Waldgrün als alleiniger starker
Akzent, Messing als seltener, gedeckter Zweitakzent.

**Revisionshinweis (Kundenfeedback):** Die ursprüngliche Fassung dieses
Systems nutzte warmes Creme (`#f3f0e8`/`#fbfaf6`) kombiniert mit einem
Terracotta-Rot (`#9e3f32`) als Leitakzent. Der Betreiber empfand diese
Kombination als generischen „KI-/Claude-Look" (das Rot liegt nah am
Anthropic-Markenorange, das warme Creme ist die inzwischen sehr verbreitete
„Editorial-AI"-Hintergrundfarbe). Die Palette wurde daraufhin bewusst
verschoben: kühlere, gedecktere Neutrale + ein selbstbewusstes, unverwechselbares
Waldgrün statt Rot/Orange. Kontraste erneut gegen 4.5:1 (Light Mode, gemäß
UI/UX-Pro-Max-Skill-Grundsatz) geprüft.

```css
--color-canvas: #ecece6;         /* Seitenhintergrund, kühles Steinweiß */
--color-paper: #f8f8f4;          /* Kartenflächen, helles Sekundärfeld */
--color-white: #ffffff;

--color-ink: #15171a;            /* Haupttext, Headlines */
--color-ink-soft: #33352f;       /* Fließtext */

--color-stone: #d1d4cb;          /* Linien, Borders */
--color-stone-light: #e3e5de;    /* Flächen, Trenner */
--color-muted: #5b5c53;          /* Sekundärtext, Meta — ≥4.5:1 gg. canvas/paper (WCAG AA) */

--color-pigment: #1f4d3a;        /* CTA, Akzent, aktive Zustände — gedecktes Waldgrün */
--color-pigment-dark: #163828;   /* Hover/Pressed */

--color-brass: #a9803f;          /* dekorativer Zweitakzent (Illustration, Flächen) */
--color-brass-dark: #7a5c28;     /* Text-/Rahmenvariante von brass — ≥4.5:1 */
```

Regel: **Maximal ein starker Akzentton pro Sichtfenster.** Grün wird nicht
großflächig als Hintergrund verwendet (Ausnahme: Farbwelten-Sektion, dort per
Definition gewollt — dort gelten die Wohnzimmer-/Pigmentfarben aus
`src/data/color-worlds.ts`, nicht die Markenfarben oben).

## 4. Typografie

- **Gesamte Website:** Manrope (Grotesk, self-hosted via `next/font`) für
  Navigation, Fließtext, Headlines und rechtliche Inhalte. Eine zweite
  Display-Schrift wird bewusst nicht verwendet.

### Skala (fluid, `clamp()`)

| Rolle          | clamp()                              | Verwendung                     |
| -------------- | ------------------------------------- | ------------------------------- |
| display-xl     | `clamp(2.75rem, 3rem + 6vw, 9.5rem)`  | Hero-Headline                   |
| display-lg     | `clamp(2.25rem, 2rem + 4vw, 5.5rem)`  | Section-Statements               |
| display-md     | `clamp(1.75rem, 1.5rem + 2vw, 3rem)`  | Sektions-Headlines               |
| heading        | `clamp(1.25rem, 1.1rem + 0.6vw, 1.75rem)` | Karten-/Block-Headlines     |
| body-lg        | `1.125rem–1.25rem`                    | Intro-Absätze                    |
| body           | `1rem`                                | Standardtext                     |
| meta           | `0.8125rem`                            | Eyebrows, Labels, Captions        |

Regeln: enges `tracking` bei Display-Größen (`-0.02em` bis `-0.04em`), bewusste
manuelle Zeilenumbrüche in Headlines, maximale Textbreite `65ch` für Fließtext.

## 5. Spacing-System

Basis-Einheit 4px, Sektions-Rhythmus großzügig:

```
--space-section-y: clamp(5rem, 4rem + 6vw, 10rem);
--space-block-y: clamp(2.5rem, 2rem + 2vw, 4.5rem);
```

Container: max-width `1440px`, Innenabstand `clamp(1.25rem, 4vw, 4rem)`.

## 6. Grid-System

12-Spalten-Grid auf Desktop, bewusst asymmetrisch genutzt (z. B. 7/5, 8/4,
4/8-Splits statt gleicher Kartenbreiten). Mobile: 4-Spalten, überwiegend
einspaltiger Lesefluss.

## 7. Radius-System

Sehr zurückhaltend, keine „App-Optik“:

```
--radius-sm: 2px;
--radius-md: 4px;
--radius-lg: 8px;
```

Bilder und Flächen bevorzugt rechteckig oder mit `--radius-sm`.

## 8. Schatten

Minimal, nie „glossy“:

```
--shadow-sm: 0 1px 2px rgba(21,21,21,0.06);
--shadow-md: 0 8px 24px -12px rgba(21,21,21,0.18);
```

## 9. Motion-System

- Micro Interactions: 150–280ms, `cubic-bezier(0.4,0,0.2,1)`.
- Section Reveals: 500–850ms, `cubic-bezier(0.16,1,0.3,1)` (ausgeprägtes Ease-Out).
- Bewegte Properties: `opacity`, `transform`, `clip-path`, `mask` — kein
  Layout-Thrashing.
- `prefers-reduced-motion: reduce` wird global respektiert (siehe
  `src/hooks/use-reduced-motion.ts`): Inhalte sind dann sofort sichtbar, keine
  Masken-/Transform-Animation, keine Magnetic-Buttons.

## 10. Bildsprache

Da für dieses Projekt keine lizenzierten Fotos vorliegen und keine externen
Downloads autorisiert wurden, verwendet die Website generative, editoriale
Bildplatzhalter (`ArtisticPlaceholder`, siehe `src/components/ui`): großzügige
Farbflächen aus der Projektpalette, feine Rauschtextur (SVG-Noise), dünne
Deckkraft-Linien und ein kleines, zurückhaltendes Label. Diese Flächen sind
bewusst wie Materialproben/Farbfächer gestaltet — passend zum Handwerk — und
klar als Platzhalter erkennbar, bis echte Projektfotografie vorliegt. Nach dem
Kundenfeedback wurden reine Bildergalerie-Abschnitte (Referenzprojekte,
Handwerk/Detail, Einzugsgebiet) entfernt statt sie mit weiteren Platzhaltern zu
füllen — verbleibende Platzhalter (`ArtisticPlaceholder`) tragen jeweils
eigenständigen funktionalen/erzählerischen Zweck (Hero, Leistungen, Über uns,
Vorher/Nachher). Die Farbwelten-Sektion nutzt statt eines Platzhalterbilds eine
eigens gezeichnete SVG-Illustration (`RoomPreview`).

## 11. CTA-System

- Primär: gefüllt, `--color-pigment`, Pfeil-Icon mit Hover-Bewegung nach rechts.
- Sekundär: outline/text, Unterstreichung on hover.
- Maximal ein primärer CTA pro Sichtfenster.

## 12. Conversion-Punkte

Header-CTA, Hero-CTA, Leistungen → Anfrage, Ablauf → Anfrage, Schluss-
CTA-Formular (öffnet WhatsApp mit vorausgefüllter Nachricht — siehe
`src/components/sections/contact-form.tsx`), mobile Bottom-Bar.

## 13. Mobile Nutzerführung

- Eigenständiges Layout, kein verkleinertes Desktop-Layout.
- Fullscreen-Navigation mit großer Typografie.
- Dezente Bottom-Bar mit „Anrufen“ / „Projekt anfragen“, `safe-area-inset-bottom`
  berücksichtigt, verdeckt keine Inhalte (Padding-Reserve im Footer).

## 14. Signature Moments

1. Hero Future Grid: eine ruhige futuristische Licht-, Raster- und Glowfläche
   als Hintergrund hinter der Conversion-Botschaft — ohne gegenständliches Motiv.
2. Große editoriale Statement-Section (Trust/Intro).
3. Interaktive Farbwelten mit illustriertem Beispielwohnzimmer
   (`RoomPreview`): Nur die Wandfläche animiert live und weich beim Klick auf
   ein Pigment — Sofa, Möbel, Licht und Proportionen bleiben unverändert, damit
   die Farbwirkung eindeutig vergleichbar bleibt.
4. Vorher/Nachher-Vergleich als alleiniger Referenzpunkt der Seite (Pointer,
   Touch, Tastatur) — bewusst ohne zusätzliche Projektbild-Galerie, um den
   Abschnitt nicht mit Platzhalterbildern zu verwässern.
5. Sticky Ablauf-Storytelling (Desktop).

## 15. Nicht verwenden

Handwerker-Blau als Leitfarbe, große Telefonnummer neben Logo, Stockfoto-Kacheln,
identische Kartenraster, Bootstrap-/Template-Optik, Glassmorphism, KI-Purple-
Gradients, Neon, Partikel, Dauerpulsieren, aggressive Parallax, Scroll-Hijacking,
Custom-Cursor-Spielereien.

---

## Hinweis zur Skill-Installation (UI/UX Pro Max)

Der im Masterprompt referenzierte Befehl `npx ui-ux-pro-max-cli@latest init --ai
claude` installiert und führt ein nicht verifiziertes, drittanbieter-npm-Paket
mit Ausführungsrechten auf diesem Rechner aus. Das fällt unter „Ausführen von
Dateien aus nicht vertrauenswürdigen Quellen" und wurde daher **nicht**
automatisch ausgeführt. Stattdessen wurde dieses Designsystem manuell nach
etablierten Prinzipien für Premium-Handwerks-/Architekturmarken erarbeitet
(Referenzrecherche zu: premium painting contractor, German craftsmanship,
architectural interiors, premium home services, interior renovation, facade
restoration, editorial architecture, conversion-optimized home services).

**Falls gewünscht:** Der Betreiber kann den Skill nach eigener Prüfung manuell
installieren; anschließend kann diese Datei mit den Skill-Ergebnissen
abgeglichen und verfeinert werden. Die hier festgelegten Regeln haben in jedem
Fall Vorrang vor automatischen Skill-Empfehlungen.
