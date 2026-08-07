import type { PlaceholderTone } from "@/components/ui/artistic-placeholder";

export type Project = {
  id: string;
  category: string;
  type: string;
  title: string;
  description: string;
  tone: PlaceholderTone;
  align: "left" | "right";
};

/**
 * Es liegen für dieses Projekt noch keine echten Referenzfotos vor. Alle
 * Einträge sind ausdrücklich als Beispielprojekt/Symbolbild gekennzeichnet
 * (siehe ProjectCard) und dürfen erst nach Freigabe echter Referenzen ersetzt
 * werden.
 */
export const projects: Project[] = [
  {
    id: "wohnraum",
    category: "Innenanstrich",
    type: "Wohnraum",
    title: "Ruhige Flächen für ein offenes Wohnzimmer",
    description:
      "Durchgängiger Wandanstrich in warmem Weiß, feine Kantenführung an Decke und Fensterlaibungen.",
    tone: "kalk",
    align: "left",
  },
  {
    id: "altbau",
    category: "Renovierung",
    type: "Altbauwohnung",
    title: "Sanierung einer Altbauwohnung mit Stuckdecken",
    description:
      "Untergrundsanierung, Spachtelarbeiten und denkmalgerechter Anstrich unter Erhalt der Stuckelemente.",
    tone: "stone",
    align: "right",
  },
  {
    id: "fassade",
    category: "Fassade",
    type: "Mehrfamilienhaus",
    title: "Fassadenanstrich mit witterungsbeständiger Beschichtung",
    description: "Reinigung, Grundierung und deckender Fassadenanstrich in abgestimmtem Erdton.",
    tone: "terracotta",
    align: "left",
  },
  {
    id: "treppenhaus",
    category: "Gewerbefläche",
    type: "Treppenhaus",
    title: "Treppenhaussanierung in einem Gewerbeobjekt",
    description: "Robuste, pflegeleichte Beschichtung für stark frequentierte Flächen im Erschließungsbereich.",
    tone: "ink",
    align: "right",
  },
  {
    id: "gewerbe",
    category: "Gewerbefläche",
    type: "Büroflächen",
    title: "Neugestaltung von Büroflächen bei laufendem Betrieb",
    description: "Abschnittsweise Ausführung mit Staub- und Geruchsschutz für ungestörten Arbeitsbetrieb.",
    tone: "salbei",
    align: "left",
  },
];
