import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "./contact-form";

export function Contact() {
  return (
    <section id="kontakt" className="bg-ink py-24 text-paper sm:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="mb-4 text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-white/60">
                Kontakt
              </p>
              <h2 className="font-editorial text-display-lg leading-[1.02] tracking-[-0.02em] text-balance">
                Was dürfen wir <span className="italic">für Sie</span> verändern?
              </h2>
              <p className="mt-6 max-w-md text-body-lg leading-relaxed text-white/70">
                Schildern Sie uns Ihr Vorhaben — wir melden uns zeitnah mit Rückfragen und einem
                Terminvorschlag für die Besichtigung.
              </p>

              <ul className="mt-10 flex flex-col gap-4">
                <li>
                  <a href={siteConfig.phoneHref} className="flex items-center gap-3 text-white/85 hover:text-pigment">
                    <Phone className="size-4 shrink-0" aria-hidden />
                    {siteConfig.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-3 text-white/85 hover:text-pigment"
                  >
                    <Mail className="size-4 shrink-0" aria-hidden />
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-center gap-3 text-white/60">
                  <MapPin className="size-4 shrink-0" aria-hidden />
                  {siteConfig.address.street}, {siteConfig.address.postalCode} {siteConfig.address.city}
                </li>
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
