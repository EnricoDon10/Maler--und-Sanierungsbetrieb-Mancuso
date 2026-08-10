import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import { ContactForm } from "./contact-form";

/**
 * Google-Maps-Kartenausschnitt zur Adresse. Bindet beim Laden der Seite eine
 * Google-Ressource ein (IP-Adresse wird an Google übertragen) — siehe dazu
 * den entsprechenden Abschnitt in der Datenschutzerklärung sowie
 * LEGAL_NOTES.md. Auf Wunsch des Betreibers bewusst direkt eingebettet statt
 * über eine zusätzliche Klick-zum-Laden-Bestätigung.
 */
function MapEmbed({ className }: { className?: string }) {
  const fullAddress = `${siteConfig.companyName}, ${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city}`;
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(fullAddress)}&z=15&output=embed`;

  return (
    <div className={cn("overflow-hidden border border-white/15", className)}>
      <iframe
        src={mapSrc}
        title={`Standort von ${siteConfig.companyName} auf Google Maps`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-64 w-full border-0 grayscale-[0.2] sm:h-72"
      />
    </div>
  );
}

function ManagingDirectorPlaceholder() {
  return (
    <figure className="overflow-hidden border border-white/15 bg-[#1c2420]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_26%,rgba(169,128,63,0.28),transparent_26%),linear-gradient(135deg,rgba(31,77,58,0.72),rgba(21,23,26,0.96))]" />
        <div className="absolute inset-5 border border-white/15 sm:inset-7" />
        <svg viewBox="0 0 520 300" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle cx="260" cy="112" r="42" fill="#d1d4cb" fillOpacity="0.15" stroke="#d1d4cb" strokeOpacity="0.7" strokeWidth="2" />
          <path d="M170 284C181 211 216 181 260 181C304 181 339 211 350 284" fill="#d1d4cb" fillOpacity="0.12" stroke="#d1d4cb" strokeOpacity="0.7" strokeWidth="2" />
          <path d="M111 240H409M144 260H376" stroke="#a9c3aa" strokeOpacity="0.24" />
          <circle cx="424" cy="68" r="6" fill="#a9c3aa" />
          <circle cx="445" cy="68" r="6" fill="#a9803f" />
          <circle cx="466" cy="68" r="6" fill="#ef718e" />
        </svg>
        <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 sm:bottom-7 sm:left-8 sm:right-8">
          <figcaption className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-white/75">
            Geschäftsführer · Foto folgt
          </figcaption>
          <span className="text-[0.625rem] uppercase tracking-[0.14em] text-white/45">MISSING</span>
        </div>
      </div>
    </figure>
  );
}

export function Contact() {
  const emailAvailable = !siteConfig.email.includes("{{");

  return (
    <section id="kontakt" className="bg-ink py-20 text-paper sm:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-8">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="mb-4 text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-white/60">
                Kontakt
              </p>
              <h2 className="font-body text-display-md leading-[1.02] tracking-[-0.02em] text-balance">
                Was dürfen wir <span className="text-[#a9c3aa]">für Sie</span> verändern?
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:row-start-2">
            <Reveal>
              <ManagingDirectorPlaceholder />

              <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                <li>
                  <a href={siteConfig.phoneHref} className="flex items-center gap-3 text-white/85 hover:text-pigment">
                    <Phone className="size-4 shrink-0" aria-hidden />
                    {siteConfig.phone}
                  </a>
                </li>
                <li>
                  {emailAvailable ? (
                    <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-white/85 hover:text-pigment">
                      <Mail className="size-4 shrink-0" aria-hidden />
                      {siteConfig.email}
                    </a>
                  ) : (
                    <span className="flex items-center gap-3 text-white/55">
                      <Mail className="size-4 shrink-0" aria-hidden />
                      E-Mail-Adresse folgt
                    </span>
                  )}
                </li>
                <li className="col-span-2 flex items-center gap-3 text-white/60">
                  <MapPin className="size-4 shrink-0" aria-hidden />
                  {siteConfig.address.street}, {siteConfig.address.postalCode} {siteConfig.address.city}
                </li>
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:row-start-2 lg:flex">
            <Reveal delay={0.1} className="flex w-full">
              <ContactForm className="h-full w-full" />
            </Reveal>
          </div>

          <MapEmbed className="lg:col-span-12" />
        </div>
      </Container>
    </section>
  );
}
