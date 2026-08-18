import { Phone, Send } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

/**
 * Dezente mobile Conversion-Leiste. Erscheint nur < lg (siehe Klassen), liegt
 * über `env(safe-area-inset-bottom)` und verdeckt keine Inhalte, da der
 * Footer entsprechend zusätzliches Bottom-Padding erhält.
 */
export function MobileBottomBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 flex gap-px border-t border-stone bg-paper/95 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={siteConfig.phoneHref}
        className="flex flex-1 items-center justify-center gap-2 py-4 text-sm font-semibold text-ink"
      >
        <Phone className="size-4" aria-hidden />
        Anrufen
      </a>
      <Link
        href="/#kontakt"
        className="flex flex-1 items-center justify-center gap-2 bg-pigment py-4 text-sm font-semibold text-paper"
      >
        <Send className="size-4" aria-hidden />
        Projekt anfragen
      </Link>
    </div>
  );
}
