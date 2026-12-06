import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap select-none transition-[transform,background-color,border-color,color,box-shadow,opacity] duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-accent text-white shadow-[0_8px_30px_-10px_var(--accent)] hover:shadow-[0_10px_40px_-8px_var(--accent-2)] hover:brightness-110 dark:text-white",
  secondary: "glass text-fg hover:border-line-strong hover:bg-surface-strong",
  ghost: "text-muted hover:text-fg hover:bg-surface",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

interface Common {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

export function buttonClasses({ variant = "primary", size = "md", className }: Omit<Common, "children">) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button({ variant, size, className, ...props }: Common & ComponentProps<"button">) {
  return <button className={buttonClasses({ variant, size, className })} {...props} />;
}

/** Enlace interno con aspecto de botón (usa next/link, respeta basePath). */
export function ButtonLink({
  variant,
  size,
  className,
  href,
  ...props
}: Common & Omit<ComponentProps<typeof Link>, "className">) {
  return <Link href={href} className={buttonClasses({ variant, size, className })} {...props} />;
}
