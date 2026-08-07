import { cn } from "@/lib/utils";

export function Wordmark({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "flex size-8 shrink-0 items-center justify-center border font-editorial text-base italic",
          light ? "border-white/40 text-white" : "border-ink/30 text-ink",
        )}
        aria-hidden
      >
        M
      </span>
      <span className="flex flex-col leading-[1.05]">
        <span className={cn("font-editorial text-[1.05rem] tracking-[-0.01em]", light ? "text-white" : "text-ink")}>
          Mancuso
        </span>
        <span
          className={cn(
            "text-[0.625rem] font-semibold uppercase tracking-[0.16em]",
            light ? "text-white/60" : "text-muted",
          )}
        >
          Malerbetrieb
        </span>
      </span>
    </span>
  );
}
