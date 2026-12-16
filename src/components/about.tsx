"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { about, site } from "@/content/site";
import { asset } from "@/lib/paths";
import { Reveal } from "./motion-primitives";
import { SectionHeading } from "./section-heading";

export function About() {
  const photoRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-40, 40]);
  const clip = useTransform(scrollYProgress, [0, 0.35], reduce ? ["inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)"] : ["inset(18% 10% 18% 10% round 28px)", "inset(0% 0% 0% 0% round 28px)"]);

  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-36">
      <div className="container-x">
        <SectionHeading id="about-title" index="01" label="About" title="The quiet part of the stack." />

        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5 lg:col-span-4">
            <motion.div ref={photoRef} style={{ clipPath: clip }} className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-paper-2">
              <motion.picture style={{ y }} className="absolute inset-[-8%_0] block">
                <source type="image/webp" srcSet={`${asset("/images/harsh-480.webp")} 480w, ${asset("/images/harsh-960.webp")} 960w`} sizes="(min-width: 1024px) 26rem, (min-width: 768px) 40vw, 90vw" />
                {/* eslint-disable-next-line @next/next/no-img-element -- static export serves pre-sized files */}
                <img
                  src={asset("/images/harsh-960.jpg")}
                  alt={`Portrait of ${site.name}`}
                  width={960}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </motion.picture>
            </motion.div>
            <Reveal delay={0.1}>
              <p className="label mt-4 flex items-center justify-between">
                <span>{site.name}</span>
                <span>{site.current.title.split(" (")[0]} · {site.current.company}</span>
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-7 lg:col-span-7 lg:col-start-6">
            <div className="space-y-6">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p className={`text-pretty leading-relaxed ${i === 0 ? "text-[1.375rem] text-ink md:text-[1.6rem] md:leading-snug" : "text-lg text-ink-2"}`}>
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>

            <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {about.facts.map((f, i) => (
                <Reveal key={f.label} delay={0.05 * i} className="bg-card px-5 py-4">
                  <dt className="label">{f.label}</dt>
                  <dd className="mt-1.5 text-[0.98rem] font-medium text-ink">{f.value}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
