import { cn } from "@/lib/utils";

interface TechBadgeProps {
  name: string;
  className?: string;
}

export function TechBadge({ name, className }: TechBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-neutral-700/50 bg-neutral-800/50 px-3 py-1.5 font-mono text-xs font-medium text-neutral-300 transition-colors hover:border-accent/40 hover:text-accent",
        className
      )}
    >
      {name}
    </span>
  );
}
