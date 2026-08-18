"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import { Cookie } from "lucide-react";
import { useConsent } from "./consent-provider";

const focusableSelector =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ConsentManager() {
  const {
    consent,
    hydrated,
    settingsOpen,
    openSettings,
    closeSettings,
    acceptAll,
    rejectAll,
    saveSettings,
  } = useConsent();
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstActionRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [externalMedia, setExternalMedia] = useState(false);

  const firstVisit = hydrated && consent === null;
  const visible = firstVisit || settingsOpen;

  useEffect(() => {
    if (!visible) {
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
      return;
    }

    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const draftTimer = window.setTimeout(() => {
      setExternalMedia(consent?.externalMedia === true);
    }, 0);
    firstActionRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (settingsOpen && consent) closeSettings();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(focusableSelector));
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

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(draftTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeSettings, consent, firstVisit, settingsOpen, visible]);

  const floatingSettingsButton = (
    <button
      type="button"
      onClick={(event) => openSettings(event.currentTarget)}
      aria-label="Cookie-Einstellungen öffnen"
      title="Cookie-Einstellungen"
      data-testid="floating-consent-settings"
      className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] left-4 z-[80] inline-flex size-11 items-center justify-center border border-stone bg-paper/95 p-0 text-ink shadow-lg backdrop-blur-md transition-colors hover:border-pigment hover:text-pigment focus-visible:outline-2 focus-visible:outline-pigment lg:bottom-5"
    >
      <Cookie className="size-5" aria-hidden />
    </button>
  );

  if (!visible) return floatingSettingsButton;

  function openSettingsFromBanner() {
    openSettings(null);
  }

  return (
    <>
      {floatingSettingsButton}
      <div className="fixed inset-0 z-[90] flex items-end bg-ink/55 p-3 backdrop-blur-[2px] sm:p-6" data-testid="consent-layer">
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="consent-title"
          aria-describedby="consent-description"
          className="w-full border border-stone bg-paper text-ink shadow-2xl sm:ml-auto sm:max-w-2xl"
        >
        {settingsOpen ? (
          <div className="p-5 sm:p-7">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-pigment">Datenschutz</p>
                <h2 id="consent-title" className="mt-2 font-body text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                  Datenschutzeinstellungen
                </h2>
              </div>
              {consent ? (
                <button
                  type="button"
                  onClick={closeSettings}
                  aria-label="Datenschutzeinstellungen schließen"
                  className="flex size-10 shrink-0 items-center justify-center border border-stone text-xl leading-none text-ink-soft hover:border-pigment hover:text-pigment"
                >
                  ×
                </button>
              ) : null}
            </div>

            <p id="consent-description" className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">
              Notwendige Technologien sichern den Betrieb. Externe Medien werden erst nach deiner Auswahl geladen.
              Deine Entscheidung kannst du jederzeit über den Footer ändern.
            </p>

            <div className="mt-6 divide-y divide-stone border-y border-stone">
              <ConsentRow title="Notwendig" description="Betrieb der Website und Speicherung deiner Consent-Auswahl." active />
              <ConsentRow
                title="Externe Medien"
                description="Google Maps im Kontaktbereich; Anbieter: Google Ireland Limited. Wird erst nach Freigabe geladen."
                checked={externalMedia}
                onChange={setExternalMedia}
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <ConsentButton ref={firstActionRef} onClick={() => saveSettings(false)} variant="secondary">
                Nur notwendige
              </ConsentButton>
              <ConsentButton onClick={() => saveSettings(externalMedia)} variant="primary">
                Auswahl speichern
              </ConsentButton>
              <ConsentButton onClick={acceptAll} variant="ghost">
                Alle akzeptieren
              </ConsentButton>
            </div>
          </div>
        ) : (
          <div className="p-5 sm:p-7">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-pigment">Privatsphäre</p>
            <h2 id="consent-title" className="mt-2 font-body text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
              Deine Privatsphäre
            </h2>
            <p id="consent-description" className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">
              Wir verwenden notwendige Technologien für den Betrieb dieser Website. Die optionale Karte von Google
              Maps wird nur mit deiner Einwilligung aktiviert. Du kannst deine Auswahl jederzeit ändern.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
              <a href="/datenschutz/" className="underline underline-offset-4 hover:text-pigment">Datenschutz</a>
              <a href="/impressum/" className="underline underline-offset-4 hover:text-pigment">Impressum</a>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <ConsentButton ref={firstActionRef} onClick={acceptAll} variant="primary">
                Alle akzeptieren
              </ConsentButton>
              <ConsentButton onClick={rejectAll} variant="secondary">
                Nur notwendige
              </ConsentButton>
              <ConsentButton onClick={openSettingsFromBanner} variant="ghost">
                Einstellungen
              </ConsentButton>
            </div>
          </div>
        )}
        </div>
      </div>
    </>
  );
}

type ConsentRowProps = {
  title: string;
  description: string;
  active?: boolean;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
};

function ConsentRow({ title, description, active = false, checked = false, onChange }: ConsentRowProps) {
  return (
    <div className="flex items-start justify-between gap-5 py-4">
      <div>
        <p className="font-semibold text-ink">{title}</p>
        <p className="mt-1 max-w-lg text-xs leading-relaxed text-muted">{description}</p>
      </div>
      {active ? (
        <span className="shrink-0 pt-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-pigment">Immer aktiv</span>
      ) : (
        <label className="relative mt-0.5 inline-flex shrink-0 cursor-pointer items-center">
          <span className="sr-only">{title} aktivieren</span>
          <input
            type="checkbox"
            aria-label={`${title} aktivieren`}
            checked={checked}
            onChange={(event) => onChange?.(event.target.checked)}
            className="peer absolute inset-0 z-10 cursor-pointer opacity-0"
          />
          <span className="relative block h-6 w-11 border border-stone bg-canvas transition-colors after:absolute after:left-0.5 after:top-0.5 after:block after:size-4 after:bg-ink-soft after:transition-transform peer-checked:border-pigment peer-checked:bg-pigment peer-checked:after:translate-x-5 peer-checked:after:bg-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-pigment" />
        </label>
      )}
    </div>
  );
}

const ConsentButton = forwardRef<HTMLButtonElement, { onClick: () => void; variant: "primary" | "secondary" | "ghost"; children: React.ReactNode }>(
  function ConsentButton({ onClick, variant, children }, ref) {
    const variantClass = {
      primary: "border-pigment bg-pigment text-paper hover:bg-pigment-dark",
      secondary: "border-pigment bg-transparent text-pigment hover:bg-pigment/10",
      ghost: "border-stone bg-transparent text-ink-soft hover:border-pigment hover:text-pigment",
    }[variant];

    return (
      <button
        ref={ref}
        type="button"
        onClick={onClick}
        className={`border px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-pigment ${variantClass}`}
      >
        {children}
      </button>
    );
  },
);
