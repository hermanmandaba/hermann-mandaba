"use client";

import { motion } from "framer-motion";
import { Globe, LayoutDashboard, Server, Megaphone } from "lucide-react";
import { useLang } from "@/lib/context";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * One photo per service card, in the same order as `t.services.items`.
 * Free photos from Unsplash (Unsplash License), served from their CDN.
 */
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?w=800&q=75&auto=format&fit=crop`;

const MEDIA = [
  { image: unsplash("1780253256194-34e5867ccb8c"), icon: Globe, credit: "Alicia Christin Gerald" }, // web development
  { image: unsplash("1551288049-bebda4e38f71"), icon: LayoutDashboard, credit: "Luke Chesser" }, // SaaS dashboards
  { image: unsplash("1584949091598-c31daaaa4aa9"), icon: Server, credit: "Mitchell Luo" }, // APIs & backend
  { image: unsplash("1745848413078-f85af10e5bf2"), icon: Megaphone, credit: "dlxmedia.hu" }, // branding / social media
];

export function Services() {
  const { t } = useLang();

  return (
    <section id="services" className="section-y">
      <div className="column">
        <SectionHeading title={t.services.title} subtitle={t.services.subtitle} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-[620px] mx-auto">
          {t.services.items.map((service, i) => {
            const { image, icon: Icon, credit } = MEDIA[i % MEDIA.length];
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group p-2 rounded-2xl bg-[var(--soft)] border border-[var(--border)] hover:-translate-y-1 transition-transform"
              >
                <div className="relative h-44 rounded-xl overflow-hidden bg-[var(--border)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image}
                    alt={service.title}
                    title={`Photo : ${credit} / Unsplash`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  <span className="absolute left-3 bottom-3 w-9 h-9 rounded-xl flex items-center justify-center bg-white/90 text-[var(--accent)] shadow-md backdrop-blur-sm">
                    <Icon size={17} strokeWidth={1.8} />
                  </span>
                </div>
                <div className="px-3 pt-3 pb-3">
                  <h3 className="font-serif text-xl text-[var(--ink)] leading-tight">{service.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{service.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
