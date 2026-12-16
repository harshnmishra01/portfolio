"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState } from "react";
import { skills } from "@/content/site";
import { Reveal } from "./motion-primitives";
import { SectionHeading } from "./section-heading";

/** Tabbed skill groups (WAI-ARIA tabs pattern: arrow keys, Home and End move between tabs). */
export function Skills() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    const last = skills.length - 1;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? i === last ? 0 : i + 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? i === 0 ? last : i - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  const group = skills[active];

  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-paper-2/60 py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          id="skills-title"
          index="02"
          label="Skills"
          title="Tools I reach for, and where I used them."
          intro="Python and PostgreSQL are home. Everything else is in service of shipping backends, pipelines and agents that hold up in production."
        />

        <Reveal className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div
            role="tablist"
            aria-label="Skill groups"
            aria-orientation="vertical"
            className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {skills.map((s, i) => {
              const selected = i === active;
              return (
                <button
                  key={s.name}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`${base}-tab-${i}`}
                  aria-selected={selected}
                  aria-controls={`${base}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`relative flex min-h-11 shrink-0 items-center justify-between gap-6 rounded-xl px-4 py-3 text-left text-[0.98rem] transition-colors lg:text-lg ${
                    selected ? "text-ink" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  {selected ? (
                    <motion.span
                      layoutId="skill-tab"
                      className="absolute inset-0 -z-0 rounded-xl border border-line-2 bg-card"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  ) : null}
                  <span className="relative flex items-center gap-3 whitespace-nowrap">
                    <span className={`font-mono text-xs ${selected ? "text-signal-ink" : "text-ink-3"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.name}
                  </span>
                  <span className="relative hidden font-mono text-xs text-ink-3 lg:inline">{s.items.length}</span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`${base}-panel`}
            aria-labelledby={`${base}-tab-${active}`}
            tabIndex={0}
            className="relative min-h-[22rem] rounded-[1.75rem] border border-line-2 bg-card p-6 sm:p-8 lg:col-span-8 lg:p-10"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={group.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10, transition: { duration: 0.15 } }}
                transition={{ duration: 0.4 }}
              >
                <h3 className="font-display text-4xl text-ink sm:text-5xl">{group.name}</h3>
                <ul className="mt-8 flex flex-wrap gap-2.5">
                  {group.items.map((item, i) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.03 * i, duration: 0.35 }}
                      className="rounded-full border border-line-2 bg-paper px-4 py-2 text-[0.95rem] text-ink transition-colors hover:border-signal hover:bg-signal-50"
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-10 border-t border-dashed border-line-2 pt-5">
                  <p className="label mb-2">Where I used it</p>
                  <p className="text-ink-2">{group.usedIn}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
