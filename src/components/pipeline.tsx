"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { pipeline } from "@/content/site";

const STEP_MS = 1300;

const noopSubscribe = () => () => {};
/** False during server render and hydration, true afterwards, so the first client render matches the HTML. */
function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

/**
 * A step-by-step replay of the funding-research agent's daily run.
 * It only animates while on screen; with reduced motion it shows every step as done.
 */
export function Pipeline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const hydrated = useHydrated();
  const reduce = useReducedMotion() && hydrated;
  const n = pipeline.steps.length;
  const [step, setStep] = useState(0);
  const current = reduce ? n : step;

  useEffect(() => {
    if (reduce || !inView || step >= n) return;
    const t = setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [step, inView, reduce, n]);

  const done = current >= n;

  return (
    <motion.figure
      ref={ref}
      initial={{ opacity: 0, y: 40, rotate: 1.5 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-[1.75rem] border border-line-2 bg-card p-2 shadow-[0_1px_0_#fff_inset,0_30px_60px_-30px_rgba(60,45,25,0.25)]"
    >
      <div className="rounded-[1.35rem] border border-line bg-paper/60">
        <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-3.5">
          <div className="flex items-center gap-2" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-line-2" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-2" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-2" />
          </div>
          <p className="min-w-0 break-words font-mono text-xs text-ink-2">{pipeline.title}</p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-live/30 bg-live-50 px-2.5 py-1 font-mono text-[0.7rem] text-live">
            <span className="relative flex h-1.5 w-1.5">
              <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-live" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-live" />
            </span>
            demo
          </span>
        </div>

        <div className="px-5 pb-4 pt-4">
          <p className="mb-4 font-mono text-xs text-ink-3">
            <span className="text-signal-ink">$</span> schedule <span className="text-ink-2">{pipeline.schedule}</span>
          </p>
          <ol className="relative" aria-label="Pipeline steps">
            <span aria-hidden className="absolute bottom-3 left-[0.6875rem] top-3 w-px bg-line" />
            <motion.span
              aria-hidden
              className="absolute left-[0.6875rem] top-3 w-px origin-top bg-signal"
              style={{ height: "calc(100% - 1.5rem)" }}
              animate={{ scaleY: Math.min(current, n - 1) / (n - 1) }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
            {pipeline.steps.map((s, i) => {
              const state = i < current ? "done" : i === current ? "active" : "todo";
              return (
                <li key={s.key} className="relative flex gap-3 py-1.5">
                  <span
                    className={`relative z-10 mt-0.5 grid h-[1.375rem] w-[1.375rem] shrink-0 place-items-center rounded-full border text-[0.625rem] transition-colors duration-300 ${
                      state === "done"
                        ? "border-signal bg-signal-100 text-signal-ink"
                        : state === "active"
                          ? "border-signal bg-signal-50 text-signal-ink"
                          : "border-line-2 bg-card text-ink-3"
                    }`}
                    aria-hidden
                  >
                    {state === "done" ? <Check size={12} strokeWidth={3} /> : <span className="font-mono">{i + 1}</span>}
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`font-mono text-[0.8125rem] font-medium transition-colors duration-300 ${
                        state === "todo" ? "text-ink-3" : "text-ink"
                      }`}
                    >
                      {s.label.toLowerCase()}
                      {state === "active" ? <span className="caret" aria-hidden /> : null}
                    </p>
                    <p className="text-[0.8125rem] leading-snug text-ink-2">{s.detail}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="mt-4 flex min-h-14 items-center justify-between border-t border-dashed border-line-2 pt-3 font-mono text-[0.72rem]">
            <span className={done ? "text-live" : "text-ink-3"} aria-live="off">
              {done ? "✓ walkthrough complete" : `step ${current + 1}/${n}`}
            </span>
            {done && !reduce ? (
              <button type="button" className="min-h-11 text-signal-ink underline" onClick={() => setStep(0)}>
                Replay
              </button>
            ) : null}
          </div>
        </div>
      </div>
      <figcaption className="px-4 pb-2 pt-3 text-xs leading-relaxed text-ink-3">{pipeline.caption}</figcaption>
    </motion.figure>
  );
}
