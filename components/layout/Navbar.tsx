"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useLang } from "@/lib/context";
import { cn } from "@/lib/utils";

const NAV_SECTIONS = [
  { key: "about" as const, href: "#about" },
  { key: "tech" as const, href: "#tech" },
  { key: "projects" as const, href: "#projects" },
  { key: "process" as const, href: "#process" },
  { key: "testimonials" as const, href: "#testimonials" },
  { key: "faq" as const, href: "#faq" },
] as const;

const SECTION_IDS = ["about", "tech", "projects", "process", "testimonials", "faq", "cta"] as const;
const NAVBAR_HEIGHT = 72;

export function Navbar() {
  const { t, lang, toggleLang } = useLang();
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    setMounted(true);

    const updateState = () => {
      setScrolled(window.scrollY > 20);

      const threshold = window.scrollY + window.innerHeight * 0.35;
      let current = "";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= threshold) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateState();
    window.addEventListener("scroll", updateState, { passive: true });
    return () => window.removeEventListener("scroll", updateState);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (!el) return;

    const sectionEl = el as HTMLElement;
    /* We scroll so the section's first content (just past the top padding) lands
       right below the navbar, giving maximum visible section info on entry. */
    const paddingTop = parseInt(getComputedStyle(sectionEl).paddingTop) || 80;
    const target =
      sectionEl.getBoundingClientRect().top +
      window.scrollY -
      NAVBAR_HEIGHT +
      Math.max(0, paddingTop - 24);

    window.scrollTo({ top: Math.max(0, target), behavior: "smooth" });
  };

  const isDark = theme === "dark";

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 px-5",
          "backdrop-blur-xl border-b transition-all duration-300",
          scrolled ? "border-[var(--border)]" : "border-transparent",
          "nav-bg"
        )}
      >
        <div className="container-custom flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => scrollTo("#hero")}
            className="font-display font-extrabold text-lg tracking-tight text-[var(--ink)] hover:opacity-80 transition-opacity"
          >
            <span style={{ color: "var(--violet)" }}>H</span>M
          </button>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8 list-none">
            {NAV_SECTIONS.map(({ key, href }) => {
              const isActive = activeSection === key;
              return (
                <li key={key}>
                  <button
                    onClick={() => scrollTo(href)}
                    className={cn(
                      "relative text-sm font-normal pb-1 transition-colors",
                      isActive
                        ? "text-[var(--ink)]"
                        : "text-[var(--muted)] hover:text-[var(--ink)]"
                    )}
                  >
                    {t.nav[key]}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute bottom-0 left-0 right-0 h-px rounded-full"
                        style={{ background: "var(--violet)" }}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleLang}
              className={cn(
                "hidden md:flex items-center justify-center w-9 h-9",
                "border rounded-lg text-xs font-semibold transition-all",
                "border-[var(--border)] text-[var(--ink)]",
                "hover:bg-[var(--violet-dim)] hover:border-[var(--violet)] hover:text-[var(--violet)]"
              )}
              title="Toggle language"
            >
              {lang === "fr" ? "EN" : "FR"}
            </button>

            {mounted && (
              <button
                onClick={() => setTheme(isDark ? "light" : "dark")}
                className={cn(
                  "flex items-center justify-center w-9 h-9",
                  "border rounded-lg transition-all",
                  "border-[var(--border)] text-[var(--ink)]",
                  "hover:bg-[var(--violet-dim)] hover:border-[var(--violet)] hover:text-[var(--violet)]"
                )}
                title="Toggle theme"
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
              </button>
            )}

            <button
              onClick={() => scrollTo("#cta")}
              className={cn(
                "hidden md:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium",
                "bg-[var(--violet)] text-white border border-[var(--violet)] rounded-xl",
                "hover:bg-[var(--violet-light)] hover:border-[var(--violet-light)]",
                "transition-all hover:-translate-y-0.5",
                "shadow-[0_4px_20px_color-mix(in_srgb,var(--violet)_25%,transparent)]"
              )}
            >
              {t.nav.cta}
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex md:hidden items-center justify-center w-9 h-9 border rounded-lg border-[var(--border)] text-[var(--ink)]"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[var(--cream)] flex flex-col pt-20 px-8 pb-8"
          >
            <nav className="flex flex-col gap-0">
              {NAV_SECTIONS.map(({ key, href }, i) => {
                const isActive = activeSection === key;
                return (
                  <motion.button
                    key={key}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => scrollTo(href)}
                    className={cn(
                      "text-left font-display text-2xl font-bold py-4 border-b border-[var(--border)] transition-colors",
                      isActive ? "text-[var(--violet)]" : "text-[var(--ink)] hover:text-[var(--violet)]"
                    )}
                  >
                    {isActive && (
                      <span className="inline-block w-2 h-2 rounded-full bg-[var(--violet)] mr-3 mb-0.5" />
                    )}
                    {t.nav[key]}
                  </motion.button>
                );
              })}
            </nav>
            <div className="flex gap-3 mt-8">
              <button
                onClick={toggleLang}
                className="flex items-center justify-center w-10 h-10 border rounded-lg text-sm font-semibold border-[var(--border)] text-[var(--ink)]"
              >
                {lang === "fr" ? "EN" : "FR"}
              </button>
              {mounted && (
                <button
                  onClick={() => setTheme(isDark ? "light" : "dark")}
                  className="flex items-center justify-center w-10 h-10 border rounded-lg border-[var(--border)] text-[var(--ink)]"
                >
                  {isDark ? <Sun size={16} /> : <Moon size={16} />}
                </button>
              )}
            </div>
            <button
              onClick={() => scrollTo("#cta")}
              className="mt-4 px-6 py-3 bg-[var(--violet)] text-white rounded-xl font-medium text-sm"
            >
              {t.nav.cta}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
