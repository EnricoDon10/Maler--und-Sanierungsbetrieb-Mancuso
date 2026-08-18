"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { createConsent, persistConsent, readConsent, type ConsentRecord } from "@/privacy/consent";

type ConsentContextValue = {
  consent: ConsentRecord | null;
  hydrated: boolean;
  externalMediaAllowed: boolean;
  settingsOpen: boolean;
  openSettings: (opener?: HTMLElement | null) => void;
  closeSettings: () => void;
  acceptAll: () => void;
  rejectAll: () => void;
  saveSettings: (externalMedia: boolean) => void;
  grantExternalMedia: () => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<ConsentRecord | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const hydrationTimer = window.setTimeout(() => {
      if (cancelled) return;
      setConsent(readConsent());
      setHydrated(true);
    }, 0);

    function handleStorage(event: StorageEvent) {
      if (event.key === "mancuso-consent") setConsent(readConsent());
    }

    window.addEventListener("storage", handleStorage);
    return () => {
      cancelled = true;
      window.clearTimeout(hydrationTimer);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const save = useCallback((externalMedia: boolean) => {
    const next = createConsent(externalMedia);
    persistConsent(next);
    setConsent(next);
    setSettingsOpen(false);
  }, []);

  const openSettings = useCallback((opener?: HTMLElement | null) => {
    void opener;
    setSettingsOpen(true);
  }, []);

  const closeSettings = useCallback(() => {
    setSettingsOpen(false);
  }, []);

  const value = useMemo<ConsentContextValue>(
    () => ({
      consent,
      hydrated,
      externalMediaAllowed: consent?.externalMedia === true,
      settingsOpen,
      openSettings,
      closeSettings,
      acceptAll: () => save(true),
      rejectAll: () => save(false),
      saveSettings: save,
      grantExternalMedia: () => save(true),
    }),
    [closeSettings, consent, hydrated, openSettings, save, settingsOpen],
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

export function useConsent(): ConsentContextValue {
  const context = useContext(ConsentContext);
  if (!context) throw new Error("useConsent must be used inside ConsentProvider");
  return context;
}
