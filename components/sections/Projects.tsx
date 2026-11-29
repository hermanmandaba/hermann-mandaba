"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { useLang } from "@/lib/context";
import { projects } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { ProjectPlaceholder } from "@/components/ui/ProjectPlaceholder";
import { cn } from "@/lib/utils";

/** Alternating tilts give the grid the "pinned on a board" feel of the mockup. */
const TILTS = ["md:rotate-0", "md:rotate-[3deg] md:-translate-y-6", "md:-rotate-[4deg]", "md:rotate-0", "md:rotate-[2deg]"];

export function Projects() {
  const { t, lang } = useLang();
  const list = projects[lang];

  return (
    <section id="projects" className="section-y">
      <div className="column">
        <SectionHeading title={t.projects.title} subtitle={t.projects.subtitle} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10 md:gap-y-14">
          {list.map((project, i) => {
            const isLastAlone = i === list.length - 1 && list.length % 2 === 1;
            const hasDemo = project.demoUrl && project.demoUrl !== "#";
            const hasCode = project.githubUrl && project.githubUrl !== "#";

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
                className={cn(isLastAlone && "md:col-span-2 md:w-1/2 md:mx-auto")}
              >
                <div
                  className={cn(
                    "group p-2.5 rounded-2xl bg-[var(--card)] border border-[var(--border)] transition-all duration-500",
                    "md:hover:rotate-0 md:hover:translate-y-0",
                    TILTS[i % TILTS.length]
                  )}
                  style={{ boxShadow: "var(--shadow)" }}
                >
                  <a
                    href={hasDemo ? project.demoUrl : hasCode ? project.githubUrl : undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <BrowserFrame
                      src={project.image}
                      alt={project.title}
                      url={hasDemo ? project.demoUrl : undefined}
                      fallback={<ProjectPlaceholder title={project.title} />}
                    />
                  </a>

                  <div className="px-1.5 pt-3 pb-1.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-serif text-xl text-[var(--ink)] leading-tight">
                        {project.title}
                        {project.ownerName && !project.title.includes(project.ownerName) && (
                          <span className="text-[var(--faint)]"> — {project.ownerName}</span>
                        )}
                      </h3>
                      <span className="text-[11px] text-[var(--muted)] flex-shrink-0">{project.year}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)] line-clamp-2">
                      {project.description}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-md text-[10px] text-[var(--muted)] bg-[var(--soft)] border border-[var(--border)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-1.5 flex-shrink-0">
                        {hasCode && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={t.projects.githubLabel}
                            className="w-7 h-7 rounded-lg flex items-center justify-center border border-[var(--border)] text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
                          >
                            <Github size={13} />
                          </a>
                        )}
                        {hasDemo && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 h-7 px-2.5 rounded-lg text-[11px] font-medium text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors"
                          >
                            {t.projects.demoLabel}
                            <ArrowUpRight size={12} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
