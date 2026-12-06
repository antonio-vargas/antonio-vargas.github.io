import { Briefcase } from "lucide-react";
import { featuredJob, pastJobs } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { TechChip } from "./TechChip";
import { Badge } from "./ui/Badge";
import { Card } from "./ui/Card";

export function Experience() {
  const job = featuredJob;
  return (
    <section id="experiencia" aria-labelledby="experiencia-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="experiencia"
          eyebrow="Experiencia"
          title="Nueve años llevando productos a producción."
        />

        <Reveal>
          <Card as="article" aria-labelledby="featured-job" className="p-6 sm:p-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 id="featured-job" className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
                  {job.role}
                </h3>
                <p className="mt-1.5 text-lg text-muted">
                  <span className="text-gradient font-semibold">{job.company}</span>
                  {job.via && <span className="text-subtle"> · vía {job.via}</span>}
                </p>
              </div>
              <Badge className="self-start">{job.period}</Badge>
            </div>

            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-pretty text-muted">{job.summary}</p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {job.achievements.map((a) => (
                <li key={a.text} className="flex flex-col gap-2 rounded-2xl border border-line bg-surface-strong/50 p-5">
                  <span className="text-gradient self-start font-mono text-xl font-semibold">{a.metric}</span>
                  <span className="leading-relaxed text-fg/90">{a.text}</span>
                </li>
              ))}
            </ul>

            <ul className="mt-8 flex flex-wrap gap-2" aria-label={`Stack en ${job.company}`}>
              {job.stack.map((t) => (
                <li key={t.name}>
                  <TechChip tech={t} />
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>

        <Reveal className="mt-16">
          <h3 className="mb-8 font-mono text-xs tracking-[0.2em] text-subtle uppercase">Trayectoria anterior</h3>
        </Reveal>
        <ol className="relative ml-2 border-l border-line">
          {pastJobs.map((p, i) => (
            <Reveal as="li" key={p.company} delay={0.05 * i} className="relative pb-10 pl-8 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute top-1 -left-[9px] grid size-[17px] place-items-center rounded-full border border-line-strong bg-bg"
              >
                <span className="bg-gradient-accent size-[7px] rounded-full" />
              </span>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h4 className="text-lg font-semibold text-fg">
                  {p.role} <span className="font-normal text-muted">– {p.company}</span>
                </h4>
                <p className="font-mono text-xs whitespace-nowrap text-subtle">{p.period}</p>
              </div>
              <p className="mt-2 max-w-2xl leading-relaxed text-muted">{p.description}</p>
              <p className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-xs text-subtle">
                <Briefcase aria-hidden="true" className="mr-1 size-3.5" />
                <span className="sr-only">Stack: </span>
                {p.stack.join(" · ")}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
