"use client";

import { useEffect, useState } from "react";

/**
 * Liest `prefers-reduced-motion` aus und hält den Wert reaktiv.
 * Motion-Komponenten müssen dies respektieren (siehe design-system/MASTER.md §9).
 */
export function useReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    // SSR-sicherer Default (false) wird hier bewusst einmalig nach der Hydration mit dem
    // echten Browserwert synchronisiert.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPrefersReduced(mediaQuery.matches);

    const listener = (event: MediaQueryListEvent) => setPrefersReduced(event.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  return prefersReduced;
}
