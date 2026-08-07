import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";

const RING_RADII = [34, 58, 82];

export function ServiceArea() {
  const cities = siteConfig.serviceAreaCities;

  return (
    <section className="bg-canvas py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Einzugsgebiet"
              title="Wo wir für Sie tätig sind"
              description="Regionale Nähe ist uns wichtig — kurze Wege bedeuten zuverlässige Termine und schnelle Abstimmung vor Ort."
            />

            <ul className="mt-10 flex flex-wrap gap-3">
              {cities.map((city) => (
                <li
                  key={city.name}
                  className="border px-4 py-2 text-sm"
                  style={
                    city.highlight
                      ? { borderColor: "var(--color-pigment)", color: "var(--color-pigment)" }
                      : { borderColor: "var(--color-stone)", color: "var(--color-ink-soft)" }
                  }
                >
                  {city.name}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <div className="relative mx-auto aspect-square w-full max-w-md">
                <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
                  {RING_RADII.map((radius) => (
                    <circle
                      key={radius}
                      cx="100"
                      cy="100"
                      r={radius}
                      fill="none"
                      stroke="var(--color-stone)"
                      strokeWidth="1"
                    />
                  ))}
                  <line x1="100" y1="8" x2="100" y2="192" stroke="var(--color-stone)" strokeWidth="1" />
                  <line x1="8" y1="100" x2="192" y2="100" stroke="var(--color-stone)" strokeWidth="1" />
                  <circle cx="100" cy="100" r="5" fill="var(--color-pigment)" />
                  {cities.slice(1, 6).map((city, index) => {
                    const angle = (index / Math.max(cities.length - 1, 1)) * Math.PI * 2;
                    const radius = RING_RADII[index % RING_RADII.length]!;
                    const x = 100 + radius * Math.cos(angle);
                    const y = 100 + radius * Math.sin(angle);
                    return <circle key={city.name} cx={x} cy={y} r="3" fill="var(--color-ink-soft)" />;
                  })}
                </svg>
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-2 text-[0.6875rem] uppercase tracking-[0.1em] text-muted">
                  Sitz
                </span>
              </div>
              <p className="mt-6 text-center text-xs uppercase tracking-[0.1em] text-muted">
                Abstrakte Darstellung, keine geografisch exakte Karte
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
