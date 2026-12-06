import {
  Activity,
  ChartColumnBig,
  CheckCircle2,
  Code2,
  FileSpreadsheet,
  Gauge,
  Layers,
  Lock,
  Radio,
  WifiOff,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { freelance, type FreelanceProject, type HighlightIcon } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { TechChip } from "./TechChip";
import { Badge } from "./ui/Badge";

const highlightIcons: Record<HighlightIcon, LucideIcon> = {
  layers: Layers,
  wifiOff: WifiOff,
  gauge: Gauge,
  radio: Radio,
  code: Code2,
  workflow: Workflow,
  chart: ChartColumnBig,
  sheet: FileSpreadsheet,
};

export function FreelanceProjects() {
  return (
    <section id="proyectos" aria-labelledby="proyectos-title" className="relative py-20 sm:py-28">
      {/* Halo de acento para destacar la sección */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 -z-10 mx-auto h-[640px] max-w-5xl opacity-70"
        style={{ background: "radial-gradient(closest-side, var(--glow), transparent 85%)" }}
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="proyectos"
          eyebrow="Proyectos freelance"
          title="Productos SaaS que construyo hoy."
          description="Dos plataformas en producción donde llevo la arquitectura y la ejecución de punta a punta."
        />
        <div className="flex flex-col gap-8 sm:gap-10">
          {freelance.map((project, i) => (
            <Reveal key={project.id} as="article" delay={0.05}>
              <ProjectCard project={project} reverse={i % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, reverse }: { project: FreelanceProject; reverse: boolean }) {
  const titleId = `project-${project.id}`;
  return (
    <div
      aria-labelledby={titleId}
      role="group"
      data-spotlight=""
      className="glass border-animated rounded-[2rem] border-transparent p-2 shadow-[0_30px_80px_-40px_var(--accent)]"
    >
      <div className={cn("grid items-stretch gap-2 lg:grid-cols-2", reverse && "lg:[&>*:first-child]:order-2")}>
        <div className="flex flex-col p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="success">
              <span className="size-1.5 animate-pulse-dot rounded-full bg-success" aria-hidden="true" />
              {project.status}
            </Badge>
            <Badge>{project.period}</Badge>
          </div>
          <h3 id={titleId} className="mt-6 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            {project.name}
          </h3>
          <p className="mt-1 font-mono text-sm text-accent">{project.role}</p>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-muted">{project.summary}</p>

          <ul className="mt-7 space-y-3.5">
            {project.highlights.map((h) => {
              const Icon = highlightIcons[h.icon];
              return (
                <li key={h.text} className="flex gap-3.5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="pt-1 leading-relaxed text-fg/90">{h.text}</span>
                </li>
              );
            })}
          </ul>

          <ul className="mt-auto flex flex-wrap gap-2 pt-8" aria-label={`Stack de ${project.name}`}>
            {project.stack.map((t) => (
              <li key={t.name}>
                <TechChip tech={t} />
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-h-[300px] overflow-hidden rounded-[1.6rem] border border-line bg-surface-strong/80 sm:min-h-[380px]">
          <div aria-hidden="true" className="bg-grid absolute inset-0 [mask-image:none] opacity-70" />
          {project.mockup === "anka" ? <AnkaMockup /> : <IcebergMockup />}
        </div>
      </div>
    </div>
  );
}

/* ---------- Mockups decorativos (sin imágenes: ligeros y adaptados al tema) ---------- */

function WindowBar({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
      <span className="size-2 rounded-full bg-line-strong" />
      <span className="size-2 rounded-full bg-line-strong" />
      <span className="size-2 rounded-full bg-line-strong" />
      <span className="ml-2 font-mono text-[10px] text-subtle">{title}</span>
    </div>
  );
}

function AnkaMockup() {
  const fleet = [
    { name: "Excavadora CAT 320", hours: 72, state: "Operativa" },
    { name: "Cargador 950GC", hours: 45, state: "En OT" },
    { name: "Rodillo CS54B", hours: 88, state: "Operativa" },
  ];
  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center p-5 sm:p-8">
      <div className="relative w-full max-w-md">
        <div className="glass rounded-2xl text-[11px] shadow-2xl">
          <WindowBar title="anka.app / flota" />
          <div className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-semibold text-fg">Activos · Tenant Norte</span>
              <span className="flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 font-mono text-[9px] text-success">
                <Activity className="size-3" /> live
              </span>
            </div>
            <ul className="space-y-2">
              {fleet.map((f) => (
                <li key={f.name} className="rounded-lg border border-line bg-surface p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-fg">{f.name}</span>
                    <span className={cn("font-mono text-[9px]", f.state === "En OT" ? "text-accent-2" : "text-success")}>
                      {f.state}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <Gauge className="size-3 text-subtle" />
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                      <div className="bg-gradient-accent h-full rounded-full" style={{ width: `${f.hours}%` }} />
                    </div>
                    <span className="font-mono text-[9px] text-subtle">{f.hours * 31} h</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* Teléfono: inspección offline */}
        <div className="glass absolute -right-2 -bottom-8 w-[42%] rounded-[1.4rem] border-line-strong p-2 text-[9px] shadow-2xl sm:-right-6">
          <div className="rounded-[1rem] bg-surface-strong p-2.5">
            <div className="mb-2 flex items-center justify-between text-subtle">
              <span className="font-mono">Inspección</span>
              <WifiOff className="size-3" />
            </div>
            {["Frenos", "Luces", "Hidráulico"].map((c) => (
              <div key={c} className="mb-1.5 flex items-center gap-1.5 text-fg">
                <CheckCircle2 className="size-3 text-success" /> {c}
              </div>
            ))}
            <div className="mt-2 flex items-center gap-1.5 rounded-md bg-danger/15 px-1.5 py-1 text-danger">
              <Lock className="size-3" /> Bloqueo activo
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IcebergMockup() {
  const bars = [38, 62, 48, 80, 56, 70, 92];
  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center p-5 sm:p-8">
      <div className="relative w-full max-w-md">
        <div className="glass rounded-2xl text-[11px] shadow-2xl">
          <WindowBar title="iceberg.app / reportes" />
          <div className="grid grid-cols-3 gap-2 p-4">
            {[
              ["Pacientes", "1 284"],
              ["Cuestionarios", "36"],
              ["Completados", "94 %"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg border border-line bg-surface p-2.5">
                <p className="text-[9px] text-subtle">{k}</p>
                <p className="mt-1 text-sm font-semibold text-fg">{v}</p>
              </div>
            ))}
            <div className="col-span-3 rounded-lg border border-line bg-surface p-3">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-fg">Puntaje por dimensión</span>
                <span className="font-mono text-[9px] text-subtle">últimos 7 días</span>
              </div>
              <div className="flex h-24 items-end gap-2">
                {bars.map((h, i) => (
                  <div
                    key={i}
                    className="bg-gradient-accent flex-1 rounded-t-md opacity-90"
                    style={{ height: `${h}%`, opacity: 0.45 + i * 0.08 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="glass absolute -bottom-6 -left-2 flex items-center gap-2 rounded-xl border-line-strong px-3 py-2.5 text-[10px] shadow-2xl sm:-left-6">
          <span className="grid size-7 place-items-center rounded-md bg-[#21a366]/15 text-[#21a366]">
            <FileSpreadsheet className="size-4" />
          </span>
          <div>
            <p className="font-semibold text-fg">resultados_consolidados.xlsx</p>
            <p className="text-subtle">Exportado automáticamente</p>
          </div>
        </div>
      </div>
    </div>
  );
}
