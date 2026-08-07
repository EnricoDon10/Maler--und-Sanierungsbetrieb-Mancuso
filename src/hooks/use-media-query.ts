"use client";

import { useEffect, useState } from "react";

export function useMediaQuery(query: string): boolean {
  // Initial immer `false` (SSR-sicherer Default für den statischen Export) — der echte
  // Browserwert wird im Effekt unten einmalig nach der Hydration nachgezogen.
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    // SSR-sicherer Default (false) wird hier bewusst einmalig nach der Hydration mit dem
    // echten Browserwert synchronisiert — kein externer State-Store verfügbar, der das ersetzen könnte.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMatches(mediaQuery.matches);

    const listener = (event: MediaQueryListEvent) => setMatches(event.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, [query]);

  return matches;
}

/** Desktop mit präzisem Zeigegerät — Gate für Magnetic-Buttons u. Ä. */
export function useFinePointer(): boolean {
  return useMediaQuery("(pointer: fine) and (hover: hover)");
}
