"use client";

import { useEffect, useRef, useState } from "react";
import { processSteps } from "@/data/process";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export function ProcessStory() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const elements = stepRefs.current.filter((el): el is HTMLDivElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = elements.indexOf(entry.target as HTMLDivElement);
            if (index >= 0) setActiveIndex(index);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const active = processSteps[activeIndex] ?? processSteps[0]!;

  return (
    <section id="ablauf" className="bg-canvas py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="mb-4 text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-pigment">
                Ablauf
              </p>
              <h2 className="font-editorial text-display-md leading-[1.05] tracking-[-0.02em] text-ink">
                Unsere Arbeitsweise
              </h2>

              <ol className="mt-10 hidden flex-col gap-1 lg:flex">
                {processSteps.map((step, index) => (
                  <li key={step.title}>
                    <div
                      className={cn(
                        "flex items-center gap-4 border-l-2 py-3 pl-5 transition-colors duration-300",
                        index === activeIndex ? "border-pigment" : "border-stone",
                      )}
                    >
                      <span
                        className={cn(
                          "font-editorial text-lg italic transition-colors duration-300",
                          index === activeIndex ? "text-pigment" : "text-muted/60",
                        )}
                      >
                        {String(step.index).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "text-sm font-medium transition-colors duration-300",
                          index === activeIndex ? "text-ink" : "text-muted/60",
                        )}
                      >
                        {step.title}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="mt-8 hidden max-w-xs text-sm leading-relaxed text-muted lg:block">
                {active.description}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-col gap-16 lg:gap-0">
              {processSteps.map((step, index) => (
                <div
                  key={step.title}
                  ref={(el) => {
                    stepRefs.current[index] = el;
                  }}
                  className="flex flex-col justify-center gap-4 border-t border-stone py-10 first:border-t-0 lg:min-h-[60vh] lg:border-t-0 lg:py-0"
                >
                  <span className="font-editorial text-6xl italic text-stone sm:text-8xl">
                    {String(step.index).padStart(2, "0")}
                  </span>
                  <h3 className="font-editorial text-3xl text-ink sm:text-4xl">{step.title}</h3>
                  <p className="max-w-md text-base leading-relaxed text-muted lg:hidden">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
