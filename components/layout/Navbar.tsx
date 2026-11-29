"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X, MessageSquare } from "lucide-react";
import { useLang } from "@/lib/context";
import { cn, scrollToId } from "@/lib/utils";
import { HandCircle } from "@/components/ui/HandArrow";

const DESKTOP_LINKS = ["hero", "about", "projects", "experience", "process"] as const;
const MOBILE_LINKS = ["hero", "about", "services", "projects", "experience", "process", "tech", "testimonials", "faq"] as const;
const SECTION_IDS = ["hero", "about", "services", "projects", "experience", "process", "tech", "testimonials", "faq", "cta"];

type LinkId = (typeof MOBILE_LINKS)[number];

export function Navbar() {
  const { t, lang, toggleLang } = useLang();
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState<string>("hero");

  useEffect(() => {
    setMounted(true);
    const update = () => {
      setScrolled(window.scrollY > 12);
      const threshold = window.scrollY + window.innerHeight * 0.35;
      let current = "hero";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= threshold) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const label = (id: LinkId) => (id === "hero" ? t.nav.home : t.nav[id]);

  const go = (id: string) => {
    setMobileOpen(false);
    scrollToId(id);
  };

  const isDark = theme === "dark";

  const iconBtn =
    "flex items-center justify-center w-8 h-8 rounded-lg text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--soft)] transition-colors";

  return (
    <>
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "sticky top-0 z-50 backdrop-blur-xl transition-[border-color] duration-300 border-b",
          scrolled ? "border-[var(--border)]" : "border-transparent"
        )}
        style={{ background: "var(--nav-bg)" }}
      >
        <div className="column flex items-center justify-between h-16">
          <button
            onClick={() => go("hero")}
            className="font-sans font-black text-lg tracking-tighter text-[var(--ink)]"
            aria-label="Hermann Mandaba"
          >
            HM<span className="text-[var(--accent)]">.</span>
          </button>

          <ul className="hidden md:flex items-center gap-1">
            {DESKTOP_LINKS.map((id) => (
              <li key={id}>
                <button
                  onClick={() => go(id)}
                  className={cn(
                    "relative px-3.5 py-1.5 text-[13px] transition-colors",
                    active === id ? "text-[var(--ink)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
                  )}
                >
                  {active === id && (
                    <motion.span layoutId="nav-circle" className="absolute inset-0 -mx-1 -my-0.5">
                      <HandCircle className="w-full h-full" />
                    </motion.span>
                  )}
                  <span className="relative">{label(id)}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <button onClick={toggleLang} className={cn(iconBtn, "hidden md:flex text-[11px] font-semibold")}>
              {lang === "fr" ? "EN" : "FR"}
            </button>
            {mounted && (
              <button
                onClick={() => setTheme(isDark ? "light" : "dark")}
                className={iconBtn}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
              </button>
            )}
            <button
              onClick={() => go("cta")}
              className="hidden md:inline-flex items-center gap-1.5 ml-2 px-3.5 py-2 text-xs font-medium rounded-lg bg-[var(--ink)] text-[var(--bg)] hover:opacity-85 transition-opacity"
            >
              <MessageSquare size={13} />
              {t.nav.cta}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={cn(iconBtn, "md:hidden")}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-16 z-40 bg-[var(--bg)] px-6 pb-8 overflow-y-auto md:hidden"
          >
            <nav className="flex flex-col">
              {MOBILE_LINKS.map((id, i) => (
                <motion.button
                  key={id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => go(id)}
                  className={cn(
                    "text-left font-serif text-3xl py-3 border-b border-[var(--border)]",
                    active === id ? "text-[var(--accent)]" : "text-[var(--ink)]"
                  )}
                >
                  {label(id)}
                </motion.button>
              ))}
            </nav>
            <div className="flex items-center gap-3 mt-6">
              <button
                onClick={toggleLang}
                className="w-10 h-10 rounded-lg border border-[var(--border)] text-sm font-semibold text-[var(--ink)]"
              >
                {lang === "fr" ? "EN" : "FR"}
              </button>
              <button
                onClick={() => go("cta")}
                className="flex-1 inline-flex items-center justify-center gap-2 h-10 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-sm font-medium"
              >
                <MessageSquare size={14} />
                {t.nav.cta}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
