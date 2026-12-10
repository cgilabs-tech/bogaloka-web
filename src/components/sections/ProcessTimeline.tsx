"use client";

import {
  FileSignature,
  MessagesSquare,
  MessageSquareText,
  Rocket,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { ProcessStep } from "@/types";
import { cn } from "@/lib/utils";

interface ProcessTimelineProps {
  steps: ProcessStep[];
}

const stepIcons: LucideIcon[] = [
  MessageSquareText,
  MessagesSquare,
  FileSignature,
  Rocket,
];

/** Duration of one full journey across the line (ms). */
const CYCLE_MS = 6000;
/** Pause before restarting the cycle (ms). */
const REST_MS = 1600;

export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  const [progress, setProgress] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!inView) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setProgress(1);
      return;
    }

    let raf = 0;
    let start = 0;
    let restTimer = 0;

    const tick = (now: number) => {
      if (!start) start = now;
      const elapsed = now - start;
      const p = Math.min(elapsed / CYCLE_MS, 1);
      setProgress(p);

      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        restTimer = window.setTimeout(() => {
          start = 0;
          setRunning(false);
          setProgress(0);
          restTimer = window.setTimeout(() => {
            setRunning(true);
            raf = requestAnimationFrame(tick);
          }, 400);
        }, REST_MS);
      }
    };

    setRunning(true);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(restTimer);
    };
  }, [inView]);

  return (
    <div ref={ref} className="relative mt-16">
      <div
        aria-hidden="true"
        className="absolute left-7 top-7 bottom-7 w-px bg-forest/12 sm:hidden"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 hidden h-14 sm:block"
      >
        <svg
          className="h-full w-full text-forest/15"
          viewBox="0 0 100 20"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 10 Q12.5 2 25 10 T50 10 T75 10 T100 10"
            stroke="currentColor"
            strokeWidth="0.4"
            strokeDasharray="1.6 2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div
        aria-hidden="true"
        className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-px bg-forest/12 sm:block"
      >
        <span
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-orange to-orange/50"
          style={{ width: `${progress * 100}%` }}
        />
        {running && (
          <span
            className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange shadow-[0_0_0_5px_rgba(232,160,74,0.2)]"
            style={{ left: `${progress * 100}%` }}
          />
        )}
      </div>

      <motion.div
        aria-hidden="true"
        className="absolute left-7 top-10 w-px bg-gradient-to-b from-orange to-orange/50 sm:hidden"
        initial={{ scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
        style={{ transformOrigin: "top", height: "calc(100% - 3.5rem)" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      />

      <ol className="relative grid gap-10 sm:grid-cols-4 sm:gap-6">
        {steps.map((step, index) => {
          const Icon = stepIcons[index] ?? MessageSquareText;
          const threshold = steps.length > 1 ? index / (steps.length - 1) : 0;
          const reached = progress >= threshold - 0.02;

          return (
            <li
              key={step.index}
              className="relative flex gap-5 sm:flex-col sm:items-center sm:text-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.2 + index * 0.14,
                }}
                className={cn(
                  "relative z-10 flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 bg-white shadow-[0_0_0_8px_#fff] transition-colors duration-500",
                  reached ? "border-forest text-forest" : "border-forest/15 text-forest/70",
                )}
              >
                <span
                  className={cn(
                    "absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full font-display text-xs font-extrabold text-white shadow-sm transition-colors duration-500",
                    reached ? "bg-forest" : "bg-orange",
                  )}
                >
                  {step.index}
                </span>
                <Icon className="h-8 w-8" aria-hidden="true" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.32 + index * 0.14,
                }}
                className={cn(
                  "sm:mt-7 sm:w-full sm:border-t sm:pt-5 sm:transition-colors sm:duration-500",
                  reached ? "sm:border-forest/40" : "sm:border-forest/12",
                )}
              >
                <h3
                  className={cn(
                    "font-display text-[1.28rem] font-bold leading-tight tracking-[-0.035em] transition-colors duration-500",
                    reached ? "text-forest" : "text-forest/45",
                  )}
                >
                  {step.title}
                </h3>
                <p
                  className={cn(
                    "mx-auto mt-3 max-w-[17rem] text-[0.84rem] leading-7 transition-colors duration-500",
                    reached ? "text-ink-soft" : "text-ink-soft/45",
                  )}
                >
                  {step.description}
                </p>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
