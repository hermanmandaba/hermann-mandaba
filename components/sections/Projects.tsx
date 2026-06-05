"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { useLang } from "@/lib/context";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Projects() {
  const { t, lang } = useLang();
  const projectList = projects[lang];
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    return () => el.removeEventListener("scroll", checkScroll);
  }, [checkScroll]);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.querySelector("article")?.offsetWidth ?? 340;
    el.scrollBy({ left: dir === "left" ? -(cardWidth + 20) : cardWidth + 20, behavior: "smooth" });
  };

  return (
    <section id="projects" className="section-padding bg-[var(--surface)]">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <SectionLabel centered>{t.projects.sectionLabel}</SectionLabel>
          <h2
            className="font-display font-bold leading-none tracking-tight mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--ink)", letterSpacing: "-0.03em" }}
          >
            {t.projects.titleLine1}{" "}
            <em className="not-italic" style={{ color: "var(--violet)" }}>
              {t.projects.titleHighlight}
            </em>
            {t.projects.titleLine3}
          </h2>
          <p className="text-[var(--muted)] max-w-sm mx-auto leading-relaxed text-sm sm:text-base">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Scroll controls */}
        <div className="flex justify-end gap-2 mb-4">
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className={cn(
              "w-9 h-9 rounded-full border flex items-center justify-center transition-all",
              canScrollLeft
                ? "border-[var(--violet)] text-[var(--violet)] hover:bg-[var(--violet-dim)]"
                : "border-[var(--border)] text-[var(--muted)] opacity-40 cursor-not-allowed"
            )}
            aria-label="Précédent"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className={cn(
              "w-9 h-9 rounded-full border flex items-center justify-center transition-all",
              canScrollRight
                ? "border-[var(--violet)] text-[var(--violet)] hover:bg-[var(--violet-dim)]"
                : "border-[var(--border)] text-[var(--muted)] opacity-40 cursor-not-allowed"
            )}
            aria-label="Suivant"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Scrollable cards */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {projectList.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 flex-shrink-0 snap-start flex flex-col"
              style={{
                background: "var(--card)",
                borderColor: "var(--border)",
                width: "clamp(280px, 85vw, 360px)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 20px 50px rgba(0,0,0,0.1)";
                (e.currentTarget as HTMLElement).style.borderColor = "var(--violet)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              }}
            >
              {/* Thumbnail */}
              <div
                className="w-full flex items-center justify-center relative overflow-hidden"
                style={{
                  background: "var(--violet-dim)",
                  aspectRatio: "16/8",
                  fontSize: "3.5rem",
                }}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <span>{project.emoji}</span>
                )}
                <span
                  className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-xs font-medium backdrop-blur-md border border-[var(--border)]"
                  style={{
                    background: "color-mix(in srgb, var(--card) 90%, transparent)",
                    color: "var(--muted)",
                  }}
                >
                  {project.year}
                </span>
              </div>

              {/* Body */}
              <div className="p-5 flex flex-col flex-1">
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md text-xs font-medium"
                      style={{ background: "var(--violet-dim)", color: "var(--violet)" }}
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span
                      className="px-2 py-0.5 rounded-md text-xs font-medium"
                      style={{ background: "var(--violet-dim)", color: "var(--violet)" }}
                    >
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>

                <h3 className="font-display font-bold text-base text-[var(--ink)] mb-2 leading-tight">
                  {project.title}
                </h3>
                <p className="text-xs text-[var(--muted)] leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                {/* Owner */}
                {project.ownerName && (
                  <div className="flex items-center gap-2 mb-4 pb-4 border-b border-[var(--border)]">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0"
                      style={{ background: project.ownerColor ?? "var(--violet)" }}
                    >
                      {project.ownerInitials}
                    </div>
                    <div>
                      <div className="text-xs font-medium text-[var(--ink)]">{project.ownerName}</div>
                      <div className="text-[10px] text-[var(--muted)]">{t.projects.ownerLabel}</div>
                    </div>
                  </div>
                )}

                {/* Links */}
                <div className="flex gap-2 mt-auto">
                  {project.demoUrl && project.demoUrl !== "#" && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-[var(--violet)] text-white hover:bg-[var(--violet-light)] transition-all"
                    >
                      <ExternalLink size={11} />
                      {t.projects.demoLabel}
                    </a>
                  )}
                  {project.githubUrl && project.githubUrl !== "#" && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[var(--border)] text-[var(--muted)] hover:border-[var(--violet)] hover:text-[var(--violet)] transition-all"
                    >
                      <Github size={11} />
                      {t.projects.githubLabel}
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Scroll indicator dots */}
        <div className="flex justify-center gap-1.5 mt-5">
          {projectList.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                const el = scrollRef.current;
                if (!el) return;
                const cards = el.querySelectorAll("article");
                cards[i]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
              }}
              className="w-1.5 h-1.5 rounded-full transition-all"
              style={{ background: "var(--border)" }}
              aria-label={`Projet ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
