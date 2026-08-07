import { Star } from "lucide-react";
import { demoReviews } from "@/data/reviews";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Reveal } from "@/components/motion/reveal";

export function Reviews() {
  return (
    <section className="bg-canvas py-24 sm:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Bewertungen" title="Was Kund:innen sagen" />
          <DemoBadge>Noch keine echten Google-Bewertungen hinterlegt</DemoBadge>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {demoReviews.map((review, index) => (
            <Reveal key={index} delay={index * 0.08} className="border border-stone bg-paper p-7">
              <div className="flex gap-1 text-pigment" aria-hidden>
                {Array.from({ length: review.rating }).map((_, starIndex) => (
                  <Star key={starIndex} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">{review.text}</p>
              <p className="mt-5 text-sm font-semibold text-ink">{review.author}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
