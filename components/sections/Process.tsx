"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, PenTool, Code2, Rocket } from "lucide-react";
import { useLang } from "@/lib/context";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { processSteps } from "@/lib/data";

const STEP_ICONS = [
  MessageCircle,
  PenTool,
  Code2,
  Rocket,
];

export function Process() {
  const { t, lang } = useLang();
  const steps = processSteps[lang];

  const scrollToCta = () => {
    const el = document.querySelector("#cta");
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: "smooth" });
  };

  return (
    <section id="process" className="section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionLabel centered>{t.process.sectionLabel}</SectionLabel>
          <h2
            className="font-display font-bold leading-none tracking-tight mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--ink)", letterSpacing: "-0.03em" }}
          >
            {t.process.titleLine1}{" "}
            <em className="not-italic" style={{ color: "var(--violet)" }}>
              {t.process.titleHighlight}
            </em>
            {t.process.titleLine3}
          </h2>
          <p className="text-[var(--muted)] max-w-lg mx-auto leading-relaxed text-sm sm:text-base">
            {t.process.subtitle}
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1.5"
              style={{
                background: "var(--card)",
                borderColor: "var(--border)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--violet)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 20px 48px color-mix(in srgb, var(--violet) 12%, transparent)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              {/* Top accent bar */}
              <div
                className="h-1 w-full transition-all duration-300"
                style={{
                  background: "color-mix(in srgb, var(--violet) 30%, transparent)",
                }}
              />
              <div
                className="absolute top-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500 rounded-tr-full"
                style={{ background: "var(--violet)" }}
              />

              <div className="p-6 flex flex-col flex-1 relative">
                {/* Watermark number */}
                <span
                  className="absolute -top-2 right-4 font-display font-black select-none pointer-events-none transition-opacity duration-300 opacity-[0.18] group-hover:opacity-[0.35]"
                  style={{
                    fontSize: "6rem",
                    lineHeight: 1,
                    color: "var(--violet)",
                  }}
                >
                  {step.number}
                </span>

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: "linear-gradient(135deg, color-mix(in srgb, var(--violet) 20%, transparent), color-mix(in srgb, var(--violet) 8%, transparent))",
                    border: "1px solid color-mix(in srgb, var(--violet) 20%, transparent)",
                    color: "var(--violet)",
                  }}
                >
                  {(() => { const Icon = STEP_ICONS[i]; return <Icon size={24} strokeWidth={1.8} />; })()}
                </div>

                {/* Step badge */}
                <span
                  className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest mb-3"
                  style={{ color: "var(--violet)" }}
                >
                  <span
                    className="w-3 h-px inline-block"
                    style={{ background: "var(--violet)" }}
                  />
                  {t.process.sectionLabel} {step.number}
                </span>

                {/* Title */}
                <h3
                  className="font-display font-bold leading-snug mb-3 transition-colors duration-200 group-hover:text-[var(--violet)]"
                  style={{ fontSize: "clamp(0.95rem, 1.5vw, 1.05rem)", color: "var(--ink)" }}
                >
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-[var(--muted)] leading-relaxed flex-1">
                  {step.description}
                </p>

                {/* Bottom connector arrow (hidden on last card) */}
                {i < steps.length - 1 && (
                  <div
                    className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 items-center justify-center rounded-full z-10 border"
                    style={{
                      background: "var(--card)",
                      borderColor: "var(--border)",
                      color: "var(--violet)",
                    }}
                  >
                    <ArrowRight size={10} />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center">
          <button
            onClick={scrollToCta}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[var(--violet)] text-white rounded-xl hover:bg-[var(--violet-light)] transition-all hover:-translate-y-0.5 shadow-[0_6px_24px_color-mix(in_srgb,var(--violet)_25%,transparent)]"
          >
            {t.process.cta}
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
