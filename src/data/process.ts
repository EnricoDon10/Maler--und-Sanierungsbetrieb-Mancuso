export type ProcessStep = {
  index: number;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    index: 1,
    title: "Anfrage",
    description: "Sie schildern Ihr Vorhaben über Formular, Telefon oder WhatsApp — mit ersten Eckdaten zum Objekt.",
  },
  {
    index: 2,
    title: "Beratung",
    description: "Gemeinsame Besichtigung vor Ort, Abstimmung von Umfang, Materialien und Zeitrahmen.",
  },
  {
    index: 3,
    title: "Angebot",
    description: "Sie erhalten ein transparentes, nachvollziehbares Angebot mit klar aufgeschlüsselten Leistungen.",
  },
  {
    index: 4,
    title: "Ausführung",
    description: "Saubere Vorbereitung, geschützte Flächen und Möbel, präzise Ausführung nach Zeitplan.",
  },
  {
    index: 5,
    title: "Abnahme",
    description: "Gemeinsame Begehung des fertigen Ergebnisses und Übergabe des Objekts.",
  },
];
