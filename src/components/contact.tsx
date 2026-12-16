"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Download, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { asset } from "@/lib/paths";
import { CopyButton } from "./copy-button";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { Magnetic, Reveal, SplitWords } from "./motion-primitives";

/** Current time in India, so people know when a reply is likely. Renders only on the client. */
function IstClock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
    const tick = () => setNow(f.format(new Date()));
    tick();
    const t = setInterval(tick, 30_000);
    return () => clearInterval(t);
  }, []);
  return <span className="tabular-nums">{now ?? "--:--"}</span>;
}

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.94, 1]);

  const links = [
    { href: site.github, label: "GitHub", sub: `@${site.githubHandle}`, icon: <GitHubIcon size={18} /> },
    ...(site.linkedin ? [{ href: site.linkedin, label: "LinkedIn", sub: `in/${site.linkedinHandle}`, icon: <LinkedInIcon size={17} /> }] : []),
  ];

  return (
    <section id="contact" ref={ref} aria-labelledby="contact-title" className="pb-10 pt-12 md:pt-20">
      <div className="container-x">
        <motion.div
          style={{ scale }}
          className="relative overflow-hidden rounded-[2.25rem] border border-line-2 bg-card px-6 py-16 sm:px-12 md:py-24 lg:px-16"
        >
          <div aria-hidden className="dot-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_60%)]" />
          <div className="relative">
            <p className="label mb-6 flex items-center gap-3">
              <span className="text-signal-ink">06</span>
              <span aria-hidden className="h-px w-10 bg-line-2" />
              Contact
            </p>
            <h2 id="contact-title" className="max-w-4xl font-display text-[clamp(2.75rem,7.5vw,6.5rem)] leading-[0.95] text-ink">
              <SplitWords text="Have a backend that needs to run on its own?" />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-2">
                Whether it&apos;s a role, a project or a question about something I built, email or call me.
              </p>
            </Reveal>

            <Reveal delay={0.3} className="mt-12 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.2}>
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex items-center gap-3 rounded-full border border-signal bg-signal-50 py-3 pl-6 pr-3 text-[clamp(1rem,2.4vw,1.5rem)] font-medium text-signal-ink transition-colors hover:bg-signal-100"
                >
                  {site.email}
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-signal/50 bg-card transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight size={18} aria-hidden />
                  </span>
                </a>
              </Magnetic>
              <CopyButton value={site.email} label="Copy email address" className="h-12 w-12" />
            </Reveal>
            <Reveal delay={0.35}>
              <a
                href={`tel:${site.phone.tel}`}
                className="mt-5 inline-flex min-h-11 items-center gap-2.5 text-lg text-ink-2 underline decoration-line-2 underline-offset-4 transition-colors hover:text-ink hover:decoration-signal"
              >
                <Phone size={17} aria-hidden />
                <span className="sr-only">Call </span>
                {site.phone.display}
              </a>
            </Reveal>

            <div className={`mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line ${links.length > 1 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"}`}>
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 bg-card p-5 transition-colors hover:bg-paper"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-ink-2">{l.icon}</span>
                    <span>
                      <span className="block font-medium text-ink">{l.label}</span>
                      <span className="block text-sm text-ink-3">{l.sub}</span>
                    </span>
                  </span>
                  <ArrowUpRight size={16} aria-hidden className="text-ink-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
              <a
                href={asset(site.resumePath)}
                download
                className="group flex items-center justify-between gap-4 bg-card p-5 transition-colors hover:bg-paper"
              >
                <span className="flex items-center gap-3">
                  <Download size={18} aria-hidden className="text-ink-2" />
                  <span>
                    <span className="block font-medium text-ink">Résumé</span>
                    <span className="block text-sm text-ink-3">PDF, one page</span>
                  </span>
                </span>
                <ArrowUpRight size={16} aria-hidden className="text-ink-3 transition-transform group-hover:translate-y-0.5 group-hover:text-ink" />
              </a>
              <div className="flex items-center gap-3 bg-card p-5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-live" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-live" />
                </span>
                <span>
                  <span className="block font-medium text-ink">
                    <IstClock /> IST
                  </span>
                  <span className="block text-sm text-ink-3">My local time (UTC+5:30)</span>
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
