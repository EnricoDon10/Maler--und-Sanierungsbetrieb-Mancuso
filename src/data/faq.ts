import type { AccordionEntry } from "@/components/ui/accordion";
import { siteConfig } from "@/config/site";

export const faqItems: AccordionEntry[] = [
  {
    question: "Wie läuft eine Anfrage ab?",
    answer:
      "Sie senden uns Ihr Anliegen über das Kontaktformular, per Telefon oder WhatsApp. Wir melden uns zurück, um erste Details zu klären und einen Besichtigungstermin zu vereinbaren.",
  },
  {
    question: "Wie schnell erhalte ich ein Angebot?",
    answer:
      "Nach der Besichtigung vor Ort erstellen wir ein transparentes Angebot mit aufgeschlüsselten Leistungen. Die genaue Dauer hängt vom Umfang des Projekts ab.",
  },
  {
    question: "Welche Arbeiten werden angeboten?",
    answer:
      "Innenanstriche, Fassadengestaltung, Lackierarbeiten, Tapezierarbeiten, Spachteltechniken, Renovierung, Altbausanierung sowie Schimmel- und Untergrundbehandlung.",
  },
  {
    question: "Können bewohnte Räume renoviert werden?",
    answer:
      "Ja. Wir stimmen die Ausführung mit Ihnen ab, arbeiten abschnittsweise und schützen Böden, Möbel und angrenzende Bereiche konsequent während der gesamten Ausführung.",
  },
  {
    question: "Welche Materialien werden eingesetzt?",
    answer:
      "Die Materialauswahl richtet sich nach Untergrund, Nutzung und gewünschter Optik. Details besprechen wir gemeinsam im Beratungsgespräch.",
  },
  {
    question: "Wie werden Böden und Möbel geschützt?",
    answer:
      "Vor Beginn der Arbeiten werden Böden, Mobiliar und angrenzende Flächen fachgerecht abgedeckt und, wo nötig, temporär versetzt.",
  },
  {
    question: "Welche Regionen werden bedient?",
    answer: `Wir sind für Sie in ${siteConfig.serviceArea} tätig. Bei Fragen zu Ihrem konkreten Standort sprechen Sie uns gerne direkt telefonisch oder über das Kontaktformular an.`,
  },
  {
    question: "Wie erfolgt die Terminplanung bei größeren Projekten?",
    answer:
      "Bei umfangreicheren Vorhaben stimmen wir einen verbindlichen Zeitplan mit klaren Meilensteinen ab, den wir während der Ausführung fortlaufend kommunizieren.",
  },
];
