import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
  light = false,
}: {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.16em]",
        light ? "text-white/70" : "text-pigment",
        className,
      )}
    >
      <span className={cn("h-[3px] w-[3px] rounded-full", light ? "bg-white/70" : "bg-pigment")} aria-hidden />
      {children}
    </span>
  );
}
