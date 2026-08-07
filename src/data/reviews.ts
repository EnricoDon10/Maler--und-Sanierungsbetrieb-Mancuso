export type Review = {
  author: string;
  rating: number;
  text: string;
};

/**
 * Es liegen noch keine echten Google-Bewertungen vor. Diese Einträge sind
 * ausdrücklich als Demo-Bewertungen gekennzeichnet (siehe ReviewsSection) und
 * dürfen erst nach Freigabe echter Bewertungen durch reale Inhalte ersetzt
 * werden.
 */
export const demoReviews: Review[] = [
  {
    author: "Demo-Bewertung",
    rating: 5,
    text: "Platzhaltertext: Hier erscheint später eine reale Kundenstimme, sobald echte Google-Bewertungen vorliegen.",
  },
  {
    author: "Demo-Bewertung",
    rating: 5,
    text: "Platzhaltertext: Diese Fläche ist für eine echte, freigegebene Bewertung reserviert.",
  },
  {
    author: "Demo-Bewertung",
    rating: 5,
    text: "Platzhaltertext: Noch kein realer Inhalt — Struktur und Design sind bereits vollständig.",
  },
];
