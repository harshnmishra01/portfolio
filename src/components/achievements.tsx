"use client";

import { motion } from "motion/react";
import { achievements } from "@/content/site";
import { Reveal } from "./motion-primitives";
import { SectionHeading } from "./section-heading";

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="bg-paper-2/60 py-14 md:py-20">
      <div className="container-x">
        <SectionHeading
          id="achievements-title"
          index="04"
          label="Background"
          title="Education and achievements"
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => (
            <Reveal as="li" key={a.title} delay={(i % 3) * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line-2 bg-card p-7"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-signal transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                />
                <p className="font-display text-[3.25rem] leading-none tracking-tight text-ink">{a.figure}</p>
                <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">{a.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{a.text}</p>
              </motion.div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
