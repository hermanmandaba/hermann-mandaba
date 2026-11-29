"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}

export function SectionHeading({ title, subtitle, align = "center", className }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(align === "center" ? "text-center mx-auto" : "text-left", "max-w-xl mb-12", className)}
    >
      <h2
        className="font-serif text-[var(--ink)] leading-[1.05] tracking-tight"
        style={{ fontSize: "clamp(2.1rem, 4.5vw, 2.9rem)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--muted)]">{subtitle}</p>
      )}
    </motion.div>
  );
}
