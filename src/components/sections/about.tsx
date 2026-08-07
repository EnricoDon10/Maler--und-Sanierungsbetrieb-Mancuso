import { Container } from "@/components/ui/container";
import { ArtisticPlaceholder } from "@/components/ui/artistic-placeholder";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Reveal } from "@/components/motion/reveal";
import { MaskReveal } from "@/components/motion/mask-reveal";

export function About() {
  return (
    <section id="ueber-uns" className="bg-canvas py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <MaskReveal direction="bottom">
              <ArtisticPlaceholder
                tone="ocker"
                seed={15}
                label="Team bei der Arbeit"
                className="aspect-[4/5] w-full sm:aspect-[16/11] lg:aspect-[4/5]"
              />
            </MaskReveal>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <Reveal>
              <div className="mb-4 flex items-center gap-3">
                <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-pigment">
                  Über uns
                </p>
                <DemoBadge>Demo-Text</DemoBadge>
              </div>
              <h2 className="max-w-lg font-editorial text-display-md leading-[1.05] tracking-[-0.02em] text-ink">
                Handwerk, das genau hinschaut.
              </h2>
              <p className="mt-6 max-w-md text-body-lg leading-relaxed text-muted">
                Dieser Text ist ein gut formulierter Platzhalter und wird vor dem Livegang durch eine
                authentische Beschreibung des Betriebs ersetzt. Inhaltlich soll er vermitteln, wie das
                Team arbeitet, welchen Anspruch es an Oberflächen und Kommunikation hat und was
                Kund:innen bei der Zusammenarbeit erwarten können.
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
