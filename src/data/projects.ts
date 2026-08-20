import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "mindmentor",
    title: "MindMentor",
    description:
      "Sitio web institucional para organización empresarial, desarrollado en el programa ¡Supérate! FRECH y presentado en Expo Tech 2024 ante más de 600 asistentes.",
    tags: ["HTML", "CSS", "JavaScript", "Diseño UI"],
    year: 2024,
    featured: true,
  },
  {
    id: "portafolio-digital",
    title: "Portafolio Digital del Estudiante",
    image: "/images/portafolio.png",
    description:
      "Plataforma Full Stack con arquitectura modular, autenticación vía Azure MSAL, CRUDs, DTOs y seeds. Frontend en Next.js/React/TypeScript, backend en NestJS con Prisma ORM y SQLite.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "TailwindCSS",
      "NestJS",
      "Prisma",
      "SQLite",
      "REST API",
      "MSAL",
    ],
    year: 2025,
    featured: true,
  },
];
