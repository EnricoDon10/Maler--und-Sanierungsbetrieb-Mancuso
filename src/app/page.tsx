import { Hero } from "@/components/sections/hero";
import { TrustStatement } from "@/components/sections/trust-statement";
import { Services } from "@/components/sections/services";
import { BeforeAfter } from "@/components/sections/before-after";
import { ColorWorlds } from "@/components/sections/color-worlds";
import { WhyUs } from "@/components/sections/why-us";
import { ProcessStory } from "@/components/sections/process-story";
import { About } from "@/components/sections/about";
import { Reviews } from "@/components/sections/reviews";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { buildLocalBusinessSchema } from "@/lib/structured-data";

export default function HomePage() {
  const schema = buildLocalBusinessSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Hero />
      <TrustStatement />
      <Services />
      <BeforeAfter />
      <ColorWorlds />
      <WhyUs />
      <ProcessStory />
      <About />
      <Reviews />
      <Faq />
      <Contact />
    </>
  );
}
