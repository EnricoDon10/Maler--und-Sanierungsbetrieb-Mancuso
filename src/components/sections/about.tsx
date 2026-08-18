import { Container } from "@/components/ui/container";
import { ArtisticPlaceholder } from "@/components/ui/artistic-placeholder";
import { Reveal } from "@/components/motion/reveal";
import { MaskReveal } from "@/components/motion/mask-reveal";
import { AboutStatsCard } from "./about-stats";

export function About() {
  return (
    <section id="ueber-uns" className="bg-canvas py-24 sm:py-32">
      <Container>
        <p className="mb-6 text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-pigment">Über uns</p>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="relative overflow-hidden lg:col-span-7">
            <MaskReveal direction="bottom">
              <ArtisticPlaceholder
                tone="ocker"
                seed={15}
                label="Unser Team"
                caption="Gruppenbild"
                className="aspect-[4/3] w-full lg:aspect-[16/10]"
              />
            </MaskReveal>
          </div>

          <div className="relative z-10 flex flex-col justify-start lg:col-span-5">
            <Reveal>
              <div className="overflow-hidden lg:-ml-14 lg:-mt-5 lg:overflow-visible xl:-ml-24 xl:w-[calc(100%+5rem)]">
                <AboutStatsCard />
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
