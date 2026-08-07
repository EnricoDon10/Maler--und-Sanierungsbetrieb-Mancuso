"use client";

import { motion, useReducedMotion as useMotionReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
  as?: "div" | "section" | "li" | "span";
};

/** Section-Reveal: opacity + leichtes translateY beim Eintritt in den Viewport. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  duration = 0.7,
  once = true,
  as = "div",
}: RevealProps) {
  const prefersReduced = useMotionReducedMotion();
  const MotionTag = motion[as];

  const variants: Variants = prefersReduced
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : { hidden: { opacity: 0, y }, visible: { opacity: 1, y: 0 } };

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-10% 0px -10% 0px" }}
      variants={variants}
      transition={{ duration: prefersReduced ? 0.01 : duration, delay: prefersReduced ? 0 : delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
  once?: boolean;
};

/** Container für gestaffelte Kind-Reveals (siehe StaggerItem). */
export function StaggerGroup({ children, className, stagger = 0.08, once = true }: StaggerProps) {
  const prefersReduced = useMotionReducedMotion();

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-10% 0px -10% 0px" }}
      transition={{ staggerChildren: prefersReduced ? 0 : stagger }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  y = 20,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  const prefersReduced = useMotionReducedMotion();

  const variants: Variants = prefersReduced
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
      };

  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}
