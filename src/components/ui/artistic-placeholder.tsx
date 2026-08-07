import { cn } from "@/lib/utils";

/**
 * Generative Bildplatzhalter-Fläche.
 *
 * Da für dieses Projekt keine externen Bild-Downloads autorisiert wurden
 * (siehe design-system/MASTER.md §10), ersetzt diese Komponente Fotografie
 * durchgängig durch eine editorial gestaltete Material-/Farbfläche: Farbverlauf
 * aus der Projektpalette, feine SVG-Rauschtextur, Passmarken (an Architektur-
 * zeichnungen angelehnt) und eine kleine, klar erkennbare Beschriftung.
 *
 * Sobald echte Projektfotografie vorliegt, kann diese Komponente 1:1 durch
 * <img>/<Image> ersetzt werden — alle Aufrufstellen übergeben bereits
 * sinnvolle `alt`-Texte über das `label`-Prop.
 */

const tones = {
  ink: { from: "#2b2a26", to: "#151515", fg: "#f3f0e8" },
  stone: { from: "#e9e5dc", to: "#d6d0c3", fg: "#34332f" },
  paper: { from: "#fbfaf6", to: "#e9e5dc", fg: "#34332f" },
  terracotta: { from: "#c17255", to: "#8f4530", fg: "#fbfaf6" },
  salbei: { from: "#8d9a7e", to: "#5c6650", fg: "#f3f0e8" },
  ultramarin: { from: "#3c5488", to: "#22314f", fg: "#f3f0e8" },
  ocker: { from: "#d3ab55", to: "#a67b28", fg: "#2a2210" },
  kalk: { from: "#f7f3e8", to: "#e6dfcd", fg: "#2c2a24" },
  bordeaux: { from: "#93372c", to: "#5c211a", fg: "#f3f0e8" },
} as const;

export type PlaceholderTone = keyof typeof tones;

type ArtisticPlaceholderProps = {
  tone: PlaceholderTone;
  label: string;
  caption?: string;
  className?: string;
  seed?: number;
  cornerMarks?: boolean;
  grain?: boolean;
};

export function ArtisticPlaceholder({
  tone,
  label,
  caption = "Symbolbild",
  className,
  seed = 1,
  cornerMarks = true,
  grain = true,
}: ArtisticPlaceholderProps) {
  const palette = tones[tone];
  const filterId = `grain-${tone}-${seed}`;
  const gradientId = `grad-${tone}-${seed}`;
  const angle = 118 + ((seed * 17) % 40);

  return (
    <div
      className={cn("relative isolate overflow-hidden", className)}
      role="img"
      aria-label={`${label} (${caption})`}
    >
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id={gradientId} gradientTransform={`rotate(${angle} 0.5 0.5)`}>
            <stop offset="0%" stopColor={palette.from} />
            <stop offset="100%" stopColor={palette.to} />
          </linearGradient>
          {grain ? (
            <filter id={filterId}>
              <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={seed} stitchTiles="stitch" />
              <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.045 0" />
            </filter>
          ) : null}
        </defs>
        <rect width="100%" height="100%" fill={`url(#${gradientId})`} />
        {grain ? <rect width="100%" height="100%" filter={`url(#${filterId})`} /> : null}
      </svg>

      {cornerMarks ? (
        <>
          <CornerMark className="left-4 top-4" color={palette.fg} />
          <CornerMark className="bottom-4 left-4 rotate-90" color={palette.fg} />
          <CornerMark className="right-4 top-4 rotate-180" color={palette.fg} />
          <CornerMark className="bottom-4 right-4 -rotate-90" color={palette.fg} />
        </>
      ) : null}

      <div
        className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-[0.6875rem] uppercase tracking-[0.14em]"
        style={{ color: palette.fg, opacity: 0.85 }}
      >
        <span className="line-clamp-1">{label}</span>
        <span className="shrink-0 opacity-70">{caption}</span>
      </div>
    </div>
  );
}

function CornerMark({ className, color }: { className?: string; color: string }) {
  return (
    <svg
      className={cn("absolute h-3 w-3 opacity-60", className)}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden
    >
      <path d="M0 0H12" stroke={color} strokeWidth="1" />
      <path d="M0 0V12" stroke={color} strokeWidth="1" />
    </svg>
  );
}
