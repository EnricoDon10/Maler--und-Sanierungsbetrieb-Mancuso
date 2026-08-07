"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { type PointerEvent, type ReactNode, useRef } from "react";
import { useFinePointer } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

/** Sehr dezente Magnetic-Interaktion — nur Desktop mit präzisem Zeigegerät, wenige Pixel Bewegung. */
export function Magnetic({ children, className, strength = 10 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isFinePointer = useFinePointer();
  const prefersReduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const active = isFinePointer && !prefersReduced;

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!active || !ref.current) return;
    const bounds = ref.current.getBoundingClientRect();
    const relativeX = event.clientX - (bounds.left + bounds.width / 2);
    const relativeY = event.clientY - (bounds.top + bounds.height / 2);
    x.set((relativeX / bounds.width) * strength);
    y.set((relativeY / bounds.height) * strength);
  }

  function handlePointerLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={active ? { x: springX, y: springY } : undefined}
    >
      {children}
    </motion.div>
  );
}
