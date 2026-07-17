import type { Metadata } from "next";
import { Providers } from "@/components/layout/Providers";
import { SITE_CONFIG } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.title}`,
    template: `%s — ${SITE_CONFIG.shortName}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Full Stack Developer",
    "Next.js",
    "React",
    "NestJS",
    "TypeScript",
    "Portafolio",
    "Alfredo Cortez",
    "El Salvador",
    "Desarrollador",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.shortName,
  openGraph: {
    type: "website",
    locale: "es_SV",
    url: SITE_CONFIG.url,
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.title}`,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.shortName,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.title}`,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-surface text-neutral-200 antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
