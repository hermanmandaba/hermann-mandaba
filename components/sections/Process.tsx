"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring, useMotionValueEvent } from "framer-motion";
import { MessageCircle, PenTool, Code2, Rocket } from "lucide-react";
import { useLang } from "@/lib/context";
import { processSteps } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const STEP_ICONS = [MessageCircle, PenTool, Code2, Rocket];

export function Process() {
  const { t, lang } = useLang();
  const steps = processSteps[lang];
  const listRef = useRef<HTMLOListElement>(null);

  // Progress of the timeline as it crosses the middle of the screen (0 → 1)
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 60%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  // Number of steps reached so far, used to light up dots, badges and icons
  const [reached, setReached] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = v <= 0 ? 0 : Math.min(steps.length, Math.floor(v * (steps.length - 1) + 0.15) + 1);
    setReached((prev) => (prev === next ? prev : next));
  });

  return (
    <section id="process" className="section-y">
      <div className="column">
        <SectionHeading title={t.process.title} subtitle={t.process.subtitle} />

        {/* Overall progress bar */}
        <div className="max-w-[600px] mx-auto mb-10 flex items-center gap-3">
          <div className="flex-1 h-1.5 rounded-full bg-[var(--soft)] border border-[var(--border)] overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-[var(--accent)] origin-left"
              style={{ scaleX: progress }}
            />
          </div>
          <span className="text-[11px] tabular-nums text-[var(--muted)] w-10 text-right">
            {reached}/{steps.length}
          </span>
        </div>

        <ol ref={listRef} className="relative max-w-[600px] mx-auto">
          {/* Track + animated fill */}
          <span aria-hidden className="absolute left-[7px] sm:left-[92px] top-3 bottom-3 w-px bg-[var(--border)]" />
          <motion.span
            aria-hidden
            className="absolute left-[6px] sm:left-[91px] top-3 bottom-3 w-[3px] rounded-full bg-[var(--accent)] origin-top"
            style={{ scaleY: progress }}
          />

          {steps.map((step, i) => {
            const Icon = STEP_ICONS[i % STEP_ICONS.length];
            const isReached = i < reached;
            return (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55 }}
                className="relative grid grid-cols-[16px_1fr] sm:grid-cols-[100px_1fr] gap-4 sm:gap-6 pb-8 last:pb-0"
              >
                <div className="relative pt-4">
                  <span
                    className={cn(
                      "absolute left-[2px] sm:left-[87px] top-[21px] w-[11px] h-[11px] rounded-full border-2 transition-all duration-500",
                      isReached
                        ? "bg-[var(--accent)] border-[var(--accent)] scale-110 shadow-[0_0_0_4px_var(--accent-soft)]"
                        : "bg-[var(--bg)] border-[var(--faint)]"
                    )}
                  />
                  <span
                    className={cn(
                      "hidden sm:inline-block px-2.5 py-1 rounded-full text-[10px] border transition-colors duration-500",
                      isReached
                        ? "text-[var(--accent)] border-[var(--accent)] bg-[var(--accent-soft)]"
                        : "text-[var(--faint)] border-[var(--border)]"
                    )}
                  >
                    {t.process.stepLabel} {step.number}
                  </span>
                </div>

                <div
                  className={cn(
                    "rounded-2xl border bg-[var(--card)] overflow-hidden transition-colors duration-500",
                    isReached ? "border-[color-mix(in_srgb,var(--accent)_35%,var(--border))]" : "border-[var(--border)]"
                  )}
                  style={{ boxShadow: "var(--shadow)" }}
                >
                  <div className="flex items-start justify-between gap-4 px-5 py-4 bg-[var(--soft)] border-b border-[var(--border)]">
                    <div>
                      <span className="sm:hidden text-[10px] text-[var(--faint)]">
                        {t.process.stepLabel} {step.number}
                      </span>
                      <h3 className="font-semibold text-[15px] text-[var(--ink)]">{step.title}</h3>
                    </div>
                    <span
                      className={cn(
                        "w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500",
                        isReached ? "bg-[var(--accent)] text-white rotate-0" : "bg-[var(--card)] text-[var(--faint)] border border-[var(--border)] -rotate-12"
                      )}
                    >
                      <Icon size={16} strokeWidth={1.8} />
                    </span>
                  </div>
                  <p className="px-5 py-4 text-[13px] leading-relaxed text-[var(--muted)]">{step.description}</p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
