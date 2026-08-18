export type ReferenceProject = {
  id: string;
  title: string;
  category: string;
  description: string;
  beforeLabel: string;
  afterLabel: string;
  beforeSeed: number;
  afterSeed: number;
  beforeTone: "ink" | "kalk" | "salbei" | "terracotta";
  afterTone: "ink" | "kalk" | "salbei" | "terracotta";
};

/**
 * Demo-Referenzen bis die echten Mancuso-Projektfotos eingesetzt werden.
 * Die Struktur bleibt bestehen, wenn später echte Vorher-/Nachher-Bilder
 * über eine imageUrl oder ein CMS geladen werden.
 */
export const referenceProjects: ReferenceProject[] = [
  {
    id: "wohnzimmer",
    title: "Wohnzimmer",
    category: "Innenanstrich · Farbgestaltung",
    description: "Ein ruhiger, klarer Raum mit einer Oberfläche, die den Alltag trägt.",
    beforeLabel: "Vorher · unruhige Wandfläche",
    afterLabel: "Nachher · abgestimmte Farbwelt",
    beforeSeed: 9,
    afterSeed: 10,
    beforeTone: "ink",
    afterTone: "kalk",
  },
  {
    id: "badezimmer",
    title: "Badezimmer",
    category: "Sanierung · Feuchtraum",
    description: "Saubere Details und eine robuste Oberfläche für einen Raum mit besonderer Belastung.",
    beforeLabel: "Vorher · sanierungsbedürftig",
    afterLabel: "Nachher · klar und geschützt",
    beforeSeed: 11,
    afterSeed: 12,
    beforeTone: "ink",
    afterTone: "salbei",
  },
  {
    id: "fassade",
    title: "Fassade",
    category: "Außenanstrich · Werterhalt",
    description: "Ein langlebiger Anstrich, der das Gebäude schützt und wieder Präsenz schafft.",
    beforeLabel: "Vorher · verwitterte Fassade",
    afterLabel: "Nachher · geschützter Auftritt",
    beforeSeed: 13,
    afterSeed: 14,
    beforeTone: "ink",
    afterTone: "terracotta",
  },
];
