"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, GripVertical } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { DemoBadge } from "@/components/ui/demo-badge";
import { ArtisticPlaceholder } from "@/components/ui/artistic-placeholder";
import { referenceProjects } from "@/data/reference-projects";

const STEP = 3;

export function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const [activeIndex, setActiveIndex] = useState(0);
  const [transitionDirection, setTransitionDirection] = useState<1 | -1>(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();
  const activeProject = referenceProjects[activeIndex]!;

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const bounds = el.getBoundingClientRect();
    const ratio = ((clientX - bounds.left) / bounds.width) * 100;
    setPosition(Math.min(100, Math.max(0, ratio)));
  }, []);

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    draggingRef.current = true;
    (event.target as Element).setPointerCapture?.(event.pointerId);
    updateFromClientX(event.clientX);
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    updateFromClientX(event.clientX);
  }

  function onPointerUp() {
    draggingRef.current = false;
  }

  const changeProject = useCallback((direction: 1 | -1) => {
    setPosition(50);
    setTransitionDirection(direction);
    setActiveIndex((currentIndex) => {
      const nextIndex = currentIndex + direction;
      if (nextIndex < 0) return referenceProjects.length - 1;
      if (nextIndex >= referenceProjects.length) return 0;
      return nextIndex;
    });
  }, []);

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition((p) => Math.max(0, p - STEP));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((p) => Math.min(100, p + STEP));
    } else if (event.key === "Home") {
      event.preventDefault();
      setPosition(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setPosition(100);
    }
  }

  return (
    <section id="projekte" className="bg-canvas py-24 sm:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="sr-only">Referenzen</h2>
            <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-pigment">Referenzen</p>
            <p className="mt-4 text-body-lg leading-relaxed text-muted">
              Bewegen Sie den Regler und entdecken Sie mehrere typische Veränderungen direkt im Vergleich.
            </p>
          </div>
          <DemoBadge>Demo-Referenzen</DemoBadge>
        </div>

        <div className="mt-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div aria-live="polite">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pigment">
                {activeProject.category}
              </p>
              <h3 className="mt-2 font-body text-2xl leading-tight text-ink sm:text-3xl">
                {activeProject.title}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                {activeProject.description}
              </p>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted" aria-live="polite">
              {String(activeIndex + 1).padStart(2, "0")} / {String(referenceProjects.length).padStart(2, "0")}
            </p>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => changeProject(-1)}
              aria-label="Vorherige Referenz"
              className="flex size-9 shrink-0 items-center justify-center border border-stone text-ink transition-colors hover:border-pigment hover:text-pigment focus-visible:outline-2 focus-visible:outline-pigment sm:size-10"
            >
              <ArrowLeft className="size-4" aria-hidden />
            </button>

            <div
              ref={containerRef}
              className="relative min-w-0 flex-1 aspect-[16/10] touch-none select-none overflow-hidden sm:aspect-[16/8]"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onPointerLeave={onPointerUp}
            >
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: transitionDirection > 0 ? 28 : -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: transitionDirection > 0 ? -28 : 28 }}
                  transition={{ duration: prefersReducedMotion ? 0.01 : 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <div className="absolute inset-0">
                    <ArtisticPlaceholder
                      tone={activeProject.beforeTone}
                      seed={activeProject.beforeSeed}
                      label={activeProject.beforeLabel}
                      caption="Vorher"
                      className="h-full w-full"
                      grain
                    />
                  </div>

                  <div
                    className="absolute inset-0"
                    style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                  >
                    <ArtisticPlaceholder
                      tone={activeProject.afterTone}
                      seed={activeProject.afterSeed}
                      label={activeProject.afterLabel}
                      caption="Nachher"
                      className="h-full w-full"
                      grain
                    />
                  </div>

                  <div
                    role="slider"
                    tabIndex={0}
                    aria-label="Vorher/Nachher-Vergleich"
                    aria-valuenow={Math.round(position)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-orientation="horizontal"
                    onKeyDown={onKeyDown}
                    className="absolute inset-y-0 flex w-10 -translate-x-1/2 cursor-ew-resize items-center justify-center focus-visible:outline-none"
                    style={{ left: `${position}%` }}
                  >
                    <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-paper/80" aria-hidden />
                    <div className="relative flex size-11 items-center justify-center rounded-full bg-paper text-ink shadow-md">
                      <GripVertical className="size-5" aria-hidden />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-ink/70 to-transparent px-5 pb-4 pt-10 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-paper sm:px-7">
                <span>Vorher</span>
                <span>Nachher</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => changeProject(1)}
              aria-label="Nächste Referenz"
              className="flex size-9 shrink-0 items-center justify-center border border-stone text-ink transition-colors hover:border-pigment hover:text-pigment focus-visible:outline-2 focus-visible:outline-pigment sm:size-10"
            >
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
