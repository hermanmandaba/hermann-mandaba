"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { useLang } from "@/lib/context";
import { cn } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

const CLIENT_LOGOS = [
  { name: "IKOUE", url: "https://www.ikoue.com/en" },
  { name: "BLANCHEMIND", url: "https://www.blanchemind.com/" },
  { name: "YANN OUAFETE", url: "https://yannouafete.com/" },
  { name: "EDEV", url: "https://www.edev-ca.com/" },
  { name: "ADEV", url: "https://arnaudbayale.vercel.app/" },
  { name: "CAFRINA", url: "https://www.cafrina.com/fr" },
];

export function Hero() {
  const { t } = useLang();

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: "smooth" });
    }
  };

  const duplicated = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Background grid */}
      <div className="hero-grid" />

      {/* Radial gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 60% 50%, color-mix(in srgb, var(--violet) 8%, transparent), transparent)",
        }}
      />

      <div className="container-custom w-full pt-24 pb-8 relative z-10">
        <div className="max-w-4xl xl:max-w-5xl mx-auto flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.1}
            className="flex flex-wrap items-center justify-center gap-2 mb-8 px-4 py-2 border border-[var(--border)] rounded-full text-[10px] sm:text-xs font-normal text-[var(--muted)] backdrop-blur-sm max-w-full text-center"
            style={{ background: "color-mix(in srgb, var(--card) 60%, transparent)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" />
            <span>{t.hero.badge}</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.2}
            className="font-display font-extrabold leading-tight tracking-tighter mb-8"
            style={{ fontSize: "clamp(2.6rem, 4.2vw, 5.5rem)", color: "var(--ink)" }}
          >
            {t.hero.titleLine1}
            <br />
            <em className="not-italic" style={{ color: "var(--violet)" }}>
              {t.hero.titleHighlight}
            </em>
            <br />
            {t.hero.titleLine3}
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.35}
            className="text-base sm:text-xl xl:text-2xl font-light leading-relaxed mb-10 max-w-2xl xl:max-w-3xl"
            style={{ color: "var(--muted)" }}
          >
            {t.hero.description}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.5}
            className="flex gap-3 flex-wrap justify-center mb-16"
          >
            <button
              onClick={() => scrollTo("#projects")}
              className={cn(
                "inline-flex items-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 text-sm font-medium",
                "bg-[var(--violet)] text-white border border-[var(--violet)] rounded-xl",
                "hover:bg-[var(--violet-light)] hover:border-[var(--violet-light)]",
                "transition-all hover:-translate-y-0.5",
                "shadow-[0_8px_30px_color-mix(in_srgb,var(--violet)_28%,transparent)]"
              )}
            >
              {t.hero.cta1}
              <ArrowRight size={15} />
            </button>
            <button
              onClick={() => scrollTo("#cta")}
              className={cn(
                "inline-flex items-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 text-sm font-medium",
                "bg-transparent border border-[var(--border)] rounded-xl",
                "text-[var(--ink)]",
                "hover:border-[var(--violet)] hover:text-[var(--violet)]",
                "transition-all hover:-translate-y-0.5"
              )}
            >
              <Mail size={15} />
              {t.hero.cta2}
            </button>
          </motion.div>
        </div>
      </div>

      {/* Client logos marquee */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={0.65}
        className="relative z-10 w-full overflow-hidden py-6 border-t border-b border-[var(--border)]"
        style={{ background: "color-mix(in srgb, var(--card) 50%, transparent)" }}
      >
        <p className="text-center text-xs uppercase tracking-widest text-[var(--muted)] mb-5 px-4">
          {t.hero.clientsLabel}
        </p>
        <div className="flex">
          <div className="flex gap-12 animate-marquee-clients whitespace-nowrap min-w-max">
            {duplicated.map((client, i) => (
              <a
                key={i}
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-2 py-1 cursor-pointer"
              >
                <span
                  className="font-display font-bold tracking-wider text-sm sm:text-base transition-colors"
                  style={{ color: "var(--muted)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--violet)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--muted)";
                  }}
                >
                  {client.name}
                </span>
                <span
                  className="w-1 h-1 rounded-full opacity-30"
                  style={{ background: "var(--muted)" }}
                />
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
