import { Reveal } from "./Reveal";

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mb-12 max-w-2xl sm:mb-16">
      <p className="mb-4 font-mono text-xs tracking-[0.2em] text-accent uppercase">
        <span aria-hidden="true">// </span>
        {eyebrow}
      </p>
      <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight text-balance text-fg sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-5 text-lg leading-relaxed text-pretty text-muted">{description}</p>}
    </Reveal>
  );
}
