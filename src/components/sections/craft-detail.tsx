import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ArtisticPlaceholder, type PlaceholderTone } from "@/components/ui/artistic-placeholder";
import { Reveal } from "@/components/motion/reveal";

const details: { label: string; tone: PlaceholderTone; span: string }[] = [
  { label: "Saubere Kantenführung an der Deckenanschluss­linie", tone: "paper", span: "lg:col-span-5 lg:row-span-2" },
  { label: "Spachtelstruktur vor dem Anstrich", tone: "stone", span: "lg:col-span-4" },
  { label: "Materialauswahl: Farbe, Pinsel, Werkzeug", tone: "ink", span: "lg:col-span-3" },
  { label: "Feine Linienführung an der Fensterlaibung", tone: "terracotta", span: "lg:col-span-4" },
  { label: "Oberflächenprüfung vor der Abnahme", tone: "salbei", span: "lg:col-span-3" },
];

export function CraftDetail() {
  return (
    <section className="bg-ink py-24 text-paper sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Handwerk"
          title="Das Ergebnis entsteht im Detail."
          description="Makroaufnahmen aus laufenden Projekten — Kanten, Strukturen und Materialien, die man erst aus der Nähe wirklich sieht."
          light
        />

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {details.map((detail, index) => (
            <Reveal key={detail.label} delay={index * 0.06} className={detail.span}>
              <ArtisticPlaceholder
                tone={detail.tone}
                seed={index + 20}
                label={detail.label}
                caption="Detailaufnahme"
                className="aspect-[4/5] w-full"
                grain={false}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
