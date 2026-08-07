"use client";

import { motion, useReducedMotion as useMotionReducedMotion } from "motion/react";
import type { ElementType } from "react";

type TextRevealProps = {
  lines: string[];
  className?: string;
  lineClassName?: string;
  as?: ElementType;
  delay?: number;
  staggerDelay?: number;
};

/**
 * Zeilenweise Headline-Enthüllung: jede Zeile liegt in einem `overflow-hidden`
 * Container und wird per translateY eingeblendet. Kein Buchstaben-Explodieren.
 */
export function TextReveal({
  lines,
  className,
  lineClassName,
  as: Tag = "h1",
  delay = 0,
  staggerDelay = 0.09,
}: TextRevealProps) {
  const prefersReduced = useMotionReducedMotion();

  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <span key={line} className="block overflow-hidden">
          <motion.span
            className={lineClassName}
            style={{ display: "block" }}
            initial={prefersReduced ? { y: 0, opacity: 1 } : { y: "110%", opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
            transition={{
              duration: prefersReduced ? 0.01 : 0.85,
              delay: prefersReduced ? 0 : delay + index * staggerDelay,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
