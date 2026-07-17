"use client";

import { useState } from "react";
import { Send, CheckCircle, Github, Linkedin, Mail } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Contact() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 3000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Contacto"
          title="Hablemos"
          description="¿Tienes un proyecto en mente o una oportunidad? Me encantaría escuchar."
          align="center"
        />

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact info */}
          <AnimatedSection direction="left">
            <div className="space-y-6">
              <p className="text-lg text-neutral-400">
                Estoy disponible para discutir nuevos proyectos, oportunidades
                laborales o cualquier idea que quieras compartir.
              </p>

              <div className="space-y-4">
                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl border border-neutral-800 bg-surface-raised p-4 transition-colors hover:border-neutral-700"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                    <Github className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">GitHub</p>
                    <p className="text-xs text-neutral-500">
                      AlfredoCortezz
                    </p>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl border border-neutral-800 bg-surface-raised p-4 transition-colors hover:border-neutral-700"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                    <Linkedin className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">LinkedIn</p>
                    <p className="text-xs text-neutral-500">
                      Alfredo Cortez
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-4 rounded-xl border border-neutral-800 bg-surface-raised p-4 transition-colors hover:border-neutral-700"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                    <Mail className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Email</p>
                    <p className="text-xs text-neutral-500">
                      {SITE_CONFIG.email}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* Contact form */}
          <AnimatedSection direction="right">
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-xl border border-neutral-800 bg-surface-raised p-6"
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium text-neutral-300"
                >
                  Nombre
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-neutral-700 bg-surface-overlay px-4 py-3 text-sm text-white placeholder-neutral-500 transition-colors focus:border-accent focus:outline-none"
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-neutral-300"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-neutral-700 bg-surface-overlay px-4 py-3 text-sm text-white placeholder-neutral-500 transition-colors focus:border-accent focus:outline-none"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-neutral-300"
                >
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full resize-none rounded-lg border border-neutral-700 bg-surface-overlay px-4 py-3 text-sm text-white placeholder-neutral-500 transition-colors focus:border-accent focus:outline-none"
                  placeholder="Cuéntame sobre tu proyecto o idea..."
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className={cn(
                  "flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-colors",
                  status === "success"
                    ? "bg-green-600 text-white"
                    : "bg-accent text-white hover:bg-accent-hover",
                  status === "loading" && "opacity-50 cursor-not-allowed"
                )}
              >
                {status === "loading" ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Enviando...
                  </>
                ) : status === "success" ? (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    Mensaje enviado
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Enviar mensaje
                  </>
                )}
              </button>

              {status === "error" && (
                <p className="text-center text-sm text-red-400">
                  Error al enviar. Intenta de nuevo o contáctame directamente.
                </p>
              )}
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
