import type { PlaceholderTone } from "@/components/ui/artistic-placeholder";

export type Service = {
  index: number;
  title: string;
  description: string;
  tone: PlaceholderTone;
};

export const services: Service[] = [
  {
    index: 1,
    title: "Innenanstriche",
    description:
      "Wände und Decken in Wohn- und Gewerberäumen — von der Untergrundprüfung bis zum finalen, gleichmäßigen Anstrich.",
    tone: "kalk",
  },
  {
    index: 2,
    title: "Fassadengestaltung",
    description:
      "Fassadenanstriche und Beschichtungen, abgestimmt auf Untergrund, Witterung und gewünschte Farbwirkung.",
    tone: "terracotta",
  },
  {
    index: 3,
    title: "Lackierarbeiten",
    description: "Türen, Zargen, Heizkörper und Holzbauteile — sauber vorbereitet und präzise lackiert.",
    tone: "ink",
  },
  {
    index: 4,
    title: "Tapezierarbeiten",
    description: "Von klassischer Rauhfaser bis zu hochwertigen Design- und Vliestapeten, fachgerecht verarbeitet.",
    tone: "stone",
  },
  {
    index: 5,
    title: "Spachteltechniken",
    description: "Glattputz, Q3/Q4-Spachtelungen und dekorative Oberflächen für ruhige, moderne Wandbilder.",
    tone: "paper",
  },
  {
    index: 6,
    title: "Renovierung",
    description: "Komplette Renovierung einzelner Räume oder ganzer Wohnungen — koordiniert und aus einer Hand.",
    tone: "salbei",
  },
  {
    index: 7,
    title: "Altbausanierung",
    description: "Erfahrung im Umgang mit historischer Bausubstanz, unebenen Untergründen und Denkmalauflagen.",
    tone: "ocker",
  },
  {
    index: 8,
    title: "Schimmel- & Untergrundbehandlung",
    description: "Fachgerechte Sanierung befallener Flächen sowie vorbeugende Untergrundbehandlung.",
    tone: "bordeaux",
  },
];
