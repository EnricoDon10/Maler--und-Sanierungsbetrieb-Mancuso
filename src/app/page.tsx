import { Hero } from "@/components/sections/hero";
import { PartnerBand } from "@/components/sections/partner-band";
import { Services } from "@/components/sections/services";
import { BeforeAfter } from "@/components/sections/before-after";
import { ColorWorlds } from "@/components/sections/color-worlds";
import { WhyUs } from "@/components/sections/why-us";
import { ProcessStory } from "@/components/sections/process-story";
import { About } from "@/components/sections/about";
import { Reviews } from "@/components/sections/reviews";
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
      <Services />
      <BeforeAfter />
      <PartnerBand />
      <ColorWorlds />
      <WhyUs />
      <ProcessStory />
      <About />
      <Reviews />
      <Contact />
    </>
  );
}
