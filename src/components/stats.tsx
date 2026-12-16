"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/content/site";
import { Reveal } from "./motion-primitives";

const fmt = new Intl.NumberFormat("en-US");

/** Renders the final number on the server, then counts up from zero the first time it is seen. */
function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);
  const armed = useRef(false);

  useEffect(() => {
    if (reduce || armed.current) return;
    const el = ref.current;
    if (!el) return;
    // Only reset to zero if the number is still below the fold.
    if (el.getBoundingClientRect().top > window.innerHeight) {
      armed.current = true;
      setShown(0);
    }
  }, [reduce]);

  useEffect(() => {
    if (!inView || !armed.current) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {fmt.format(shown)}
    </span>
  );
}

export function Stats() {
  return (
    <section aria-label="Numbers from my work" className="border-y border-line bg-card">
      <ul className="container-x grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal
            as="li"
            key={s.label}
            delay={i * 0.08}
            className={`flex flex-col gap-3 py-10 sm:px-6 sm:first:pl-0 lg:py-14 ${i > 0 ? "lg:border-l lg:border-line" : ""} ${i % 2 === 1 ? "sm:border-l sm:border-line lg:border-l" : ""} ${i > 1 ? "sm:border-t sm:border-line lg:border-t-0" : ""}`}
          >
            <p className="text-[clamp(2.75rem,5vw,4rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
              <span aria-hidden>
                {s.prefix ? <span className="text-signal">{s.prefix}</span> : null}
                <CountUp value={s.value} />
                {s.suffix}
              </span>
              <span className="sr-only">
                {s.prefix === "~" ? "about " : s.prefix === "#" ? "rank " : ""}
                {fmt.format(s.value)}
              </span>
            </p>
            <p className="max-w-[16rem] text-[0.98rem] leading-snug text-ink">{s.label}</p>
            <p className="label">{s.note}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
