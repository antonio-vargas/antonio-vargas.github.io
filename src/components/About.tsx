import { GraduationCap } from "lucide-react";
import { about } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Card } from "./ui/Card";

export function About() {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="sobre-mi" eyebrow="Sobre mí" title="Interfaces sólidas, de la idea a producción." />
        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <Card className="h-full">
              <div className="space-y-5 text-lg leading-relaxed text-pretty text-muted">
                {about.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Card>
          </Reveal>
          <div className="grid gap-4">
            <Reveal delay={0.08}>
              <Card className="h-full">
                <div className="bg-gradient-accent mb-5 grid size-11 place-items-center rounded-xl text-white">
                  <GraduationCap aria-hidden="true" className="size-5" />
                </div>
                <p className="font-mono text-xs tracking-wider text-subtle uppercase">Formación</p>
                <p className="mt-2 text-lg font-semibold text-fg">{about.education.degree}</p>
                <p className="mt-1 text-muted">{about.education.school}</p>
              </Card>
            </Reveal>
            <Reveal delay={0.14}>
              <Card className="h-full">
                <dl className="space-y-4">
                  {about.facts.map((f) => (
                    <div key={f.label} className="flex flex-col gap-0.5">
                      <dt className="font-mono text-xs tracking-wider text-subtle uppercase">{f.label}</dt>
                      <dd className="text-fg">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </Card>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
