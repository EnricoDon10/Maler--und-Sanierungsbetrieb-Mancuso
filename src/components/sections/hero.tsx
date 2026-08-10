"use client";

import { motion, useReducedMotion as useMotionReducedMotion } from "motion/react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { HeroBackground } from "@/components/sections/hero-background";

export function Hero() {
  const prefersReduced = useMotionReducedMotion();

  return (
    <section id="top" className="hero-screen relative overflow-hidden bg-ink pb-16 pt-28 text-paper sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
      <HeroBackground prefersReduced={prefersReduced} />
      <Container className="relative z-10">
        <div className="relative grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 flex flex-col gap-8 lg:order-1 lg:col-span-10"
          >
            <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-white/60">
              {siteConfig.claim}
              {siteConfig.serviceArea ? ` · ${siteConfig.serviceArea}` : null}
            </p>

            <h1 className="max-w-none font-body font-semibold text-[clamp(2.35rem,3.8vw,3.75rem)] leading-[0.96] tracking-[-0.055em] text-paper">
              <motion.span
                initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: "105%" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: prefersReduced ? 0.01 : 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="block overflow-hidden"
              >
                <span className="block lg:whitespace-nowrap">Ihr Haus in besten Händen:</span>
              </motion.span>
              <motion.span
                initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: "105%" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: prefersReduced ? 0.01 : 0.8, delay: prefersReduced ? 0 : 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="block overflow-hidden"
              >
                <span className="block text-[#a9c3aa] lg:whitespace-nowrap">Sanieren und Gestalten aus einer Hand</span>
              </motion.span>
            </h1>

            <p className="max-w-xl text-body-lg leading-relaxed text-white/72">
              Sie planen einen Anstrich, eine Sanierung oder einen Raum, der endlich stimmt? Wir
              schauen gemeinsam hin — vor dem ersten Pinselstrich.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button href="#leistungen" variant="outline-pigment-light" withArrow>
                Leistungen ansehen
              </Button>
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
