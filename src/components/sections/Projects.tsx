"use client";

import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechBadge } from "@/components/ui/TechBadge";
import { projects } from "@/data/projects";
import { SITE_CONFIG } from "@/lib/constants";

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Proyectos"
          title="Proyectos Destacados"
          description="Una selección de proyectos que demuestran mis habilidades y experiencia."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, index) => (
            <AnimatedSection
              key={project.id}
              delay={index * 0.1}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <div className="group relative flex h-full flex-col rounded-xl border border-neutral-800 bg-surface-raised p-6 transition-all hover:border-neutral-700 hover:bg-surface-overlay">
                {/* Image placeholder — replace with real mockup when available */}
                {project.image ? (
                  <div className="mb-4 aspect-video overflow-hidden rounded-lg bg-neutral-800">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="mb-4 flex aspect-video items-center justify-center rounded-lg border border-dashed border-neutral-700 bg-neutral-900/50">
                    <span className="text-sm text-neutral-600">
                      Mockup del proyecto
                    </span>
                  </div>
                )}

                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-neutral-500">
                      {project.year}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:text-white"
                        aria-label={`Ver código de ${project.title}`}
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:text-white"
                        aria-label={`Ver demo de ${project.title}`}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-400">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <TechBadge key={tag} name={tag} />
                  ))}
                </div>

                {/* Featured badge */}
                {project.featured && (
                  <div className="absolute right-4 top-4">
                    <span className="rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-xs text-accent">
                      Destacado
                    </span>
                  </div>
                )}
              </div>
            </AnimatedSection>
          ))}

          {/* "Add more" placeholder card */}
          <AnimatedSection delay={projects.length * 0.1}>
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[320px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-neutral-700 bg-transparent p-6 transition-all hover:border-accent/40"
            >
              <ArrowUpRight className="h-8 w-8 text-neutral-600 transition-colors group-hover:text-accent" />
              <p className="mt-3 text-sm font-medium text-neutral-500 transition-colors group-hover:text-neutral-300">
                Ver más en GitHub
              </p>
            </a>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
