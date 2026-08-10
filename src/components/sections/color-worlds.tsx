"use client";

import { AnimatePresence, motion, useReducedMotion as useMotionReducedMotion } from "motion/react";
import { useState } from "react";
import { colorWorlds } from "@/data/color-worlds";
import { Container } from "@/components/ui/container";
import { RoomPreview } from "./room-preview";

export function ColorWorlds() {
  const [activeId, setActiveId] = useState(colorWorlds[0]!.id);
  const active = colorWorlds.find((world) => world.id === activeId) ?? colorWorlds[0]!;
  const prefersReduced = useMotionReducedMotion();

  return (
    <section
      id="farbwelten"
      className="overflow-hidden bg-canvas py-24 sm:py-32"
    >
      <Container>
        <motion.p
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: prefersReduced ? 0.01 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4 text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-pigment"
        >
          Farbwelten
        </motion.p>
        <motion.h2
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: prefersReduced ? 0.01 : 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl font-body text-display-lg leading-[1.05] tracking-[-0.02em] text-balance text-ink"
        >
          Farbe verändert <span className="italic">mehr</span> als Wände.
        </motion.h2>
        <p className="mt-5 max-w-xl text-body-lg leading-relaxed text-muted">
          Wählen Sie ein Pigment. Im Beispielraum verändert sich nur die Wandfläche — Möbel, Licht
          und Proportionen bleiben bewusst gleich.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <ul className="flex flex-col">
              {colorWorlds.map((world) => {
                const isActive = world.id === activeId;
                return (
                  <li key={world.id} className="border-b border-stone">
                    <button
                      type="button"
                      onClick={() => setActiveId(world.id)}
                      aria-pressed={isActive}
                      className="group flex w-full items-center gap-5 py-5 text-left focus-visible:outline-2 focus-visible:outline-pigment"
                    >
                      <span
                        className="size-3 shrink-0 rounded-full border transition-transform duration-300 group-hover:scale-125"
                        style={{
                          backgroundColor: world.hex,
                          borderColor: isActive ? world.hex : "#15171a55",
                          transform: isActive ? "scale(1.4)" : "scale(1)",
                        }}
                        aria-hidden
                      />
                      <motion.span
                        animate={{ opacity: isActive ? 1 : 0.55 }}
                        transition={{ duration: 0.3 }}
                        className="font-body text-2xl tracking-[-0.01em] text-ink sm:text-3xl"
                      >
                        {world.name}
                      </motion.span>
                      <span className="ml-auto text-xs uppercase tracking-[0.1em] text-muted/70">
                        {String(world.index).padStart(2, "0")}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="relative mt-8 min-h-[7.5rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="font-body text-lg italic" style={{ color: active.ink }}>
                    {active.character}
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-relaxed opacity-70" style={{ color: active.ink }}>
                    {active.roomEffect}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-7">
            <figure className="relative mx-auto max-w-3xl border border-ink/20 bg-paper p-2 shadow-[0_20px_50px_-34px_rgba(21,23,26,0.6)] sm:p-3">
              <div className="relative border border-stone bg-canvas p-1 sm:p-2">
                <RoomPreview world={active} className="aspect-[4/5] w-full sm:aspect-[16/11]" />
              </div>
              <figcaption className="flex items-center justify-between gap-4 px-1 pt-3 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted sm:px-2 sm:pt-4">
                <span>Beispielraum</span>
                <span className="flex items-center gap-2 text-ink">
                  <span className="size-2.5 rounded-full" style={{ backgroundColor: active.hex }} aria-hidden />
                  {active.name} · Wandfläche
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
}
