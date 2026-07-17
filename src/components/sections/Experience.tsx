"use client";

import { Briefcase } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Experiencia"
          title="Trayectoria Profesional"
          description="Mi recorrido profesional y las empresas donde he aportado valor."
        />

        {/* Vertical timeline */}
        <div className="relative ml-4 border-l-2 border-neutral-800 pl-8 md:ml-0 md:pl-0">
          <div className="relative space-y-12">
            {experiences.map((exp, index) => (
              <AnimatedSection key={exp.id} delay={index * 0.1}>
                <div className="relative grid gap-6 md:grid-cols-[1fr_2fr] md:gap-12">
                  {/* Period */}
                  <div className="flex items-start">
                    <span className="font-mono text-sm text-accent">
                      {exp.period}
                    </span>
                  </div>

                  {/* Content card */}
                  <div className="relative rounded-xl border border-neutral-800 bg-surface-raised p-6 transition-colors hover:border-neutral-700">
                    {/* Timeline dot */}
                    <div className="absolute -left-[41px] top-6 hidden h-3 w-3 rounded-full border-2 border-accent bg-surface md:block" />

                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                        <Briefcase className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">
                          {exp.role}
                        </h3>
                        <p className="text-sm text-neutral-400">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                      {exp.description}
                    </p>

                    {exp.highlights.length > 0 && (
                      <ul className="mt-4 space-y-2">
                        {exp.highlights.map((highlight, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-neutral-400"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent/60" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    )}

                    {exp.technologies && exp.technologies.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-accent/10 px-2 py-1 font-mono text-xs text-accent"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
