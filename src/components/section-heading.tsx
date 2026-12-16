import { Reveal, SplitWords } from "./motion-primitives";

export function SectionHeading({
  index,
  label,
  title,
  intro,
  id,
}: {
  index: string;
  label: string;
  title: string;
  intro?: string;
  id: string;
}) {
  return (
    <header className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12 md:items-end">
      <div className="md:col-span-8">
        <Reveal>
          <p className="label mb-5 flex items-center gap-3">
            <span className="text-signal-ink">{index}</span>
            <span aria-hidden className="h-px w-10 bg-line-2" />
            {label}
          </p>
        </Reveal>
        <h2 id={id} className="font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.98] tracking-[-0.01em] text-ink">
          <SplitWords text={title} />
        </h2>
      </div>
      {intro ? (
        <Reveal delay={0.15} className="md:col-span-4">
          <p className="max-w-md text-pretty text-base leading-relaxed text-ink-2">{intro}</p>
        </Reveal>
      ) : null}
    </header>
  );
}
