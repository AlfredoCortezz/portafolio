"use client";

import { GraduationCap, Award } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/data/education";

export function Education() {
  return (
    <section id="education" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Formación"
          title="Formación y Certificaciones"
          description="Mi trayectoria académica y certificaciones obtenidas."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((edu, index) => (
            <AnimatedSection key={edu.id} delay={index * 0.1}>
              <div className="h-full rounded-xl border border-neutral-800 bg-surface-raised p-6 transition-colors hover:border-neutral-700">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                    <GraduationCap className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-neutral-500">
                      {edu.period}
                    </p>
                  </div>
                </div>

                <h3 className="font-semibold text-white">{edu.degree}</h3>
                <p className="mt-1 text-sm font-medium text-accent">
                  {edu.institution}
                </p>

                {edu.details && (
                  <ul className="mt-4 space-y-2">
                    {edu.details.map((detail, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-neutral-400"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent/60" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                )}

                {edu.highlights && (
                  <div className="mt-4">
                    <div className="mb-2 flex items-center gap-2">
                      <Award className="h-3.5 w-3.5 text-accent/60" />
                      <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                        Certificaciones
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.highlights.map((cert) => (
                        <span
                          key={cert}
                          className="rounded-md bg-accent/10 px-2.5 py-1 text-xs text-accent"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
