import { ArrowUpRight, MapPin } from "lucide-react";
import { contact, site, socials } from "@/data/portfolio";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SocialIcon } from "./SocialIcon";
import { Card } from "./ui/Card";

export function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="contacto" eyebrow="Contacto" title={contact.title} description={contact.intro} />
        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <Card glow={false} className="h-full">
              <ContactForm />
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="flex h-full flex-col">
              <h3 className="text-lg font-semibold text-fg">Otras formas de contacto</h3>
              <p className="mt-2 text-sm text-muted">{contact.availability}</p>
              <ul className="mt-6 space-y-2">
                {socials.map((s) => (
                  <li key={s.kind}>
                    <a
                      href={s.href}
                      {...(s.kind !== "email" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-3.5 rounded-2xl border border-transparent p-3 transition-colors hover:border-line hover:bg-surface-strong/60"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-surface-strong text-fg">
                        <SocialIcon kind={s.kind} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-fg">{s.label}</span>
                        <span className="block truncate font-mono text-xs text-subtle">{s.handle}</span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                      />
                      {s.kind !== "email" && <span className="sr-only">(se abre en otra pestaña)</span>}
                    </a>
                  </li>
                ))}
                <li className="flex items-center gap-3.5 p-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-surface-strong text-fg">
                    <MapPin aria-hidden="true" className="size-[18px]" />
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-fg">Ubicación</span>
                    <span className="block font-mono text-xs text-subtle">{site.location} · GMT-5</span>
                  </span>
                </li>
              </ul>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
