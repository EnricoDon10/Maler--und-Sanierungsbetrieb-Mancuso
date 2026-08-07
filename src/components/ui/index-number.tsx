import { cn } from "@/lib/utils";

export function IndexNumber({ value, className }: { value: number | string; className?: string }) {
  const display = typeof value === "number" ? String(value).padStart(2, "0") : value;
  return (
    <span className={cn("font-editorial text-2xl italic text-pigment", className)} aria-hidden>
      {display}
    </span>
  );
}
