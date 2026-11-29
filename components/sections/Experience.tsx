"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/context";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function Experience() {
  const { t } = useLang();

  return (
    <section id="experience" className="section-y">
      <div className="column">
        <SectionHeading title={t.experience.title} subtitle={t.experience.subtitle} />

        <ol className="relative max-w-[620px] mx-auto">
          <span
            aria-hidden
            className="absolute left-[7px] sm:left-[110px] top-3 bottom-3 w-px bg-[var(--border)]"
          />

          {t.experience.items.map((item, i) => (
            <motion.li
              key={item.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.05 }}
              className="relative grid grid-cols-[16px_1fr] sm:grid-cols-[118px_1fr] gap-4 sm:gap-6 pb-10 last:pb-0"
            >
              {/* Period + dot */}
              <div className="relative pt-5">
                <span
                  className={cn(
                    "absolute left-[3px] sm:left-[106px] top-[26px] w-[9px] h-[9px] rounded-full border-2",
                    item.current ? "bg-[var(--accent)] border-[var(--accent)]" : "bg-[var(--bg)] border-[var(--faint)]"
                  )}
                />
                {item.current && (
                  <span className="hidden sm:block absolute left-[101px] top-[21px] w-[19px] h-[19px] rounded-full bg-[var(--accent)] opacity-25 animate-ping" />
                )}
                <span
                  className={cn(
                    "hidden sm:inline-block px-2.5 py-1 rounded-full text-[10px] border whitespace-nowrap",
                    item.current
                      ? "text-[var(--ink)] border-[var(--border)] bg-[var(--card)]"
                      : "text-[var(--faint)] border-[var(--border)]"
                  )}
                  style={item.current ? { boxShadow: "var(--shadow)" } : undefined}
                >
                  {item.period}
                </span>
              </div>

              {/* Card */}
              <article
                className="rounded-2xl border border-[var(--border)] bg-[var(--card)] overflow-hidden"
                style={{ boxShadow: "var(--shadow)" }}
              >
                <header className="flex items-start justify-between gap-4 px-5 py-4 bg-[var(--soft)] border-b border-[var(--border)]">
                  <div>
                    <span className="sm:hidden block text-[10px] text-[var(--faint)] mb-0.5">{item.period}</span>
                    <h3 className="font-semibold text-[15px] text-[var(--ink)]">{item.company}</h3>
                    <p className="text-[11px] text-[var(--muted)] mt-0.5">{item.role}</p>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-white border border-[var(--border)] flex items-center justify-center overflow-hidden flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.logo} alt={item.company} className="w-full h-full object-contain" loading="lazy" />
                  </span>
                </header>
                <div className="px-5 py-4">
                  <p className="text-[11px] font-semibold text-[var(--accent)] mb-2">{t.experience.responsibilities}</p>
                  <ul className="divide-y divide-[var(--border)]">
                    {item.points.map((point) => (
                      <li key={point} className="py-2.5 first:pt-0 last:pb-0 text-[13px] leading-relaxed text-[var(--muted)]">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
