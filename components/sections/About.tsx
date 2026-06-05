"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLang } from "@/lib/context";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function About() {
  const { t } = useLang();

  return (
    <section id="about" className="section-padding bg-[var(--surface)]">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image col */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center md:justify-start"
          >
            <div
              className="relative w-full max-w-sm aspect-square rounded-3xl overflow-hidden"
              style={{ background: "var(--violet-dim)" }}
            >
              <Image src="/profile.png" alt="Hermann Mandaba" fill className="object-cover" />
            </div>
          </motion.div>

          {/* Content col */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            <SectionLabel>{t.about.sectionLabel}</SectionLabel>
            <h2
              className="font-display font-bold leading-none tracking-tight mb-6"
              style={{
                fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                color: "var(--ink)",
                letterSpacing: "-0.03em",
              }}
            >
              {t.about.titleLine1}
              <br />
              <em className="not-italic" style={{ color: "var(--violet)" }}>
                {t.about.titleHighlight}
              </em>
              {t.about.titleLine3}
            </h2>

            <p className="text-[var(--muted)] leading-relaxed mb-4 text-sm sm:text-base">{t.about.p1}</p>
            <p className="text-[var(--muted)] leading-relaxed mb-6 text-sm sm:text-base">{t.about.p2}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
