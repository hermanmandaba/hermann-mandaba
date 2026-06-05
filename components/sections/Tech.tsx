"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/context";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { technologies } from "@/lib/data";
import type { TechCategory } from "@/types";
import type { Translations } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type CategoryLabelKey = keyof Translations["tech"]["categoryLabels"];

const CATEGORIES: { key: TechCategory; labelKey: CategoryLabelKey }[] = [
  { key: "frontend", labelKey: "frontend" },
  { key: "backend", labelKey: "backend" },
  { key: "devops", labelKey: "devops" },
  { key: "environment", labelKey: "environment" },
];

const DIVIDER_COLOR = "color-mix(in srgb, var(--violet) 25%, var(--border))";

function TechIcon({ icon, name, darkInvert }: { icon: string; name: string; darkInvert?: boolean }) {
  if (icon.startsWith("http")) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={icon}
        alt={name}
        width={40}
        height={40}
        className={`w-10 h-10 object-contain${darkInvert ? " dark:invert" : ""}`}
        loading="lazy"
      />
    );
  }
  return <span className="text-3xl">{icon}</span>;
}

export function Tech() {
  const { t } = useLang();

  return (
    <section id="tech" className="section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-14">
          <SectionLabel centered>{t.tech.sectionLabel}</SectionLabel>
          <h2
            className="font-display font-bold leading-none tracking-tight mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--ink)", letterSpacing: "-0.03em" }}
          >
            {t.tech.titleLine1}{" "}
            <em className="not-italic" style={{ color: "var(--violet)" }}>
              {t.tech.titleHighlight}
            </em>
            {t.tech.titleLine3}
          </h2>
          <p className="text-[var(--muted)] max-w-lg mx-auto leading-relaxed text-sm sm:text-base">
            {t.tech.subtitle}
          </p>
        </div>

        {/* 2×2 grid with colored dividers */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden"
          style={{ border: `1px solid ${DIVIDER_COLOR}` }}
        >
          {CATEGORIES.map(({ key, labelKey }, catIndex) => {
            const items = technologies.filter((tech) => tech.category === key);
            const isRight = catIndex % 2 === 1;
            const isBottom = catIndex >= 2;

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIndex * 0.07 }}
                className={cn(
                  "p-6 lg:p-8",
                  !isBottom && "border-b",
                  !isRight && "md:border-r",
                )}
                style={{ borderColor: DIVIDER_COLOR }}
              >
                {/* Category label */}
                <div className="flex items-center gap-3 mb-6">
                  <span
                    className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full flex-shrink-0"
                    style={{ background: "var(--violet-dim)", color: "var(--violet)" }}
                  >
                    {t.tech.categoryLabels[labelKey]}
                  </span>
                  <div
                    className="flex-1 h-px"
                    style={{ background: "var(--border)" }}
                  />
                </div>

                {/* Tech grid */}
                <div
                  className="grid gap-3"
                  style={{ gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))" }}
                >
                  {items.map((tech, i) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: i * 0.04 }}
                      whileHover={{ y: -4, transition: { duration: 0.2 } }}
                      className="group p-4 rounded-2xl border text-center cursor-default transition-all"
                      style={{
                        background: "var(--card)",
                        borderColor: "var(--border)",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLDivElement).style.borderColor = "var(--violet)";
                        (e.currentTarget as HTMLDivElement).style.boxShadow =
                          "0 12px 32px color-mix(in srgb, var(--violet) 12%, transparent)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
                        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                      }}
                    >
                      <div className="flex justify-center mb-3">
                        <TechIcon icon={tech.icon} name={tech.name} darkInvert={tech.darkInvert} />
                      </div>
                      <div className="font-display font-semibold text-xs text-[var(--ink)] leading-tight">
                        {tech.name}
                      </div>
                      <div
                        className="text-[10px] mt-0.5"
                        style={{ color: "var(--muted)" }}
                      >
                        {tech.type}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
