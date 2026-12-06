import type { ComponentProps, ElementType } from "react";
import { cn } from "@/lib/utils";

type CardProps<T extends ElementType> = {
  as?: T;
  /** Activa el brillo que sigue al cursor (ver SpotlightEffect). */
  glow?: boolean;
} & Omit<ComponentProps<T>, "as">;

export function Card<T extends ElementType = "div">({ as, glow = true, className, ...props }: CardProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag
      data-spotlight={glow ? "" : undefined}
      className={cn("glass rounded-3xl p-6 sm:p-8 shadow-[0_1px_0_0_var(--line)_inset]", className)}
      {...props}
    />
  );
}
