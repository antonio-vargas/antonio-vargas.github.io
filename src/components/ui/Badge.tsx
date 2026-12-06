import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "accent" | "success";

const tones: Record<Tone, string> = {
  neutral: "border-line bg-surface text-muted",
  accent: "border-accent/30 bg-accent/10 text-fg",
  success: "border-success/30 bg-success/10 text-success",
};

export function Badge({ tone = "neutral", className, ...props }: ComponentProps<"span"> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs leading-none",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
