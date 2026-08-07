"use client";

import { motion, useReducedMotion as useMotionReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type MaskRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: "left" | "bottom";
};

/**
 * Signature Moment: Bild wird über eine clip-path-Maske freigelegt — eine
 * subtile Assoziation an das Auftragen einer Farbschicht, ohne wörtlich einen
 * Farbroller zu zeigen. Läuft einmalig beim Eintritt in den Viewport.
 */
export function MaskReveal({ children, className, delay = 0, duration = 1.1, direction = "left" }: MaskRevealProps) {
  const prefersReduced = useMotionReducedMotion();

  const clipHidden =
    direction === "left" ? "inset(0 100% 0 0)" : "inset(100% 0 0 0)";

  return (
    <div className={className} style={{ position: "relative", overflow: "hidden" }}>
      <motion.div
        initial={prefersReduced ? { clipPath: "inset(0 0 0 0)" } : { clipPath: clipHidden }}
        whileInView={{ clipPath: "inset(0 0 0 0)" }}
        viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
        transition={{ duration: prefersReduced ? 0.01 : duration, delay: prefersReduced ? 0 : delay, ease: [0.65, 0, 0.15, 1] }}
      >
        <motion.div
          initial={prefersReduced ? { scale: 1 } : { scale: 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
          transition={{ duration: prefersReduced ? 0.01 : duration + 0.2, delay: prefersReduced ? 0 : delay, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
