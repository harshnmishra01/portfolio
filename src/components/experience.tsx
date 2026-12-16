"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { asset } from "@/lib/paths";
import { experience, site } from "@/content/site";
import { Reveal } from "./motion-primitives";
import { SectionHeading } from "./section-heading";

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="py-14 md:py-20">
      <div className="container-x">
        <SectionHeading
          id="experience-title"
          index="01"
          label="Experience"
          title="Backend engineering at S2"
          intro="I joined S2 during my final year at IIIT Bhubaneswar and moved into a full-time engineering role in July 2025."
        />

        <ol ref={listRef} className="relative">
          <span aria-hidden className="absolute bottom-0 left-[0.4375rem] top-2 w-px bg-line md:left-[calc(25%+0.4375rem)]" />
          <motion.span
            aria-hidden
            style={{ scaleY: line }}
            className="absolute bottom-0 left-[0.4375rem] top-2 w-px origin-top bg-signal md:left-[calc(25%+0.4375rem)]"
          />

          {experience.filter((job) => job.org === site.current.company).map((job) => (
            <li key={job.org} className="relative grid gap-4 pb-16 pl-10 last:pb-0 md:grid-cols-[1fr_3fr] md:gap-0 md:pl-0">
              <Reveal id="about" className="md:pr-10 md:text-right">
                <picture className="mb-4 block w-28 overflow-hidden rounded-2xl md:ml-auto md:w-full md:max-w-52">
                  <source type="image/webp" srcSet={asset("/images/harsh-480.webp")} />
                  <img src={asset("/images/harsh-960.jpg")} alt={site.name} width={960} height={1200} loading="lazy" />
                </picture>
                <p className="font-display text-3xl leading-tight text-ink md:text-4xl">{job.org}</p>
                {job.context ? <p className="mt-1 text-sm text-ink-3">{job.context}</p> : null}
              </Reveal>

              <div className="relative md:pl-12">
                <motion.span
                  aria-hidden
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className="absolute -left-10 top-2 grid h-[0.9375rem] w-[0.9375rem] place-items-center rounded-full border-2 border-signal bg-paper md:left-0"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                </motion.span>

                <Reveal>
                  <ul className="space-y-2">
                    {job.roles.map((r) => (
                      <li key={r.title} className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
                        <h3 className="text-xl font-semibold tracking-tight text-ink">{r.title}</h3>
                        <p className="font-mono text-sm text-ink-3">{r.period}</p>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <ul className="mt-6 space-y-3">
                  {job.points.map((p, i) => (
                    <Reveal as="li" key={i} delay={0.04 * i} className="flex gap-3 text-[1.02rem] leading-relaxed text-ink-2">
                      <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-ink-3" />
                      <span>{p}</span>
                    </Reveal>
                  ))}
                </ul>

                {job.projects ? (
                  <div className="mt-8 grid gap-3 lg:grid-cols-3">
                    {job.projects.map((p, i) => (
                      <Reveal
                        key={p.name}
                        delay={0.06 * i}
                        className="group rounded-2xl border border-line bg-card p-5 transition-colors hover:border-signal/60"
                      >
                        <p className="flex flex-wrap items-center gap-2 font-medium text-ink">
                          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-signal transition-transform group-hover:scale-150" />
                          {p.url ? (
                            <a className="text-signal-ink underline underline-offset-4" href={p.url}>
                              {p.name}<span aria-hidden> ↗</span>
                            </a>
                          ) : p.name}
                          {p.latest ? <span className="label text-signal-ink">Latest product</span> : null}
                        </p>
                        <p className="mt-2 text-[0.94rem] leading-relaxed text-ink-2">{p.text}</p>
                      </Reveal>
                    ))}
                  </div>
                ) : null}

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                  {job.tags.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-ink-2">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
