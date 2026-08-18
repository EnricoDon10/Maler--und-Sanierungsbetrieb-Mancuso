export type ColorWorld = {
  id: string;
  index: number;
  name: string;
  hex: string;
  ink: string;
  character: string;
  roomEffect: string;
};

export const colorWorlds: ColorWorld[] = [
  {
    id: "kalk",
    index: 1,
    name: "Kalk",
    hex: "#f2ede0",
    ink: "#2c2a24",
    character: "Zurückhaltend und hell, ein ruhiger Grundton für klare, offene Räume.",
    roomEffect: "Lässt kleine Räume größer wirken und reflektiert Licht gleichmäßig.",
  },
  {
    id: "salbei",
    index: 2,
    name: "Salbei",
    hex: "#7c8a6f",
    ink: "#f2f0e8",
    character: "Gedämpftes Grün mit warmer Untertönung, natürlich und angenehm zurückhaltend.",
    roomEffect: "Wirkt in Wohn- und Schlafräumen ausgleichend und erdet die Raumstimmung.",
  },
  {
    id: "terracotta",
    index: 3,
    name: "Terracotta",
    hex: "#b6603f",
    ink: "#2a1712",
    character: "Warmer, gebrannter Erdton, der an Ziegel, Ton und südliches Licht erinnert.",
    roomEffect: "Setzt gezielte Akzente an einzelnen Wänden und schafft Tiefe im Raum.",
  },
  {
    id: "ultramarin",
    index: 4,
    name: "Ultramarin",
    hex: "#2c4270",
    ink: "#f2f0e8",
    character: "Kräftiges, klares Blau mit starker Präsenz und einer traditionsreichen Pigmentwirkung.",
    roomEffect: "Eignet sich für einzelne Statement-Flächen in Arbeits- oder Empfangsbereichen.",
  },
  {
    id: "ocker",
    index: 5,
    name: "Ocker",
    hex: "#c69a3d",
    ink: "#2a2210",
    character: "Sonniges, erdgebundenes Gelb und eines der ältesten Pigmente überhaupt.",
    roomEffect: "Bringt warmes Licht auch in nordseitig gelegene, sonnenarme Räume.",
  },
];
