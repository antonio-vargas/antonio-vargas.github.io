import { Cloud, FlaskConical, LayoutTemplate, Server, type LucideIcon } from "lucide-react";
import { skills, type Tech } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { TechChip } from "./TechChip";
import { TechIcon } from "./TechIcon";
import { Card } from "./ui/Card";

const groupIcons: Record<string, LucideIcon> = {
  frontend: LayoutTemplate,
  testing: FlaskConical,
  backend: Server,
  cloud: Cloud,
};

// Disposición bento: frontend ocupa más espacio.
const spans: Record<string, string> = {
  frontend: "md:col-span-2 md:row-span-2",
  testing: "md:col-span-1",
  backend: "md:col-span-1",
  cloud: "md:col-span-3",
};

export function Skills() {
  const unique = Array.from(
    new Map(skills.flatMap((g) => g.items).map((t) => [t.icon, t] as const)).values(),
  );

  return (
    <section id="habilidades" aria-labelledby="habilidades-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="habilidades"
          eyebrow="Habilidades"
          title="Un stack pensado para escalar."
          description="Herramientas que uso a diario para construir, probar y desplegar productos web."
        />
        <ul className="grid gap-4 md:grid-cols-3">
          {skills.map((group, i) => {
            const Icon = groupIcons[group.id] ?? LayoutTemplate;
            return (
              <Reveal as="li" key={group.id} delay={0.06 * i} className={cn("flex", spans[group.id])}>
                <Card className="flex w-full flex-col">
                  <div className="flex items-start gap-4">
                    <div className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface-strong text-accent">
                      <Icon aria-hidden="true" className="size-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-fg">{group.title}</h3>
                      <p className="mt-1 text-sm text-muted">{group.description}</p>
                    </div>
                  </div>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Tecnologías de ${group.title}`}>
                    {group.items.map((tech) => (
                      <li key={tech.name}>
                        <TechChip tech={tech} />
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            );
          })}
        </ul>
      </div>
      <Marquee items={unique} />
    </section>
  );
}

function Marquee({ items }: { items: Tech[] }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t.name} className="flex items-center gap-2.5 text-subtle">
          <TechIcon name={t.icon} className="size-6" />
          <span className="font-mono text-sm whitespace-nowrap">{t.name}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee-mask group mt-16 overflow-hidden" aria-hidden="true">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
