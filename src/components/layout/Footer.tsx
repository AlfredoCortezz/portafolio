import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-800/50 bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Branding */}
          <div className="text-center md:text-left">
            <span className="text-lg font-bold text-white">
              Alfredo Cortez<span className="text-accent">.</span>
            </span>
            <p className="mt-1 text-sm text-neutral-500">
              Full Stack Developer
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-700 text-neutral-400 transition-colors hover:border-accent/40 hover:text-accent"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-700 text-neutral-400 transition-colors hover:border-accent/40 hover:text-accent"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-700 text-neutral-400 transition-colors hover:border-accent/40 hover:text-accent"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-neutral-800/50 pt-8 text-sm text-neutral-500 md:flex-row">
          <p>
            &copy; {currentYear} {SITE_CONFIG.shortName}. Todos los derechos
            reservados.
          </p>
          <p className="flex items-center gap-1">
            Hecho con <Heart className="h-3.5 w-3.5 text-red-500" /> y Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
