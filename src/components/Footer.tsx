import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { site, socials } from "@/data/portfolio";
import { SocialIcon } from "./SocialIcon";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <p className="text-center text-sm text-subtle sm:text-left">
          © {year} {site.name} · Hecho con Next.js
        </p>
        <div className="flex items-center gap-2">
          <ul className="flex items-center gap-1" aria-label="Redes sociales">
            {socials.map((s) => (
              <li key={s.kind}>
                <a
                  href={s.href}
                  {...(s.kind !== "email" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-full text-subtle transition-colors hover:bg-surface hover:text-fg"
                >
                  <SocialIcon kind={s.kind} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
          <Link
            href="#inicio"
            aria-label="Volver arriba"
            className="ml-2 grid size-10 place-items-center rounded-full border border-line bg-surface text-muted transition-[color,transform] hover:-translate-y-0.5 hover:text-fg"
          >
            <ArrowUp aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
