import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";

const markers = [
  { title: "Festes Team", description: "Ein fester Ansprechpartner begleitet Ihr Projekt von Anfang bis Abnahme." },
  { title: "Geschützte Flächen", description: "Böden, Möbel und angrenzende Bauteile werden konsequent abgedeckt." },
  { title: "Transparente Angebote", description: "Nachvollziehbare Kalkulation ohne versteckte Positionen." },
];

export function TrustStatement() {
  return (
    <section className="bg-canvas py-24 sm:py-32">
      <Container>
        <Reveal>
          <p className="max-w-4xl font-editorial text-display-lg leading-[1.05] tracking-[-0.02em] text-ink text-balance">
            Gute Oberflächen beginnen{" "}
            <span className="italic text-pigment">lange vor</span> dem ersten Anstrich.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-xl text-body-lg leading-relaxed text-muted">
            Untergrundprüfung, Abdeckung, Materialwahl — das Ergebnis entscheidet sich in der
            Vorbereitung. Deshalb behandeln wir jeden Schritt mit derselben Sorgfalt wie den
            sichtbaren Anstrich selbst.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-stone pt-12 sm:grid-cols-3">
          {markers.map((marker, index) => (
            <Reveal key={marker.title} delay={0.1 + index * 0.08}>
              <p className="font-editorial text-xl text-ink">{marker.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{marker.description}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
