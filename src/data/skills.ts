import { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    name: "Lenguajes",
    icon: "Code",
    skills: ["Python", "TypeScript", "JavaScript", "Java", "C++", "SQL"],
  },
  {
    name: "Frontend",
    icon: "Layout",
    skills: ["React", "Next.js", "TailwindCSS", "HTML/CSS", "Framer Motion"],
  },
  {
    name: "Backend",
    icon: "Server",
    skills: ["NestJS", "Spring Boot", "Prisma ORM", "REST APIs", "Node.js"],
  },
  {
    name: "Bases de datos",
    icon: "Database",
    skills: ["SQLite", "Azure SQL", "PostgreSQL"],
  },
  {
    name: "Herramientas",
    icon: "Wrench",
    skills: [
      "Git/GitHub",
      "Docker",
      "Postman",
      "VS Code",
      "Power BI",
      "MATLAB",
      "SolidWorks",
      "LaTeX",
    ],
  },
  {
    name: "IA & Dev Moderno",
    icon: "Sparkles",
    skills: ["Claude Code", "Antigravity IDE", "GitHub Copilot"],
  },
];
