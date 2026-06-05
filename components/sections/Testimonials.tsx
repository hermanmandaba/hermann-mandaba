"use client";

import { useRef, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/lib/context";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  const { t, lang } = useLang();
  const list = testimonials[lang];
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const posRef = useRef(0);

  const repeated = [...list, ...list, ...list];

  const scrollToCta = () => {
    const el = document.querySelector("#cta");
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: "smooth" });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const speed = 0.45;
    let animId: number;

    const step = () => {
      if (!pausedRef.current) {
        posRef.current += speed;
        const oneSet = track.scrollWidth / 3;
        if (posRef.current >= oneSet) {
          posRef.current = 0;
        }
        track.style.transform = `translateX(-${posRef.current}px)`;
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <section id="testimonials" className="section-padding bg-[var(--surface)] overflow-hidden">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-14">
          <SectionLabel centered>{t.testimonials.sectionLabel}</SectionLabel>
          <h2
            className="font-display font-bold leading-tight tracking-tight mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--ink)", letterSpacing: "-0.03em" }}
          >
            {t.testimonials.titleLine1}{" "}
            <em className="not-italic" style={{ color: "var(--violet)" }}>
              {t.testimonials.titleHighlight}
            </em>
            {t.testimonials.titleLine3}
          </h2>
          <p className="text-[var(--muted)] max-w-lg mx-auto leading-relaxed text-sm sm:text-base">
            {t.testimonials.subtitle}
          </p>
        </div>
      </div>

      {/* Infinite scrolling marquee — full width */}
      <div
        className="relative overflow-hidden mb-14"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div
          ref={trackRef}
          className="flex gap-4 will-change-transform"
          style={{ width: "max-content" }}
          onMouseEnter={() => { pausedRef.current = true; }}
          onMouseLeave={() => { pausedRef.current = false; }}
        >
          {repeated.map((item, i) => (
            <div
              key={`${item.id}-${i}`}
              className="flex-shrink-0 p-6 rounded-2xl border transition-all"
              style={{
                background: "var(--card)",
                borderColor: "var(--border)",
                width: "300px",
              }}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: item.rating }).map((_, j) => (
                  <span key={j} className="text-amber-400 text-sm">★</span>
                ))}
              </div>

              {/* Quote */}
              <p
                className="text-xs leading-relaxed mb-5 italic"
                style={{ color: "var(--muted)" }}
              >
                &ldquo;{item.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold font-display flex-shrink-0"
                  style={{ background: "var(--violet-dim)", color: "var(--violet)" }}
                >
                  {item.initials}
                </div>
                <div>
                  <div
                    className="font-display font-bold text-xs"
                    style={{ color: "var(--ink)" }}
                  >
                    {item.name}
                  </div>
                  <div
                    className="text-[10px]"
                    style={{ color: "var(--muted)" }}
                  >
                    {item.role} — {item.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA button */}
      <div className="flex justify-center">
        <button
          onClick={scrollToCta}
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[var(--violet)] text-white rounded-xl hover:bg-[var(--violet-light)] transition-all hover:-translate-y-0.5 shadow-[0_6px_24px_color-mix(in_srgb,var(--violet)_25%,transparent)]"
        >
          {t.testimonials.cta}
          <ArrowRight size={14} />
        </button>
      </div>
    </section>
  );
}
