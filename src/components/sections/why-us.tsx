import { principles } from "@/data/principles";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";

export function WhyUs() {
  return (
    <section className="bg-canvas py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Warum Mancuso" title="Worauf es bei uns ankommt" />

        <div className="mt-16 grid grid-cols-1 gap-x-10 border-t border-stone sm:grid-cols-2">
          {principles.map((principle, index) => (
            <Reveal
              key={principle.title}
              delay={index * 0.08}
              className="flex gap-6 border-b border-stone py-10"
            >
              <span className="font-editorial text-3xl italic text-pigment">
                {String(principle.index).padStart(2, "0")}
              </span>
              <div>
                <p className="font-editorial text-xl text-ink">{principle.title}</p>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{principle.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
