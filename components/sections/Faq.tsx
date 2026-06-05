"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { useLang } from "@/lib/context";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { faqItems } from "@/lib/data";

export function Faq() {
  const { t, lang } = useLang();
  const items = faqItems[lang];
  const [openId, setOpenId] = useState<string | null>(null);

  const scrollToCta = () => {
    const el = document.querySelector("#cta");
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: "smooth" });
  };

  return (
    <section id="faq" className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionLabel>{t.faq.sectionLabel}</SectionLabel>
            <h2
              className="font-display font-bold leading-none tracking-tight mb-5"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--ink)", letterSpacing: "-0.03em" }}
            >
              {t.faq.titleLine1}
              <br />
              <em className="not-italic" style={{ color: "var(--violet)" }}>
                {t.faq.titleHighlight}
              </em>
              {t.faq.titleLine3}
            </h2>
            <p className="text-[var(--muted)] leading-relaxed mb-8">{t.faq.subtitle}</p>
            <button
              onClick={scrollToCta}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[var(--violet)] text-white rounded-xl hover:bg-[var(--violet-light)] transition-all hover:-translate-y-0.5 shadow-[0_6px_24px_color-mix(in_srgb,var(--violet)_25%,transparent)]"
            >
              {t.faq.cta}
              <ArrowRight size={14} />
            </button>
          </motion.div>

          {/* Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="border-b border-[var(--border)] last:border-b-0"
                >
                  <button
                    className="flex justify-between items-center w-full py-5 text-left group"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                  >
                    <span
                      className="font-display font-semibold text-sm pr-4 transition-colors group-hover:text-[var(--violet)]"
                      style={{ color: isOpen ? "var(--violet)" : "var(--ink)" }}
                    >
                      {item.question}
                    </span>
                    <span
                      className="w-7 h-7 flex-shrink-0 flex items-center justify-center rounded-lg border transition-all"
                      style={{
                        borderColor: isOpen ? "var(--violet)" : "var(--border)",
                        background: isOpen ? "var(--violet)" : "transparent",
                        color: isOpen ? "#fff" : "var(--muted)",
                      }}
                    >
                      {isOpen ? <Minus size={12} /> : <Plus size={12} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="text-sm text-[var(--muted)] leading-relaxed pb-5">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
