import { Mail } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import type { SocialKind } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function SocialIcon({ kind, className }: { kind: SocialKind; className?: string }) {
  const cls = cn("size-[18px]", className);
  if (kind === "linkedin") return <FaLinkedinIn aria-hidden="true" className={cls} />;
  if (kind === "github") return <SiGithub aria-hidden="true" className={cls} />;
  return <Mail aria-hidden="true" className={cls} strokeWidth={1.8} />;
}
