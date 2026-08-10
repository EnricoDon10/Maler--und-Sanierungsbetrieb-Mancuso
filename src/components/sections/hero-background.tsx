"use client";

import { motion } from "motion/react";
import Image from "next/image";

type HeroBackgroundProps = {
  prefersReduced: boolean | null;
};

/** A restrained futuristic light field that stays behind the hero content. */
export function HeroBackground({ prefersReduced }: HeroBackgroundProps) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-y-0 right-0 hidden w-full sm:block sm:w-[70%] lg:w-[64%]">
        <Image
          src="/hero-painter.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 64vw, 70vw"
          className="object-cover object-[55%_center] opacity-[0.34] grayscale-[0.2] contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-ink/20 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/20" />
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_28%,rgba(31,77,58,0.24),transparent_28%),radial-gradient(circle_at_76%_82%,rgba(169,128,63,0.12),transparent_28%)]" />
      <div className="absolute inset-0 opacity-[0.09] [background-image:linear-gradient(rgba(248,248,244,0.22)_1px,transparent_1px),linear-gradient(90deg,rgba(248,248,244,0.22)_1px,transparent_1px)] [background-size:4rem_4rem] [mask-image:linear-gradient(90deg,transparent_4%,black_48%,black_100%)]" />

      <motion.div
        className="absolute right-[-16rem] top-[-12rem] size-[38rem] rounded-full border border-[#a9c3aa]/15 sm:right-[-10rem] sm:top-[-15rem] sm:size-[48rem]"
        initial={prefersReduced ? { opacity: 0.8, scale: 1 } : { opacity: 0, scale: 0.94 }}
        animate={prefersReduced ? { opacity: 0.8, scale: 1 } : { opacity: [0.35, 0.72, 0.35], scale: [0.98, 1.02, 0.98] }}
        transition={prefersReduced ? { duration: 0.01 } : { duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-[-10rem] right-[2%] h-[28rem] w-[28rem] rounded-full bg-pigment/20 blur-3xl sm:right-[12%]"
        initial={prefersReduced ? { opacity: 0.7, x: 0 } : { opacity: 0, x: 16 }}
        animate={prefersReduced ? { opacity: 0.7, x: 0 } : { opacity: [0.32, 0.58, 0.32], x: [0, -18, 0] }}
        transition={prefersReduced ? { duration: 0.01 } : { duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute right-[8%] top-[32%] h-px w-[42%] origin-right bg-gradient-to-l from-[#a9c3aa]/60 to-transparent sm:right-[10%] sm:w-[34%]"
        initial={prefersReduced ? { scaleX: 1, opacity: 0.3 } : { scaleX: 0, opacity: 0 }}
        animate={prefersReduced ? { scaleX: 1, opacity: 0.3 } : { scaleX: [0, 1, 1], opacity: [0, 0.35, 0.12] }}
        transition={prefersReduced ? { duration: 0.01 } : { duration: 2.2, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
      />

      <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-ink via-ink/95 to-transparent sm:w-[68%] lg:w-[58%]" />
    </div>
  );
}
