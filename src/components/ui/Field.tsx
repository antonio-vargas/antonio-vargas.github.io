import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Etiqueta + control + mensaje de error accesible. */
export function Field({
  id,
  label,
  optional,
  required,
  error,
  hint,
  children,
  className,
}: {
  id: string;
  label: string;
  optional?: boolean;
  required?: boolean;
  error?: string;
  hint?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-fg">
          {label}
          {required && (
            <span className="text-danger" aria-hidden="true">
              {" "}
              *
            </span>
          )}
          {optional && <span className="font-normal text-subtle"> (opcional)</span>}
        </label>
        {hint}
      </div>
      {children}
      <p id={`${id}-error`} className="min-h-5 text-sm text-danger" aria-live="polite">
        {error}
      </p>
    </div>
  );
}

export const controlClasses =
  "w-full rounded-xl border border-line bg-surface-strong/70 px-4 text-fg placeholder:text-subtle transition-[border-color,box-shadow] duration-200 hover:border-line-strong focus-visible:border-accent focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/20 aria-invalid:border-danger aria-invalid:focus-visible:ring-danger/20";
