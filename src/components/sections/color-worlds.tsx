"use client";

import { AnimatePresence, motion, useReducedMotion as useMotionReducedMotion } from "motion/react";
import { useState } from "react";
import { colorWorlds } from "@/data/color-worlds";
import { Container } from "@/components/ui/container";
import { ArtisticPlaceholder, type PlaceholderTone } from "@/components/ui/artistic-placeholder";
import { cn } from "@/lib/utils";

export function ColorWorlds() {
  const [activeId, setActiveId] = useState(colorWorlds[0]!.id);
  const active = colorWorlds.find((world) => world.id === activeId) ?? colorWorlds[0]!;
  const prefersReduced = useMotionReducedMotion();

  return (
    <motion.section
      id="farbwelten"
      className="overflow-hidden py-24 sm:py-32"
      animate={{ backgroundColor: active.hex }}
      transition={{ duration: prefersReduced ? 0.01 : 0.6, ease: [0.4, 0, 0.2, 1] }}
    >
      <Container>
        <motion.p
          animate={{ color: active.ink }}
          transition={{ duration: prefersReduced ? 0.01 : 0.6 }}
          className="mb-4 text-[0.8125rem] font-semibold uppercase tracking-[0.16em] opacity-70"
        >
          Farbwelten
        </motion.p>
        <motion.h2
          animate={{ color: active.ink }}
          transition={{ duration: prefersReduced ? 0.01 : 0.6 }}
          className="max-w-2xl font-editorial text-display-lg leading-[1.05] tracking-[-0.02em] text-balance"
        >
          Farbe verändert <span className="italic">mehr</span> als Wände.
        </motion.h2>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <ul className="flex flex-col">
              {colorWorlds.map((world) => {
                const isActive = world.id === activeId;
                return (
                  <li key={world.id} className="border-b" style={{ borderColor: `${active.ink}22` }}>
                    <button
                      type="button"
                      onClick={() => setActiveId(world.id)}
                      aria-pressed={isActive}
                      className="flex w-full items-center gap-5 py-5 text-left"
                    >
                      <span
                        className="size-3 shrink-0 rounded-full border transition-transform duration-300"
                        style={{
                          backgroundColor: world.hex,
                          borderColor: `${active.ink}33`,
                          transform: isActive ? "scale(1.4)" : "scale(1)",
                        }}
                        aria-hidden
                      />
                      <motion.span
                        animate={{ color: active.ink, opacity: isActive ? 1 : 0.55 }}
                        transition={{ duration: 0.3 }}
                        className="font-editorial text-2xl tracking-[-0.01em] sm:text-3xl"
                      >
                        {world.name}
                      </motion.span>
                      <motion.span
                        animate={{ color: active.ink }}
                        className="ml-auto text-xs uppercase tracking-[0.1em] opacity-50"
                      >
                        {String(world.index).padStart(2, "0")}
                      </motion.span>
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
                  <p className="font-editorial text-lg italic" style={{ color: active.ink }}>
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
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <ArtisticPlaceholder
                  tone={active.id as PlaceholderTone}
                  seed={active.index}
                  label={`Interieur in ${active.name}`}
                  className={cn("aspect-[4/5] w-full sm:aspect-[16/11]")}
                  grain={false}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </motion.section>
  );
}
