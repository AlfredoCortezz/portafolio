"use client";

import { MapPin, Calendar, Trophy, Gamepad2, UtensilsCrossed, Heart } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProfileImage } from "@/components/ui/ProfileImage";
import { SITE_CONFIG } from "@/lib/constants";

const highlights = [
  {
    icon: Calendar,
    label: "Edad",
    value: "20 años",
  },
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Santa Tecla, La Libertad, El Salvador",
  },
];

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Sobre mí"
          title="Conóceme"
          description="Un poco sobre mi trayectoria, pasiones y lo que me impulsa."
        />

        <div className="grid gap-12 lg:grid-cols-3">
          {/* Photo + quick facts */}
          <AnimatedSection direction="left" className="lg:col-span-1">
            <div className="flex flex-col items-center gap-6 lg:items-start">
              {/* Para usar tu foto: coloca la imagen en public/images/profile.jpg */}
              <ProfileImage src="/images/profile.jpg" alt={SITE_CONFIG.name} size="lg" />

              <div className="flex flex-col gap-3">
                {highlights.map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10">
                      <item.icon className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500">{item.label}</p>
                      <p className="text-sm font-medium text-neutral-300">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Bio text */}
          <AnimatedSection direction="up" className="lg:col-span-2">
            <div className="space-y-6">
              <div className="rounded-2xl border border-neutral-800 bg-surface-raised p-6 lg:p-8">
                <p className="text-lg leading-relaxed text-neutral-300">
                  Estudiante de{" "}
                  <span className="font-medium text-white">
                    Ingeniería en Ciencias de la Computación y Ciencias
                    Integradas
                  </span>{" "}
                  en{" "}
                  <span className="font-medium text-accent">Key Institute</span>,
                  donde forma parte de la{" "}
                  <span className="font-medium text-white">
                    primera promoción
                  </span>{" "}
                  en graduarse de la universidad. Uno de{" "}
                  <span className="font-medium text-white">
                    12 estudiantes becados al 100%
                  </span>{" "}
                  por su excelencia académica y potencial.
                </p>

                <p className="mt-4 text-neutral-400">
                  Con experiencia práctica en desarrollo Full Stack, análisis de
                  datos y soporte TI, busca constantemente aprender y construir
                  soluciones escalables que generen impacto real.
                </p>
              </div>

              {/* Interests */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-neutral-800 bg-surface-raised p-5">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500/10">
                      <Trophy className="h-4 w-4 text-orange-500" />
                    </div>
                    <h3 className="font-medium text-white">Baloncesto</h3>
                  </div>
                  <p className="text-sm text-neutral-400">
                    Jugador destacado en la Federación Salvadoreña de
                    Baloncesto. El deporte me ha enseñado disciplina,
                    trabajo en equipo y resiliencia.
                  </p>
                </div>

                <div className="rounded-xl border border-neutral-800 bg-surface-raised p-5">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/10">
                      <Gamepad2 className="h-4 w-4 text-purple-500" />
                    </div>
                    <h3 className="font-medium text-white">Gaming & Tech</h3>
                  </div>
                  <p className="text-sm text-neutral-400">
                    La tecnología y el gaming son mi motor personal. Me
                    apasiona explorar nuevas herramientas y frameworks para
                    construir experiencias digitales.
                  </p>
                </div>

                <div className="rounded-xl border border-neutral-800 bg-surface-raised p-5">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-yellow-500/10">
                      <UtensilsCrossed className="h-4 w-4 text-yellow-500" />
                    </div>
                    <h3 className="font-medium text-white">Amante de la Comida</h3>
                  </div>
                  <p className="text-sm text-neutral-400">
                    Disfruto explorar nuevos sabores y culturas a través de
                    la comida. Creo que compartir un buen plato es una de
                    las mejores formas de conectar con los demás.
                  </p>
                </div>

                <div className="rounded-xl border border-neutral-800 bg-surface-raised p-5">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/10">
                      <Heart className="h-4 w-4 text-red-500" />
                    </div>
                    <h3 className="font-medium text-white">Amor a la Familia</h3>
                  </div>
                  <p className="text-sm text-neutral-400">
                    Mi familia es mi motor. El apoyo incondicional de los
                    míos es lo que me impulsa a dar lo mejor de mí cada día
                    y a nunca rendirme.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
