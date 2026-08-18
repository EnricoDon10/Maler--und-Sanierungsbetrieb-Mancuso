"use client";

import { Loader2, Mail, MessageCircle, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { services } from "@/data/services";
import { isConfiguredValue, siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  company: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  service: services[0]?.title ?? "",
  message: "",
  company: "",
};

type Errors = Partial<Record<keyof FormState, string>>;
type Status = "idle" | "submitting" | "sent" | "unavailable";
type Transport = "whatsapp" | "email";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildContactTarget(values: FormState): { transport: Transport; url: string } | null {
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
  const message = lines.join("\n");

  if (isConfiguredValue(siteConfig.whatsappNumber)) {
    const normalizedNumber = siteConfig.whatsappNumber.replace(/\D/g, "");
    return {
      transport: "whatsapp",
      url: `https://wa.me/${normalizedNumber}?text=${encodeURIComponent(message)}`,
    };
  }

  if (isConfiguredValue(siteConfig.email)) {
    return {
      transport: "email",
      url: `mailto:${siteConfig.email}?subject=${encodeURIComponent(`Neue Website-Anfrage von ${values.name}`)}&body=${encodeURIComponent(message)}`,
    };
  }

  return null;
}

export function ContactForm({ className }: { className?: string } = {}) {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [contactUrl, setContactUrl] = useState("");
  const [sentTransport, setSentTransport] = useState<Transport | null>(null);
  const transportConfigured = isConfiguredValue(siteConfig.whatsappNumber) || isConfiguredValue(siteConfig.email);

  function validate(): Errors {
    const next: Errors = {};
    if (values.name.trim().length < 2) next.name = "Bitte geben Sie Ihren Namen an.";
    if (!EMAIL_PATTERN.test(values.email.trim())) next.email = "Bitte geben Sie eine gültige E-Mail-Adresse an.";
    if (values.message.trim().length < 10) next.message = "Bitte beschreiben Sie Ihr Anliegen etwas genauer.";
    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("idle");

    if (values.company.trim().length > 0) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const target = buildContactTarget(values);
    if (!target) {
      setStatus("unavailable");
      return;
    }

    setStatus("submitting");
    window.setTimeout(() => {
      window.open(target.url, "_blank", "noopener,noreferrer");
      setContactUrl(target.url);
      setSentTransport(target.transport);
      setStatus("sent");
      setValues(initialState);
    }, 350);
  }

  if (status === "sent") {
    const isWhatsApp = sentTransport === "whatsapp";
    return (
      <div className={cn("border border-stone bg-paper p-6", className)} role="status">
        {isWhatsApp ? <MessageCircle className="size-8 text-pigment" aria-hidden /> : <Mail className="size-8 text-pigment" aria-hidden />}
        <p className="mt-4 font-body text-2xl text-ink">
          {isWhatsApp ? "WhatsApp öffnet sich in einem neuen Tab." : "Ihr E-Mail-Programm wird geöffnet."}
        </p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          Ihre Angaben wurden in eine Nachricht übernommen. Bitte prüfen Sie den Inhalt und senden Sie ihn im
          geöffneten Programm selbst ab, erst dann werden die Angaben übertragen.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={contactUrl} target="_blank" rel="noreferrer" withArrow>
            {isWhatsApp ? <MessageCircle className="size-4" aria-hidden /> : <Mail className="size-4" aria-hidden />}
            {isWhatsApp ? "WhatsApp öffnen" : "E-Mail öffnen"}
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
      {status === "unavailable" ? (
        <div role="alert" className="mb-5 border border-brass-dark/40 bg-brass/10 p-4 text-sm leading-relaxed text-ink-soft">
          Der Online-Versand ist noch nicht eingerichtet. Ihre Angaben bleiben in diesem Browser und wurden nicht
          übertragen. Bitte nutzen Sie für eine direkte Anfrage die Telefonnummer {siteConfig.phone}.
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputClasses}
          />
        </Field>

        <Field id="phone" label="Telefon (optional)">
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
            className={inputClasses}
          />
        </Field>

        <Field id="email" label="E-Mail" error={errors.email}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClasses}
          />
        </Field>

        <Field id="service" label="Leistung">
          <select
            id="service"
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

        <Field id="message" label="Nachricht" error={errors.message} className="sm:col-span-2">
          <textarea
            id="message"
            rows={3}
            value={values.message}
            onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={inputClasses}
          />
        </Field>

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

        <p className="sm:col-span-2 text-sm leading-relaxed text-ink-soft">
          Ihre Angaben werden ausschließlich zur Bearbeitung Ihrer Anfrage vorbereitet. Informationen zur
          Verarbeitung finden Sie in unserer{" "}
          <a href="/datenschutz/" className="underline underline-offset-4 hover:text-pigment">
            Datenschutzerklärung
          </a>
          .
        </p>
      </div>

      <Button type="submit" disabled={status === "submitting"} withArrow className="mt-4 w-full sm:w-auto">
        {status === "submitting" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden /> Wird vorbereitet …
          </>
        ) : transportConfigured ? (
          "Anfrage senden"
        ) : (
          "Anfrage vorbereiten"
        )}
      </Button>
    </form>
  );
}

const inputClasses =
  "w-full border border-stone bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-pigment";

function Field({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-[0.8125rem] font-medium text-ink-soft">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-xs text-pigment">
          {error}
        </p>
      ) : null}
    </div>
  );
}
