"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageSquare, ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { useLang } from "@/lib/context";
import { scrollToId } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

export const SOCIALS = [
  { icon: Github, href: "https://github.com/hermanmandaba", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/hermann-mandaba-547121371", label: "LinkedIn" },
  { icon: Mail, href: "mailto:mandabaherman@gmail.com", label: "Email" },
];

export function Hero() {
  const { t } = useLang();

  return (
    <section id="hero" className="pt-16 sm:pt-24 pb-16 sm:pb-20">
      <div className="column">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.05}
          className="flex items-center gap-4 mb-5"
        >
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-[var(--accent-soft)] border border-[var(--border)] flex-shrink-0">
            <Image src="/profile.png" alt="Hermann Mandaba" fill sizes="80px" className="object-cover" priority />
          </div>
          <span className="font-serif text-[var(--ink)] leading-none" style={{ fontSize: "clamp(1.9rem, 4vw, 2.6rem)" }}>
            <span className="text-[var(--accent)]">H</span>ermann <span className="text-[var(--accent)]">M</span>andaba
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.15}
          className="font-serif text-[var(--ink)] leading-[1.1] tracking-tight max-w-2xl"
          style={{ fontSize: "clamp(2.1rem, 5vw, 3.3rem)" }}
        >
          {t.hero.titleLine1}
          <br />
          {t.hero.titleLine2Before}{" "}
          <span
            className="inline-flex items-center justify-center align-middle -rotate-6 mx-1 w-[1.4em] h-[1.4em] p-[0.12em] rounded-[3px] shadow-[0_4px_10px_rgba(0,0,0,0.12)]"
            style={{ background: "var(--note)" }}
          >
            <span className="font-hand text-[0.26em] leading-[1.05] text-center text-neutral-800">
              {t.hero.note}
            </span>
          </span>{" "}
          {t.hero.titleLine2After}
          <br />
          <span className="text-[var(--faint)]">{t.hero.titleMuted}</span>
        </motion.h1>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.3}
          className="mt-10 flex flex-wrap items-center justify-between gap-6"
        >
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => scrollToId("cta")}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-all hover:-translate-y-0.5 shadow-[0_8px_24px_-6px_var(--accent)]"
            >
              <MessageSquare size={15} />
              {t.hero.cta1}
            </button>
            <button
              onClick={() => scrollToId("projects")}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg text-[var(--ink)] bg-[var(--card)] border border-[var(--border)] hover:border-[var(--ink)] transition-all hover:-translate-y-0.5"
              style={{ boxShadow: "var(--shadow)" }}
            >
              {t.hero.cta2}
              <ArrowDown size={14} />
            </button>
          </div>

          <div className="flex items-center gap-1">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                aria-label={label}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-[var(--muted)] hover:text-[var(--accent)] hover:bg-[var(--soft)] transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
