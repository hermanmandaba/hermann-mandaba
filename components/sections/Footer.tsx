"use client";

import { useLang } from "@/lib/context";
import { SOCIALS } from "@/components/sections/Hero";

export function Footer() {
  const { t } = useLang();

  return (
    <footer className="relative z-[1] pt-8 pb-12">
      <div className="column flex flex-col items-center gap-4 text-center">
        <p className="text-[11px] text-[var(--faint)]">{t.footer.copyright}</p>
        <div className="flex gap-1">
          {SOCIALS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              aria-label={label}
              className="w-7 h-7 flex items-center justify-center rounded-md border border-[var(--border)] text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
            >
              <Icon size={13} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
