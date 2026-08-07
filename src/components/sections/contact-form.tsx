"use client";

import { CheckCircle2, Loader2, Mail, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { services } from "@/data/services";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

/**
 * WICHTIG — Transport noch nicht angebunden:
 * Dieses Formular ist vollständig client-seitig validiert und bedienbar
 * (Pflichtfelder, E-Mail-Format, Honeypot, Lade-/Erfolg-/Fehlerzustand).
 * Da der statische IONOS-Export ohne Node-Server läuft, existiert aktuell
 * KEIN echter Versandweg. Es wird bewusst KEINE erfolgreiche Übermittlung
 * vorgetäuscht. Stattdessen zeigt der Erfolgspfad transparent, dass der
 * Online-Versand noch angebunden werden muss, und bietet Telefon/E-Mail als
 * funktionierende Alternative an.
 *
 * Anbindungsoptionen (siehe auch README.md):
 * 1) IONOS-kompatibles PHP-Mailscript unter /public/contact.php, das dieses
 *    Formular per fetch() als POST anspricht (CONTACT_ENDPOINT unten setzen).
 * 2) Ein externer Formular-Dienst (z. B. Formspree), dessen Endpoint-URL
 *    unten eingetragen wird.
 */
const CONTACT_ENDPOINT = "";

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
type Status = "idle" | "submitting" | "not-connected" | "sent" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  function validate(): Errors {
    const next: Errors = {};
    if (values.name.trim().length < 2) next.name = "Bitte geben Sie Ihren Namen an.";
    if (!EMAIL_PATTERN.test(values.email.trim())) next.email = "Bitte geben Sie eine gültige E-Mail-Adresse an.";
    if (values.message.trim().length < 10) next.message = "Bitte beschreiben Sie Ihr Anliegen etwas genauer.";
    if (!values.privacy) next.privacy = "Bitte stimmen Sie der Datenschutzerklärung zu.";
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (values.company.trim().length > 0) {
      // Honeypot ausgelöst — stiller Abbruch, kein Hinweis an Bots.
      return;
    }

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");

    if (!CONTACT_ENDPOINT) {
      // Kein Backend angebunden — siehe Hinweis oben. Bewusst kein Fake-Erfolg.
      window.setTimeout(() => setStatus("not-connected"), 400);
      return;
    }

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Versand fehlgeschlagen");
      setStatus("sent");
      setValues(initialState);
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent" || status === "not-connected") {
    return (
      <div className="border border-stone bg-paper p-8 sm:p-10">
        <CheckCircle2 className="size-8 text-pigment" aria-hidden />
        <p className="mt-4 font-editorial text-2xl text-ink">
          {status === "sent" ? "Anfrage gesendet." : "Formular geprüft — Versand noch nicht angebunden."}
        </p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          {status === "sent"
            ? "Vielen Dank für Ihre Nachricht. Wir melden uns zeitnah bei Ihnen zurück."
            : "Ihre Eingaben sind vollständig und gültig. Der Online-Versand dieser Website ist technisch noch nicht angebunden — kontaktieren Sie uns bis dahin gerne direkt:"}
        </p>
        {status === "not-connected" ? (
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={siteConfig.phoneHref} variant="secondary">
              <Phone className="size-4" aria-hidden /> {siteConfig.phone}
            </Button>
            <Button href={`mailto:${siteConfig.email}`} variant="outline">
              <Mail className="size-4" aria-hidden /> {siteConfig.email}
            </Button>
          </div>
        ) : null}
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
    <form noValidate onSubmit={handleSubmit} className="border border-stone bg-paper p-6 sm:p-10">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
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
            rows={5}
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

      <Button type="submit" disabled={status === "submitting"} withArrow className="mt-8 w-full sm:w-auto">
        {status === "submitting" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden /> Wird geprüft …
          </>
        ) : (
          "Anfrage senden"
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
