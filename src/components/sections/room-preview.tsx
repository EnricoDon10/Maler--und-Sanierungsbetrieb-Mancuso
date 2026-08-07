"use client";

import { useReducedMotion as useMotionReducedMotion } from "motion/react";
import type { ColorWorld } from "@/data/color-worlds";
import { cn } from "@/lib/utils";

const BRASS = "var(--color-brass)";
const WOOD_FLOOR = "#c9ad84";
const SKY_GLASS = "#dfe8ea";
const PLANT_LEAF = "#4f6a4f";
const PLANT_POT = "#8a5a3f";

type RoomPreviewProps = {
  world: ColorWorld;
  className?: string;
};

/**
 * Signature-Element „Farbwelten": ein illustriertes Beispielwohnzimmer, dessen
 * Wandfarbe und Möbelfarbe live auf die gewählte Farbwelt reagieren — mit
 * weichem Farbübergang statt Bildwechsel. Struktur (Fenster, Boden, Pflanze)
 * bleibt konstant, damit der Raum als derselbe Raum erkennbar bleibt.
 *
 * Bewusst mit reinen CSS-`transition`s statt Motion-`animate` umgesetzt: für
 * reine Farbübergänge auf vielen SVG-Elementen ist das robuster (keine
 * Abhängigkeit von Motions SVG-Attribut-Interpolation) und genauso smooth.
 */
export function RoomPreview({ world, className }: RoomPreviewProps) {
  const prefersReduced = useMotionReducedMotion();
  const colorTransition = prefersReduced ? "none" : "fill 0.6s cubic-bezier(0.4,0,0.2,1), stroke 0.6s cubic-bezier(0.4,0,0.2,1)";
  const wallStyle = { fill: world.hex, transition: colorTransition };
  const inkStyle = { fill: world.ink, transition: colorTransition };
  const inkStroke = { stroke: world.ink, transition: colorTransition };

  return (
    <div className={cn("relative isolate overflow-hidden", className)} role="img" aria-label={`Beispielwohnzimmer, gestaltet in ${world.name}`}>
      <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        {/* Wand */}
        <rect x={0} y={0} width={400} height={232} style={wallStyle} />

        {/* Fußleiste */}
        <rect x={0} y={228} width={400} height={4} style={inkStyle} opacity={0.18} />

        {/* Boden */}
        <rect x={0} y={232} width={400} height={68} fill={WOOD_FLOOR} />
        {[60, 130, 200, 270, 340].map((x) => (
          <line key={x} x1={x} y1={232} x2={x - 18} y2={300} stroke="#00000014" strokeWidth={1} />
        ))}

        {/* Teppich — greift die Wandfarbe gedämpft am Boden auf */}
        <ellipse cx={190} cy={272} rx={130} ry={17} style={{ ...wallStyle, opacity: 0.28 }} />

        {/* Fenster */}
        <rect x={266} y={38} width={100} height={118} fill={SKY_GLASS} style={inkStroke} strokeOpacity={0.7} strokeWidth={4} />
        <line x1={316} y1={38} x2={316} y2={156} style={inkStroke} strokeOpacity={0.7} strokeWidth={3} />
        <line x1={266} y1={97} x2={366} y2={97} style={inkStroke} strokeOpacity={0.7} strokeWidth={3} />
        <rect x={260} y={154} width={112} height={7} style={inkStyle} opacity={0.55} />

        {/* Wandbild */}
        <rect x={58} y={64} width={64} height={44} fill="none" style={inkStroke} strokeOpacity={0.6} strokeWidth={3} />
        <rect x={64} y={70} width={52} height={32} fill={BRASS} opacity={0.85} />

        {/* Sofa */}
        <rect x={26} y={188} width={176} height={22} rx={10} style={inkStyle} />
        <rect x={26} y={162} width={176} height={42} rx={14} style={inkStyle} />
        <rect x={16} y={172} width={24} height={64} rx={11} style={{ ...inkStyle, opacity: 0.92 }} />
        <rect x={188} y={172} width={24} height={64} rx={11} style={{ ...inkStyle, opacity: 0.92 }} />
        {[36, 60].map((x) => (
          <rect key={x} x={x} y={232} width={6} height={12} style={{ ...inkStyle, opacity: 0.5 }} />
        ))}
        {[168, 192].map((x) => (
          <rect key={x} x={x} y={232} width={6} height={12} style={{ ...inkStyle, opacity: 0.5 }} />
        ))}

        {/* Kissen */}
        <rect x={44} y={178} width={30} height={28} rx={5} fill={BRASS} transform="rotate(-6 59 192)" />
        <rect x={150} y={180} width={30} height={28} rx={5} fill={BRASS} opacity={0.8} transform="rotate(5 165 194)" />

        {/* Couchtisch */}
        <rect x={80} y={252} width={84} height={7} rx={2} style={{ ...inkStyle, opacity: 0.75 }} />
        <rect x={86} y={259} width={4} height={16} style={{ ...inkStyle, opacity: 0.5 }} />
        <rect x={152} y={259} width={4} height={16} style={{ ...inkStyle, opacity: 0.5 }} />

        {/* Stehlampe */}
        <line x1={238} y1={132} x2={238} y2={226} style={inkStroke} strokeOpacity={0.6} strokeWidth={2} />
        <path d="M220 132 L256 132 L246 108 L230 108 Z" fill={BRASS} />
        <ellipse cx={238} cy={227} rx={12} ry={3} style={{ ...inkStyle, opacity: 0.4 }} />

        {/* Pflanze */}
        <path d="M348 246 L372 246 L367 226 L353 226 Z" fill={PLANT_POT} />
        <path
          d="M360 226 C348 210 340 188 360 168 C362 192 366 200 372 210 C382 190 388 182 398 178 C392 202 384 214 372 222 C376 200 372 196 366 190 C368 208 366 218 360 226 Z"
          fill={PLANT_LEAF}
        />
      </svg>
    </div>
  );
}
