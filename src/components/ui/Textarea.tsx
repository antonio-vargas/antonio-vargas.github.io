import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { controlClasses } from "./Field";

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(controlClasses, "min-h-36 resize-y py-3 leading-relaxed", className)} {...props} />;
}
