"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { useLang } from "@/lib/context";
import { faqItems } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function Faq() {
  const { t, lang } = useLang();
  const items = faqItems[lang];
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="faq" className="section-y">
      <div className="column">
        <SectionHeading title={t.faq.title} subtitle={t.faq.subtitle} />

        <div className="max-w-[600px] mx-auto flex flex-col gap-2.5">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={cn(
                  "rounded-xl border bg-[var(--card)] transition-colors",
                  isOpen ? "border-[var(--accent)]" : "border-[var(--border)]"
                )}
              >
                <button
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-medium text-[var(--ink)]">{item.question}</span>
                  <Plus
                    size={16}
                    className={cn(
                      "flex-shrink-0 transition-transform duration-300",
                      isOpen ? "rotate-45 text-[var(--accent)]" : "text-[var(--muted)]"
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-[13px] leading-relaxed text-[var(--muted)]">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
