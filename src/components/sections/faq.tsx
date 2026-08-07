import { faqItems } from "@/data/faq";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Accordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/motion/reveal";

export function Faq() {
  return (
    <section id="faq" className="bg-canvas py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Häufige Fragen" />
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <Accordion items={faqItems} />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
