"use client";

import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { siteConfig } from "@/config/site";
import { useLockBodyScroll } from "@/hooks/use-lock-body-scroll";
import { Button } from "@/components/ui/button";
import { Wordmark } from "./wordmark";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileNav({ open, onClose }: MobileNavProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Hauptnavigation"
          className="fixed inset-0 z-50 flex flex-col bg-ink text-paper"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center justify-between px-5 py-5 sm:px-8">
            <Link href="/" onClick={onClose} aria-label="Zur Startseite">
              <Wordmark light />
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Navigation schließen"
              className="flex size-11 items-center justify-center rounded-full border border-white/20"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center gap-2 px-5 sm:px-8">
            {siteConfig.nav.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="font-body text-[clamp(2rem,7vw,3.5rem)] leading-[1.15] text-paper/90 transition-colors hover:text-pigment"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + index * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                {item.label}
              </motion.a>
            ))}
          </nav>

          <div className="flex flex-col gap-4 border-t border-white/10 px-5 py-8 sm:px-8">
            <Button href={siteConfig.phoneHref} variant="outline-light">
              {siteConfig.phone}
            </Button>
            <Button href="/#kontakt" onClick={onClose} withArrow>
              Projekt anfragen
            </Button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
