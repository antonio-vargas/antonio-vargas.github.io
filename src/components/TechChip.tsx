import type { Tech } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { TechIcon } from "./TechIcon";

export function TechChip({ tech, className }: { tech: Tech; className?: string }) {
  return (
    <span
      className={cn(
        "group/chip inline-flex items-center gap-2 rounded-full border border-line bg-surface-strong/60 px-3 py-1.5 text-sm text-fg transition-[border-color,transform] duration-200 hover:-translate-y-px hover:border-line-strong",
        className,
      )}
    >
      <TechIcon name={tech.icon} className="text-subtle group-hover/chip:text-[var(--brand)]" />
      {tech.name}
    </span>
  );
}
