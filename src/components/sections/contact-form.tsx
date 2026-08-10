"use client";

import { CheckCircle2, Loader2, MessageCircle, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { services } from "@/data/services";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Transport: WhatsApp-Deep-Link (auf ausdrücklichen Wunsch des Betreibers).
 *
 * Der statische IONOS-Export läuft ohne Node-Server, daher gibt es keinen
 * klassischen Formular-Versand per E-Mail/Backend. Stattdessen öffnet ein
 * gültig ausgefülltes Formular WhatsApp mit einer vorausgefüllten Nachricht
 * an die unten hinterlegte Nummer — die Nachricht wird erst übertragen, wenn
 * der/die Nutzer:in sie in WhatsApp selbst absendet (siehe Datenschutz­-
 * erklärung, Abschnitt „Kontaktformular & WhatsApp").
 *
 * WICHTIG: `WHATSAPP_NUMBER` ist aktuell eine vom Betreiber ausdrücklich als
 * TESTNUMMER genannte Nummer (015168488353 → 4915168488353). Vor dem
 * Livegang muss sie durch die echte Geschäfts-WhatsApp-Nummer ersetzt (oder
 * durch eine WhatsApp-Business-API-Anbindung ersetzt) werden. Bewusst nur
 * hier lokal hinterlegt, nicht in `siteConfig.whatsappNumber` — dadurch
 * bleibt der Rest der Website (Header, Footer, Bottom-Bar) frei von
 * WhatsApp-Kontaktwegen, wie vom Betreiber gewünscht.
 */
const WHATSAPP_NUMBER = "4915168488353";

type FormState = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  privacy: boolean;
  company: string; // Honeypot — für Menschen unsichtbar
};

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  service: services[0]?.title ?? "",
  message: "",
  privacy: false,
  company: "",
};

type Errors = Partial<Record<keyof FormState, string>>;
type Status = "idle" | "submitting" | "sent";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildWhatsAppUrl(values: FormState): string {
  const lines = [
    `Neue Anfrage über die Website (${siteConfig.companyName}):`,
    "",
    `Name: ${values.name}`,
    values.phone.trim() ? `Telefon: ${values.phone}` : null,
    `E-Mail: ${values.email}`,
    `Leistung: ${values.service}`,
    "",
    "Nachricht:",
    values.message,
  ].filter((line): line is string => line !== null);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function ContactForm({ className }: { className?: string } = {}) {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  function validate(): Errors {
    const next: Errors = {};
    if (values.name.trim().length < 2) next.name = "Bitte geben Sie Ihren Namen an.";
    if (!EMAIL_PATTERN.test(values.email.trim())) next.email = "Bitte geben Sie eine gültige E-Mail-Adresse an.";
    if (values.message.trim().length < 10) next.message = "Bitte beschreiben Sie Ihr Anliegen etwas genauer.";
    if (!values.privacy) next.privacy = "Bitte stimmen Sie der Datenschutzerklärung zu.";
    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (values.company.trim().length > 0) {
      // Honeypot ausgelöst — stiller Abbruch, kein Hinweis an Bots.
      return;
    }

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    const url = buildWhatsAppUrl(values);

    // Kurze bewusste Verzögerung, damit der Ladezustand sichtbar bleibt, bevor
    // sich der neue Tab öffnet.
    window.setTimeout(() => {
      // Öffnet WhatsApp in einem neuen Tab. Falls ein Popup-Blocker eingreift,
      // übernimmt der „WhatsApp öffnen"-Button in der Erfolgsansicht unten.
      window.open(url, "_blank", "noopener,noreferrer");
      setWhatsappUrl(url);
      setStatus("sent");
      setValues(initialState);
    }, 350);
  }

  if (status === "sent") {
    return (
      <div className={cn("border border-stone bg-paper p-6", className)}>
        <CheckCircle2 className="size-8 text-pigment" aria-hidden />
        <p className="mt-4 font-body text-2xl text-ink">WhatsApp öffnet sich in einem neuen Tab.</p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          Ihre Angaben wurden als Nachricht vorausgefüllt. Bitte prüfen Sie den Text in WhatsApp und
          senden Sie ihn dort ab — erst dann erreicht uns Ihre Anfrage. Hat sich kein Fenster geöffnet
          (z. B. durch einen Popup-Blocker), nutzen Sie den Button unten.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={whatsappUrl} target="_blank" rel="noreferrer" withArrow>
            <MessageCircle className="size-4" aria-hidden /> WhatsApp öffnen
          </Button>
          <Button href={siteConfig.phoneHref} variant="outline">
            <Phone className="size-4" aria-hidden /> {siteConfig.phone}
          </Button>
        </div>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-medium text-ink underline underline-offset-4"
        >
          Neue Anfrage stellen
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className={cn("h-full border border-stone bg-paper p-6", className)}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Name" error={errors.name}>
          <input
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
            aria-invalid={Boolean(errors.name)}
            className={inputClasses}
          />
        </Field>

        <Field label="Telefon (optional)">
          <input
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
            className={inputClasses}
          />
        </Field>

        <Field label="E-Mail" error={errors.email}>
          <input
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
            aria-invalid={Boolean(errors.email)}
            className={inputClasses}
          />
        </Field>

        <Field label="Leistung">
          <select
            value={values.service}
            onChange={(e) => setValues((v) => ({ ...v, service: e.target.value }))}
            className={inputClasses}
          >
            {services.map((service) => (
              <option key={service.title} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Sonstiges">Sonstiges</option>
          </select>
        </Field>

        <Field label="Nachricht" error={errors.message} className="sm:col-span-2">
          <textarea
            rows={3}
            value={values.message}
            onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
            aria-invalid={Boolean(errors.message)}
            className={inputClasses}
          />
        </Field>

        {/* Honeypot — für echte Nutzer:innen unsichtbar und nicht fokussierbar */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="company">Firma</label>
          <input
            id="company"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            value={values.company}
            onChange={(e) => setValues((v) => ({ ...v, company: e.target.value }))}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
            <input
              type="checkbox"
              checked={values.privacy}
              onChange={(e) => setValues((v) => ({ ...v, privacy: e.target.checked }))}
              aria-invalid={Boolean(errors.privacy)}
              className="mt-0.5 size-4 shrink-0 accent-[var(--color-pigment)]"
            />
            <span>
              Ich habe die{" "}
              <a href="/datenschutz/" className="underline underline-offset-4">
                Datenschutzerklärung
              </a>{" "}
              gelesen und stimme der Verarbeitung meiner Angaben zur Bearbeitung meiner Anfrage zu.
            </span>
          </label>
          {errors.privacy ? <p className="mt-2 text-xs text-pigment">{errors.privacy}</p> : null}
        </div>
      </div>

      <Button type="submit" disabled={status === "submitting"} withArrow className="mt-4 w-full sm:w-auto">
        {status === "submitting" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden /> Wird vorbereitet …
          </>
        ) : (
          "Anfrage per WhatsApp senden"
        )}
      </Button>
    </form>
  );
}

const inputClasses =
  "w-full border border-stone bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-pigment";

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="mb-2 block text-[0.8125rem] font-medium text-ink-soft">
        {label}
        {children}
      </label>
      {error ? <p className="mt-2 text-xs text-pigment">{error}</p> : null}
    </div>
  );
}
