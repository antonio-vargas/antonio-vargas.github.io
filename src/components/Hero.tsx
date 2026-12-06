import type { ReactNode } from "react";
import { ArrowDownRight, MapPin, Send } from "lucide-react";
import { hero, site, socials } from "@/data/portfolio";
import { Counter } from "./Counter";
import { FadeIn } from "./FadeIn";
import { Reveal } from "./Reveal";
import { SocialIcon } from "./SocialIcon";
import { ButtonLink } from "./ui/Button";
import { Card } from "./ui/Card";

export function Hero() {
  const [firstName, ...rest] = site.name.split(" ");
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-muted backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-pulse-dot rounded-full bg-success" />
            </span>
            Disponible para nuevos proyectos
          </p>

          <p className="font-mono text-sm text-subtle">{hero.greeting}</p>
          <h1
            id="hero-title"
            className="mt-2 text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-balance text-fg sm:text-6xl lg:text-7xl"
          >
            {firstName} <span className="text-gradient">{rest.join(" ")}</span>
          </h1>

          <p className="mt-6 font-mono text-sm leading-relaxed text-fg/90 sm:text-base">{site.title}</p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-subtle">
            <MapPin aria-hidden="true" className="size-4" /> {site.location}
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted">{site.description}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href={`#${hero.primaryCta.target}`} size="lg">
              {hero.primaryCta.label}
              <ArrowDownRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5"
              />
            </ButtonLink>
            <ButtonLink href={`#${hero.secondaryCta.target}`} size="lg" variant="secondary">
              {hero.secondaryCta.label}
              <Send aria-hidden="true" className="size-4" />
            </ButtonLink>
          </div>

          <ul className="mt-8 flex items-center gap-2" aria-label="Redes y contacto">
            {socials.map((s) => (
              <li key={s.kind}>
                <a
                  href={s.href}
                  {...(s.kind !== "email" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={s.kind === "email" ? `Enviar un email a ${s.handle}` : `${s.label} (se abre en otra pestaña)`}
                  className="grid size-11 place-items-center rounded-full border border-line bg-surface text-muted transition-[color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:text-fg"
                >
                  <SocialIcon kind={s.kind} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FadeIn delay={0.15} className="hidden lg:block">
          <CodeCard />
        </FadeIn>
      </div>

      <div className="mx-auto mt-16 max-w-6xl px-5 sm:mt-20 sm:px-8">
        <Reveal>
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {hero.stats.map((stat) => (
              <Card key={stat.label} className="flex flex-col-reverse gap-1 p-6 sm:p-7">
                <dt className="text-sm text-muted">{stat.label}</dt>
                <dd className="text-gradient text-4xl font-semibold tracking-tight sm:text-5xl">
                  <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </dd>
              </Card>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

/** Tarjeta decorativa con "código" que resume el perfil. */
function CodeCard() {
  return (
    <Card className="overflow-hidden p-0 sm:p-0" aria-hidden="true">
      <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-subtle">engineer.ts</span>
      </div>
      <pre className="overflow-x-auto px-6 py-6 font-mono text-[13px] leading-7 text-muted">
        <code>
          <Line><K>const</K> <V>engineer</V> = {"{"}</Line>
          <Line indent>name: <S>&quot;Antonio Vargas&quot;</S>,</Line>
          <Line indent>role: <S>&quot;Full Stack Engineer&quot;</S>,</Line>
          <Line indent>years: <N>9</N>,</Line>
          <Line indent>frontend: [<S>&quot;Vue&quot;</S>, <S>&quot;React&quot;</S>, <S>&quot;Next.js&quot;</S>],</Line>
          <Line indent>backend: [<S>&quot;NestJS&quot;</S>, <S>&quot;PostgreSQL&quot;</S>],</Line>
          <Line indent>cloud: <S>&quot;AWS&quot;</S>,</Line>
          <Line indent>coverage: <S>&quot;80%+&quot;</S>,</Line>
          <Line indent><F>ship</F>: () =&gt; <S>&quot;producción&quot;</S>,</Line>
          <Line>{"}"} <K>satisfies</K> <V>Engineer</V>;</Line>
        </code>
      </pre>
    </Card>
  );
}

const Line = ({ children, indent }: { children: ReactNode; indent?: boolean }) => (
  <span className={indent ? "block pl-6" : "block"}>{children}</span>
);
const K = ({ children }: { children: ReactNode }) => <span className="text-accent-2">{children}</span>;
const V = ({ children }: { children: ReactNode }) => <span className="text-fg">{children}</span>;
const S = ({ children }: { children: ReactNode }) => <span className="text-success">{children}</span>;
const N = ({ children }: { children: ReactNode }) => <span className="text-accent">{children}</span>;
const F = ({ children }: { children: ReactNode }) => <span className="text-accent">{children}</span>;
