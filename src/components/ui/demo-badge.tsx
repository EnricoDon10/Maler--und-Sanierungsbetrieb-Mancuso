import { cn } from "@/lib/utils";

/** Deutlich sichtbare Kennzeichnung für Platzhalter-/Demo-Inhalte (keine echten Referenzen/Bewertungen). */
export function DemoBadge({ className, children = "Demo-Inhalt" }: { className?: string; children?: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-mineral-green/30 bg-mineral-green/10 px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-mineral-green",
        className,
      )}
    >
      {children}
    </span>
  );
}
