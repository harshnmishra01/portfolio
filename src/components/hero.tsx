"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Download, Mail } from "lucide-react";
import { useRef } from "react";
import { hero, site } from "@/content/site";
import { asset } from "@/lib/paths";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { Magnetic, SplitWords } from "./motion-primitives";
import { Pipeline } from "./pipeline";

const EASE = [0.16, 1, 0.3, 1] as const;

function Letters({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.06em] align-bottom" aria-hidden>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "105%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 1, delay: delay + i * 0.035, ease: EASE }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0.2]);

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  const [first, last] = site.name.split(" ");

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onPointerMove}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-[calc(var(--nav-h)+1.25rem)] sm:pt-[calc(var(--nav-h)+2.5rem)] [--mx:70%] [--my:30%]"
    >
      {/* Faint dot grid everywhere, brighter where the pointer is. */}
      <div aria-hidden className="dot-grid absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div
        aria-hidden
        className="dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(260px_circle_at_var(--mx)_var(--my),black,transparent)] [background-image:radial-gradient(var(--color-signal)_1.2px,transparent_1.2px)]"
      />

      <div className="container-x grid gap-14 pb-16 lg:grid-cols-12 lg:gap-10 lg:pb-10">
        <motion.div style={{ y: nameY, opacity: fade }} className="min-w-0 lg:col-span-7 lg:pt-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-line-2 bg-card/70 py-1.5 pl-2 pr-4 text-xs text-ink-2 backdrop-blur sm:text-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-live" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
            </span>
            {hero.eyebrow}
          </motion.p>

          <h1 id="hero-title" className="text-[clamp(3.8rem,9.4vw,7.8rem)] font-semibold leading-[0.86] tracking-[-0.055em]">
            <span className="sr-only">{site.name}, {site.tagline}</span>
            <span className="block">
              <Letters text={first} delay={0.15} />
            </span>
            <span className="block">
              <Letters text={last} delay={0.35} />
              <motion.span
                aria-hidden
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.72, type: "spring", stiffness: 300, damping: 14 }}
                className="ml-[0.04em] inline-block h-[0.16em] w-[0.16em] rounded-full bg-signal align-baseline"
              />
            </span>
          </h1>

          <p aria-hidden className="mt-4 font-display text-[clamp(1.62rem,4vw,3rem)] italic leading-[1.05] text-ink-2">
            <SplitWords text={site.tagline} inView={false} delay={0.4} stagger={0.08} />
          </p>

          <p className="mt-4 text-sm font-medium sm:text-base text-signal-ink">{hero.stack}</p>
          <p
            className="mt-3 max-w-xl text-pretty text-base leading-relaxed sm:text-lg text-ink-2"
          >
            {hero.lead}
          </p>

          <div
            className="mt-4 flex flex-wrap sm:mt-6 items-center gap-3"
          >
            <Magnetic>
              <a
                href="#work"
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-signal bg-signal-50 px-6 text-[0.95rem] font-medium text-signal-ink transition-colors hover:bg-signal-100"
              >
                View projects
                <ArrowRight size={17} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={asset(site.resumePath)}
                download
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-ink/80 bg-card px-6 text-[0.95rem] font-medium text-ink transition-colors hover:border-ink hover:bg-paper-2"
              >
                <Download size={17} aria-hidden className="transition-transform duration-300 group-hover:translate-y-0.5" />
                Download résumé
              </a>
            </Magnetic>
            <div className="ml-1 flex items-center gap-1">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub (opens in a new tab)"
                className="grid h-12 w-12 place-items-center rounded-full text-ink-2 transition-colors hover:bg-card hover:text-ink"
              >
                <GitHubIcon size={20} />
              </a>
              {site.linkedin ? (
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (opens in a new tab)"
                  className="grid h-12 w-12 place-items-center rounded-full text-ink-2 transition-colors hover:bg-card hover:text-ink"
                >
                  <LinkedInIcon size={19} />
                </a>
              ) : null}
              <a
                href={`mailto:${site.email}`}
                aria-label={`Email ${site.email}`}
                className="grid h-12 w-12 place-items-center rounded-full text-ink-2 transition-colors hover:bg-card hover:text-ink"
              >
                <Mail size={20} aria-hidden />
              </a>
            </div>
          </div>
        </motion.div>

        <div className="min-w-0 lg:col-span-5 lg:pt-4">
          <Pipeline />
        </div>
      </div>
    </section>
  );
}
