"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

const stats = [
  { value: 4, suffix: "Mitarbeitende", label: "Persönlich im Einsatz" },
  { value: 20, suffix: "Jahre Erfahrung", label: "Handwerk mit Geschichte" },
  { value: 250, suffix: "zufriedene Kunden", label: "Persönliche Zusammenarbeit" },
] as const;

export function AboutStatsCard() {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const cardInView = useInView(cardRef, { once: true, amount: 0.35 });

  return (
    <motion.aside
      ref={cardRef}
      aria-label="Mancuso in Zahlen"
      initial={
        prefersReduced
          ? { opacity: 1, x: 0, y: 0, rotate: 0 }
          : { opacity: 0, x: 120, y: 0, rotate: 0 }
      }
      whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{
        delay: prefersReduced ? 0 : 0.25,
        duration: prefersReduced ? 0.01 : 1.55,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="w-full border border-ink/10 bg-paper/95 p-6 shadow-[0_20px_45px_-28px_rgba(21,23,26,0.75)] backdrop-blur-md sm:p-8"
    >
      <div>
        <h3 className="font-body text-xl leading-tight text-ink sm:text-2xl">Mancuso in Zahlen</h3>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
          Als italienisches Familienunternehmen verbinden wir präzises Handwerk mit persönlicher Nähe. Wir arbeiten
          sauber, sprechen offen über jeden Schritt und behandeln jedes Zuhause mit derselben Sorgfalt, die wir auch
          für unsere eigene Familie wählen würden.
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 divide-y divide-stone border-t border-stone pt-2 sm:pt-1 xl:grid-cols-3 xl:divide-x xl:divide-y-0">
        {stats.map((stat, index) => (
          <AnimatedStat key={stat.suffix} {...stat} startAnimation={cardInView} delay={index * 0.16} />
        ))}
      </div>
    </motion.aside>
  );
}

function AnimatedStat({
  value,
  suffix,
  label,
  startAnimation,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  startAnimation: boolean;
  delay: number;
}) {
  const prefersReduced = useReducedMotion();
  const count = useMotionValue(0);
  const roundedCount = useTransform(count, (current) => Math.round(current).toString());

  useEffect(() => {
    if (!startAnimation) return;

    if (prefersReduced) {
      count.set(value);
      return;
    }

    const controls = animate(count, value, {
      duration: 1.85,
      delay,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [count, delay, prefersReduced, startAnimation, value]);

  return (
    <div role="group" aria-label={`${value} ${suffix}`} className="py-4 first:pt-5 last:pb-1 xl:px-2 xl:first:pl-0 xl:last:pr-0">
      <p aria-hidden="true" className="font-body text-3xl leading-none text-ink sm:text-4xl">
        <motion.span>{roundedCount}</motion.span>
      </p>
      <p className="mt-2 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.08em] text-pigment sm:text-sm">{suffix}</p>
      <p className="mt-2 whitespace-nowrap text-sm leading-relaxed text-muted">{label}</p>
    </div>
  );
}
