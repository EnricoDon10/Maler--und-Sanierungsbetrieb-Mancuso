"use client";

import { GripVertical } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { DemoBadge } from "@/components/ui/demo-badge";
import { ArtisticPlaceholder } from "@/components/ui/artistic-placeholder";

const STEP = 3;

export function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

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
          <SectionHeading
            eyebrow="Referenzen"
            title="Der Unterschied ist sichtbar"
            description="Bewegen Sie den Regler per Maus, Finger oder Pfeiltasten, um eine typische Veränderung direkt zu vergleichen."
          />
          <DemoBadge>Beispielvergleich</DemoBadge>
        </div>

        <div
          ref={containerRef}
          className="relative mt-12 aspect-[16/10] w-full touch-none select-none overflow-hidden sm:aspect-[16/8]"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
        >
          <div className="absolute inset-0">
            <ArtisticPlaceholder tone="ink" seed={9} label="Wand vor der Renovierung" caption="Vorher" className="h-full w-full" grain />
          </div>

          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <ArtisticPlaceholder tone="kalk" seed={10} label="Wand nach der Renovierung" caption="Nachher" className="h-full w-full" grain />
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
        </div>
      </Container>
    </section>
  );
}
