"use client";

import { useRef, useEffect } from "react";
import { useLang } from "@/lib/context";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  const { t, lang } = useLang();
  const list = testimonials[lang];
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const posRef = useRef(0);

  const repeated = [...list, ...list, ...list];

  // Infinite auto-scroll, paused on hover
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animId: number;
    const step = () => {
      if (!pausedRef.current) {
        posRef.current += 0.4;
        const oneSet = track.scrollWidth / 3;
        if (posRef.current >= oneSet) posRef.current = 0;
        track.style.transform = `translateX(-${posRef.current}px)`;
      }
      animId = requestAnimationFrame(step);
    };
    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <section id="testimonials" className="section-y overflow-hidden">
      <div className="column">
        <SectionHeading title={t.testimonials.title} subtitle={t.testimonials.subtitle} />

        <div
          className="overflow-hidden"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <div
            ref={trackRef}
            className="flex gap-4 will-change-transform py-4"
            style={{ width: "max-content" }}
            onMouseEnter={() => (pausedRef.current = true)}
            onMouseLeave={() => (pausedRef.current = false)}
          >
            {repeated.map((item, i) => (
              <figure
                key={`${item.id}-${i}`}
                className="flex-shrink-0 w-[290px] flex flex-col p-5 rounded-2xl border border-[var(--border)] bg-[var(--card)]"
                style={{ boxShadow: "var(--shadow)" }}
              >
                <span className="font-serif text-4xl leading-none text-[var(--accent)]">&ldquo;</span>
                <blockquote className="mt-1 text-[13px] leading-relaxed text-[var(--muted)] flex-1">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 pt-4 border-t border-[var(--border)]">
                  <span className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold bg-[var(--accent-soft)] text-[var(--accent)]">
                    {item.initials}
                  </span>
                  <span>
                    <span className="block text-xs font-semibold text-[var(--ink)]">{item.name}</span>
                    <span className="block text-[10px] text-[var(--muted)]">
                      {item.role} — {item.company}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
