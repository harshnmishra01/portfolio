"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Lock, Terminal } from "lucide-react";
import { useRef } from "react";
import { moreProjects, projects, site, type Project, type ProjectStatus } from "@/content/site";
import { CopyButton } from "./copy-button";
import { GitHubIcon } from "./icons";
import { Magnetic, Reveal } from "./motion-primitives";
import { SectionHeading } from "./section-heading";

const STATUS_STYLE: Record<ProjectStatus, string> = {
  production: "border-live/30 bg-live-50 text-live",
  partial: "border-live/30 bg-live-50 text-live",
  "open-source": "border-signal/40 bg-signal-50 text-signal-ink",
  built: "border-line-2 bg-paper text-ink-2",
};

/** The project's key facts as a terminal-style spec sheet. */
function SpecSheet({ project }: { project: Project }) {
  return (
    <div className="rounded-[1.35rem] border border-line bg-paper/70 font-mono text-[0.8rem]">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3 text-ink-3">
        <Terminal size={14} aria-hidden />
        <span className="truncate">{project.slug}.spec</span>
      </div>
      <dl className="space-y-2 p-4 sm:p-5">
        {project.spec.map((row) => (
          <div key={row.k} className="grid gap-1 sm:grid-cols-[6.5rem_1fr] sm:gap-3">
            <dt className="text-signal-ink">{row.k}</dt>
            <dd className="min-w-0 wrap-anywhere text-ink-2">{row.v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const panelY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [50, -50]);
  const flip = index % 2 === 1;

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--sx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--sy", `${e.clientY - r.top}px`);
  }

  return (
    <Reveal y={48}>
      <article
        id={project.slug}
        ref={ref}
        onPointerMove={onPointerMove}
        aria-labelledby={`${project.slug}-title`}
        className="group relative overflow-hidden rounded-[2rem] border border-line-2 bg-card p-5 sm:p-8 [--sx:50%] [--sy:0%]"
      >
        {/* Pointer spotlight */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(520px_circle_at_var(--sx)_var(--sy),var(--color-signal-50),transparent_70%)]"
        />

        <div className={`relative grid gap-3 lg:grid-cols-12 lg:gap-10 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-sm text-ink-3">{String(index + 1).padStart(2, "0")}</span>
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs ${STATUS_STYLE[project.status.kind]}`}>
                {project.status.kind === "production" || project.status.kind === "partial" ? (
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-live" />
                ) : null}
                {project.status.label}
              </span>
              {project.year ? <span className="label">{project.year}</span> : null}
            </div>

            <p className="label mt-6">{project.kicker}</p>
            <h3 id={`${project.slug}-title`} className="mt-2 font-display text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1] text-ink">
              {project.name}
            </h3>
            <p className="mt-4 max-w-2xl text-pretty text-base sm:text-lg leading-relaxed text-ink-2">{project.summary}</p>

            <ul className="mt-4 space-y-2 text-[0.95rem] sm:text-base">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex gap-3 leading-relaxed text-ink-2">
                  <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rotate-45 bg-signal" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {project.study ? (
              <details className="mt-5 rounded-2xl border border-line bg-paper/70 px-4">
                <summary className="cursor-pointer py-3 font-medium text-signal-ink">
                  {project.study.title}
                </summary>
                <div className="space-y-3 pb-4 leading-relaxed text-ink-2">
                  {project.study.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {project.study.link ? (
                    <a className="inline-flex min-h-11 items-center text-signal-ink underline underline-offset-4" href={project.study.link.url}>
                      {project.study.link.label}
                    </a>
                  ) : null}
                </div>
              </details>
            ) : null}

            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
              {project.stack.map((t) => (
                <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-ink-2">
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {project.repo ? (
                <Magnetic>
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/80 bg-card px-5 text-sm font-medium text-ink transition-colors hover:bg-paper-2"
                  >
                    <GitHubIcon size={16} />
                    View code
                    <ArrowUpRight size={15} aria-hidden />
                    <span className="sr-only">for {project.name} on GitHub (opens in a new tab)</span>
                  </a>
                </Magnetic>
              ) : null}
              {project.evidence ? (
                <a href={project.evidence.url} className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-signal-ink underline underline-offset-4">
                  {project.evidence.label}
                  <ArrowUpRight size={15} aria-hidden />
                </a>
              ) : null}
              {project.repoNote ? (
                <span className="inline-flex items-center gap-2 text-sm text-ink-3">
                  <Lock size={14} aria-hidden />
                  {project.repoNote}
                  {project.demoNote ? ` · ${project.demoNote}` : ""}
                </span>
              ) : null}
            </div>
          </div>

          <motion.div style={{ y: panelY }} className="min-w-0 lg:col-span-5 lg:self-center">
            <details className="lg:hidden">
              <summary className="cursor-pointer py-3 font-medium text-signal-ink">Technical details</summary>
              <SpecSheet project={project} />
            </details>
            <div className="hidden lg:block">
              <SpecSheet project={project} />
            </div>
            {project.command ? (
              <div className="mt-4 rounded-[1.1rem] border border-line bg-paper/70 p-3 pl-4">
                <p className="label mb-2">Run with npx</p>
                <div className="flex items-center gap-3">
                  <code className="min-w-0 flex-1 wrap-anywhere font-mono text-[0.78rem] text-ink">
                    <span className="select-none text-signal-ink">$ </span>
                    {project.command}
                  </code>
                  <CopyButton value={project.command} label="Copy the npx command" />
                </div>
              </div>
            ) : null}
          </motion.div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="bg-paper-2/60 py-14 md:py-20">
      <div className="container-x">
        <SectionHeading
          id="work-title"
          index="02"
          label="Selected work"
          title="Engineering projects"
          intro="Explore the reporting queries in FinTrack, follow a daily funding search or inspect the tests behind a pull request review tool."
        />

        <div className="space-y-6 md:space-y-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>

        <div className="mt-12">
          <Reveal>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h3 className="font-display text-4xl text-ink sm:text-5xl">More on GitHub</h3>
              <a
                href={`${site.github}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-line-2 underline-offset-4 transition-colors hover:decoration-signal"
              >
                All repositories
                <ArrowUpRight size={15} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </Reveal>
          <ul className="grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line md:grid-cols-2">
            {moreProjects.map((p, i) => (
              <Reveal as="li" key={p.name} delay={0.05 * i} className="flex flex-col bg-card">
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-1 flex-col gap-4 p-6 transition-colors hover:bg-signal-50/60 sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="text-xl font-semibold tracking-tight text-ink">{p.name}</h4>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line-2 text-ink-2 transition-all duration-300 group-hover:rotate-45 group-hover:border-signal group-hover:text-signal-ink">
                      <ArrowUpRight size={16} aria-hidden />
                    </span>
                  </div>
                  <p className="leading-relaxed text-ink-2">{p.text}</p>
                  <p className="mt-auto font-mono text-xs text-ink-3">{p.stack.join(" · ")}</p>
                  <span className="sr-only">View {p.name} on GitHub (opens in a new tab)</span>
                </a>
                {p.tests ? (
                  <a className="mx-6 mb-4 inline-flex min-h-11 items-center text-sm font-medium text-signal-ink underline underline-offset-4 sm:mx-8" href={p.tests}>
                    Review dependency tests
                  </a>
                ) : null}
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
