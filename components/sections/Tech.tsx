"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/context";
import { technologies } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TechCategory } from "@/types";

const CATEGORIES: TechCategory[] = ["frontend", "backend", "devops", "environment"];

export function Tech() {
  const { t } = useLang();

  return (
    <section id="tech" className="section-y">
      <div className="column">
        <SectionHeading title={t.tech.title} subtitle={t.tech.subtitle} />

        <div className="max-w-[680px] mx-auto rounded-2xl border border-[var(--border)] bg-[var(--card)] divide-y divide-[var(--border)] overflow-hidden" style={{ boxShadow: "var(--shadow)" }}>
          {CATEGORIES.map((category, ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ci * 0.06 }}
              className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-3 sm:gap-6 px-5 py-5"
            >
              <span className="font-hand text-2xl leading-none text-[var(--accent)] pt-1.5">
                {t.tech.categoryLabels[category]}
              </span>
              <div className="flex flex-wrap gap-2">
                {technologies
                  .filter((tech) => tech.category === category)
                  .map((tech) => (
                    <span
                      key={tech.name}
                      title={tech.type}
                      className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-lg text-xs text-[var(--ink)] bg-[var(--soft)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={tech.icon}
                        alt=""
                        width={18}
                        height={18}
                        loading="lazy"
                        className={`w-[18px] h-[18px] object-contain${tech.darkInvert ? " dark:invert" : ""}`}
                      />
                      {tech.name}
                    </span>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
