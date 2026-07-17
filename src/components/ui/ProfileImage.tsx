"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProfileImageProps {
  src?: string;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeMap = {
  sm: "h-16 w-16",
  md: "h-24 w-24",
  lg: "h-32 w-32",
  xl: "h-48 w-48 lg:h-56 lg:w-56",
};

/**
 * ProfileImage — Componente reutilizable para fotos de perfil.
 *
 * Para reemplazar la imagen, coloca tu foto en public/images/profile.jpg
 * y cambia el prop `src` a "/images/profile.jpg".
 *
 * Si no hay imagen, muestra un placeholder con iniciales.
 */
export function ProfileImage({
  src,
  alt,
  size = "xl",
  className,
}: ProfileImageProps) {
  const initials = alt
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const sizePx = { sm: 64, md: 96, lg: 128, xl: 208 }[size];

  if (src) {
    return (
      <div className={cn("relative overflow-hidden rounded-full ring-2 ring-accent/20", sizeMap[size], className)}>
        <Image
          src={src}
          alt={alt}
          width={sizePx}
          height={sizePx}
          className="h-full w-full rounded-full object-cover"
          priority
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-gradient-to-br from-accent/20 to-accent/5 ring-2 ring-accent/20",
        sizeMap[size],
        className
      )}
    >
      <span className="text-2xl font-bold text-accent lg:text-3xl">
        {initials}
      </span>
    </div>
  );
}
