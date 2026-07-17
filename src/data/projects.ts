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
  {
    id: "mathbot",
    title: "Mathbot",
    description:
      "Diseño cinemático y modelado paramétrico de trayectorias de robot utilizando MATLAB, con documentación técnica en LaTeX.",
    tags: ["MATLAB", "LaTeX", "Modelado 3D", "Cinemática"],
    year: 2024,
  },
  {
    id: "electroimanes",
    title: "Electroimán — Física Aplicada",
    description:
      "Diseño y construcción de electroimán con cálculos electromagnéticos rigurosos, documentación técnica y demostración práctica.",
    tags: ["Física", "Ingeniería", "Cálculo", "Prototipado"],
    year: 2024,
  },
];
