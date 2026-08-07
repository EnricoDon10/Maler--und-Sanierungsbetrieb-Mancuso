"use client";

import { motion, useReducedMotion as useMotionReducedMotion } from "motion/react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ArtisticPlaceholder } from "@/components/ui/artistic-placeholder";
import { TextReveal } from "@/components/motion/text-reveal";
import { MaskReveal } from "@/components/motion/mask-reveal";

export function Hero() {
  const prefersReduced = useMotionReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden bg-canvas pb-20 pt-32 sm:pb-28 sm:pt-40 lg:pb-32 lg:pt-44">
      <Container>
        <motion.p
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-pigment"
        >
          {siteConfig.claim}
          {siteConfig.serviceArea ? ` · ${siteConfig.serviceArea}` : null}
        </motion.p>

        <TextReveal
          as="h1"
          lines={["Räume verändern.", "Werte erhalten."]}
          delay={0.15}
          className="max-w-[62%] font-editorial text-display-xl leading-[0.95] tracking-[-0.03em] text-ink sm:max-w-[70%] lg:max-w-[58%]"
          lineClassName="italic"
        />

        <div className="relative mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: prefersReduced ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 flex flex-col gap-8 self-end lg:order-1 lg:col-span-5"
          >
            <p className="max-w-md text-body-lg leading-relaxed text-ink-soft">
              Wir gestalten Oberflächen mit Sorgfalt: Innenanstriche, Fassaden, Lackierarbeiten
              und Sanierung — präzise geplant und sauber ausgeführt.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button href="#kontakt" withArrow>
                Projekt anfragen
              </Button>
              <Button href={siteConfig.phoneHref} variant="ghost">
                {siteConfig.phone}
              </Button>
            </div>

            <dl className="grid max-w-md grid-cols-2 gap-6 border-t border-stone pt-6">
              <div>
                <dt className="text-[0.75rem] uppercase tracking-[0.1em] text-muted">Einzugsgebiet</dt>
                <dd className="mt-1 font-editorial text-lg text-ink">
                  {siteConfig.serviceArea || "Auf Anfrage"}
                </dd>
              </div>
              <div>
                <dt className="text-[0.75rem] uppercase tracking-[0.1em] text-muted">Leistungen</dt>
                <dd className="mt-1 font-editorial text-lg text-ink">Innen · Fassade · Lack</dd>
              </div>
            </dl>
          </motion.div>

          <div className="order-1 lg:order-2 lg:col-span-7 lg:-mt-28">
            <MaskReveal delay={0.05} duration={1.15}>
              <ArtisticPlaceholder
                tone="stone"
                seed={4}
                label="Wohnraum mit frischem Wandanstrich"
                className="aspect-[4/5] w-full sm:aspect-[16/11] lg:aspect-[5/6]"
              />
            </MaskReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
