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

Basis: warmes Weiß, Grafit, Stein. Pigment nur als gezielter Akzent.

```css
--color-canvas: #f3f0e8;       /* Seitenhintergrund, warm */
--color-paper: #fbfaf6;        /* Kartenflächen, helles Sekundärfeld */
--color-white: #ffffff;

--color-ink: #151515;          /* Haupttext, Headlines */
--color-ink-soft: #34332f;     /* Fließtext */

--color-stone: #d6d0c3;        /* Linien, Borders */
--color-stone-light: #e9e5dc;  /* Flächen, Trenner */
--color-muted: #5c584f;        /* Sekundärtext, Meta — auf 4.5:1 gg. canvas/paper geprüft (WCAG AA) */

--color-pigment: #9e3f32;        /* CTA, Akzent, aktive Zustände */
--color-pigment-dark: #773027;   /* Hover/Pressed */

--color-mineral-green: #66705f;  /* seltener zweiter Akzent (z. B. Badges) */
```

Regel: **Maximal ein starker Akzentton pro Sichtfenster.** Pigment wird nicht
großflächig als Hintergrund verwendet (Ausnahme: Farbwelten-Sektion, dort per
Definition gewollt).

### Farbwelten-Palette (nur im Signature-Bereich „Farbwelten“)

```css
--sw-kalk: #f2ede0;
--sw-kalk-ink: #2c2a24;
--sw-salbei: #7c8a6f;
--sw-salbei-ink: #23281f;
--sw-terracotta: #b6603f;
--sw-terracotta-ink: #2a1712;
--sw-ultramarin: #2c4270;
--sw-ultramarin-ink: #f2f0e8;
--sw-ocker: #c69a3d;
--sw-ocker-ink: #2a2210;
```

## 4. Typografie

- **UI / Navigation / Fließtext:** Manrope (Grotesk, self-hosted via `next/font`).
- **Editorial Display:** Fraunces (hochwertige Serif mit optischer Größenachse,
  self-hosted via `next/font`), für große Aussagen und Hero-Headlines.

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
klar als Platzhalter erkennbar, bis echte Projektfotografie vorliegt.

## 11. CTA-System

- Primär: gefüllt, `--color-pigment`, Pfeil-Icon mit Hover-Bewegung nach rechts.
- Sekundär: outline/text, Unterstreichung on hover.
- Maximal ein primärer CTA pro Sichtfenster.

## 12. Conversion-Punkte

Header-CTA, Hero-CTA, Leistungen → Anfrage, Projekte → Anfrage, Farbwelten →
Beratung, Ablauf → Anfrage, Schluss-CTA-Formular, mobile Bottom-Bar.

## 13. Mobile Nutzerführung

- Eigenständiges Layout, kein verkleinertes Desktop-Layout.
- Fullscreen-Navigation mit großer Typografie.
- Dezente Bottom-Bar mit „Anrufen“ / „Projekt anfragen“, `safe-area-inset-bottom`
  berücksichtigt, verdeckt keine Inhalte (Padding-Reserve im Footer).

## 14. Signature Moments

1. Hero Paint-Mask Reveal (Ladesequenz, Bildfreilegung wie Farbauftrag).
2. Große editoriale Statement-Section (Trust/Intro).
3. Interaktive Farbwelten (Pigmentwahl verändert Fläche, Typografie, Bild).
4. Vorher/Nachher-Vergleich (Pointer, Touch, Tastatur).
5. Sticky Ablauf-Storytelling (Desktop).
6. Projektbilder mit alternierenden, versetzten Layoutwechseln.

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
