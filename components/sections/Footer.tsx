"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { useLang } from "@/lib/context";

const NAV_HREFS = ["#about", "#tech", "#projects", "#process", "#testimonials", "#faq"];

const socials = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/hermann-mandaba-547121371", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/hermanmandaba", label: "GitHub" },
  { icon: Mail, href: "mailto:mandabaherman@gmail.com", label: "Email" },
];

export function Footer() {
  const { t } = useLang();

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: "smooth" });
  };

  return (
    <footer
      className="border-t border-[var(--border)]"
      style={{ background: "color-mix(in srgb, var(--ink) 4%, var(--cream))" }}
    >
      <div className="container-custom pt-16 pb-8">
        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[var(--border)] mb-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <button
              onClick={() => scrollTo("#hero")}
              className="font-display font-extrabold text-lg tracking-tight text-[var(--ink)] hover:opacity-80 transition-opacity mb-4 block"
            >
              <span style={{ color: "var(--violet)" }}>H</span>M
            </button>
            <p className="text-sm text-[var(--muted)] leading-relaxed mb-6 max-w-xs">
              {t.footer.bio}
            </p>
            <div className="flex gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center border rounded-lg text-[var(--muted)] transition-all hover:text-[var(--violet)] hover:border-[var(--violet)] hover:bg-[var(--violet-dim)]"
                  style={{ borderColor: "var(--border)" }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 1 */}
          <div>
            <h4 className="font-display font-bold text-sm text-[var(--ink)] mb-5 tracking-wide">
              {t.footer.col1Title}
            </h4>
            <ul className="flex flex-col gap-3">
              {t.footer.col1Links.map((link, i) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(NAV_HREFS[i] ?? "#")}
                    className="text-sm text-[var(--muted)] hover:text-[var(--violet)] transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="font-display font-bold text-sm text-[var(--ink)] mb-5 tracking-wide">
              {t.footer.col2Title}
            </h4>
            <ul className="flex flex-col gap-3">
              {t.footer.col2Links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-[var(--muted)] hover:text-[var(--violet)] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="font-display font-bold text-sm text-[var(--ink)] mb-5 tracking-wide">
              {t.footer.col3Title}
            </h4>
            <ul className="flex flex-col gap-3">
              {t.footer.col3Links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="text-sm text-[var(--muted)] hover:text-[var(--violet)] transition-colors break-all"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-[var(--muted)]">
            {t.footer.copyright.split("Hermann Mandaba").map((part, i, arr) => (
              i < arr.length - 1 ? (
                <span key={i}>
                  {part}
                  <span style={{ color: "var(--violet)", fontWeight: 500 }}>Hermann Mandaba</span>
                </span>
              ) : (
                <span key={i}>{part}</span>
              )
            ))}
          </p>
          <p className="text-xs text-[var(--muted)]">{t.footer.legal}</p>
        </div>
      </div>
    </footer>
  );
}
