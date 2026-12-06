import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { controlClasses } from "./Field";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(controlClasses, "h-12", className)} {...props} />;
}
