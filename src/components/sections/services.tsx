"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { services } from "@/data/services";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ArtisticPlaceholder } from "@/components/ui/artistic-placeholder";
import { Accordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = services[activeIndex] ?? services[0]!;

  return (
    <section id="leistungen" className="bg-canvas py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Leistungen"
          title="Was wir für Sie ausführen"
          description="Von der einzelnen Wand bis zur vollständigen Sanierung — jede Leistung mit demselben Anspruch an Sauberkeit und Präzision."
        />

        {/* Desktop: typografische Liste mit wechselndem Bildpanel */}
        <div className="mt-16 hidden gap-16 lg:grid lg:grid-cols-12">
          <ul className="col-span-7 border-t border-stone">
            {services.map((service, index) => (
              <li key={service.title} className="border-b border-stone">
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  className={cn(
                    "flex w-full items-baseline gap-6 py-6 text-left transition-colors duration-200",
                    activeIndex === index ? "text-ink" : "text-ink/45 hover:text-ink/70",
                  )}
                >
                  <span className="font-editorial text-base italic text-pigment">
                    {String(service.index).padStart(2, "0")}
                  </span>
                  <span className="font-editorial text-3xl tracking-[-0.01em]">{service.title}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="col-span-5">
            <div className="sticky top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.title}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ArtisticPlaceholder
                    tone={active.tone}
                    seed={active.index}
                    label={active.title}
                    className="aspect-[4/5] w-full"
                  />
                  <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{active.description}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile: Accordion */}
        <div className="mt-12 lg:hidden">
          <Reveal>
            <Accordion
              items={services.map((service) => ({
                question: `${String(service.index).padStart(2, "0")} — ${service.title}`,
                answer: service.description,
              }))}
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
