import { cn } from "@/lib/utils";
import Image from "next/image";

type WordmarkProps = {
  className?: string;
  light?: boolean;
  full?: boolean;
};

export function Wordmark({ className, light = false, full = false }: WordmarkProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 flex-col justify-center",
        full
          ? "w-72 gap-1.5 rounded-md border border-white/15 bg-paper p-4"
          : "w-64 gap-0.5 sm:w-72",
        !full && light ? "rounded-md border border-white/15 bg-paper p-2" : null,
        className,
      )}
    >
      <Image
        src="/mancuso-logo-transparent.png"
        alt="Maler- und Sanierungsbetrieb Mancuso GmbH"
        width={1976}
        height={475}
        priority={!full}
        className={cn("block h-auto w-full object-contain", full ? "" : "max-h-11 sm:max-h-12")}
      />
      <span
        className={cn(
          "font-body font-semibold uppercase leading-none tracking-[0.16em] text-[#022046]",
          full ? "text-center text-[0.65rem]" : "translate-x-2 text-center text-[0.48rem]",
        )}
      >
        Maler- und Sanierungsbetrieb
      </span>
    </span>
  );
}
