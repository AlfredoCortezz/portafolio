"use client";

import {
  Code,
  Layout,
  Server,
  Database,
  Wrench,
  Sparkles,
} from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories } from "@/data/skills";

const iconMap: Record<string, React.ElementType> = {
  Code,
  Layout,
  Server,
  Database,
  Wrench,
  Sparkles,
};

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Stack"
          title="Stack Tecnológico"
          description="Tecnologías, herramientas y frameworks que domino."
          align="center"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.icon] || Code;

            return (
              <AnimatedSection
                key={category.name}
                delay={index * 0.08}
                direction="up"
              >
                <div className="group rounded-xl border border-neutral-800 bg-surface-raised p-6 transition-all hover:border-neutral-700">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 transition-colors group-hover:bg-accent/20">
                      <Icon className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="font-semibold text-white">
                      {category.name}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-neutral-800/50 px-3 py-1.5 font-mono text-xs text-neutral-300 transition-colors hover:bg-accent/10 hover:text-accent"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
