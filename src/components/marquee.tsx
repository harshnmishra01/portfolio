import { marquee } from "@/content/site";

/** An endless strip of the tools I use. The duplicate copy is hidden from assistive tech. */
export function Marquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {marquee.map((item) => (
        <li key={item} className="flex items-center gap-8 pr-8 font-display text-3xl italic text-ink-2 sm:text-4xl">
          {item}
          <span aria-hidden className="inline-block h-2 w-2 rotate-45 bg-signal" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Tools I work with" className="marquee overflow-hidden border-y border-line bg-paper-2/70 py-6">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
