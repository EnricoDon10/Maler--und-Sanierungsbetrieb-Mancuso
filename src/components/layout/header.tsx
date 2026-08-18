"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { useScrolled } from "@/hooks/use-scrolled";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Wordmark } from "./wordmark";
import { MobileNav } from "./mobile-nav";
import { cn } from "@/lib/utils";

export function Header() {
  const scrolled = useScrolled(40);
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const darkHero = pathname === "/" && !scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-[var(--ease-micro)]",
          darkHero
            ? "border-b border-stone/70 bg-canvas/95 py-3 text-ink backdrop-blur-md"
            : scrolled
              ? "border-b border-stone/70 bg-canvas/90 py-3 backdrop-blur-md"
              : "border-b border-transparent bg-transparent py-6",
        )}
      >
        <Container className="flex items-center justify-between">
          <Link href="/" className="shrink-0" aria-label="Zur Startseite">
            <Wordmark />
          </Link>

          <nav aria-label="Hauptnavigation" className="hidden items-center gap-9 lg:flex">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "text-[0.9375rem] font-medium transition-colors",
                  "text-ink-soft hover:text-pigment",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <Button href="/#kontakt" variant="primary" withArrow className="px-5 py-3 text-sm">
              Projekt anfragen
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Navigation öffnen"
            className={cn(
              "flex size-11 items-center justify-center rounded-full lg:hidden",
              "border-ink/15 text-ink",
            )}
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </Container>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
