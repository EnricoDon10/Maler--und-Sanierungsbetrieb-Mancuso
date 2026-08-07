"use client";

import { motion } from "motion/react";
import { projects } from "@/data/projects";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ArtisticPlaceholder } from "@/components/ui/artistic-placeholder";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <section id="projekte" className="bg-canvas py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Referenzen"
          title="Ausgewählte Projekte"
          description="Eine Auswahl typischer Aufgabenstellungen — von der Altbauwohnung bis zur Gewerbefläche."
        />
      </Container>

      <div className="mt-16 flex flex-col gap-24 sm:gap-32">
        {projects.map((project, index) => (
          <Reveal key={project.id} y={32}>
            <Container bleed>
              <div className="grid grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-4 lg:px-12">
                <div className={cn("lg:col-span-8", project.align === "right" ? "lg:order-2" : "lg:order-1")}>
                  <motion.div
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <ArtisticPlaceholder
                      tone={project.tone}
                      seed={index + 2}
                      label={project.title}
                      className={cn("w-full", index % 2 === 0 ? "aspect-[16/10]" : "aspect-[16/11]")}
                      grain={false}
                    />
                  </motion.div>
                </div>

                <div className={cn("lg:col-span-4", project.align === "right" ? "lg:order-1" : "lg:order-2")}>
                  <div className="flex items-center gap-3">
                    <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-pigment">
                      {project.category}
                    </p>
                    <DemoBadge>Beispielprojekt</DemoBadge>
                  </div>
                  <h3 className="mt-4 font-editorial text-2xl leading-tight text-ink sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm uppercase tracking-[0.08em] text-muted">{project.type}</p>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">{project.description}</p>
                </div>
              </div>
            </Container>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
