"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/context";
import { projects } from "@/lib/data";
import type { Project } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { HandArrow } from "@/components/ui/HandArrow";
import { ProjectPlaceholder } from "@/components/ui/ProjectPlaceholder";
import { cn } from "@/lib/utils";

type Client = { name: string; url: string; logo?: string; wide?: boolean };

const CLIENTS: Client[] = [
  { name: "Magasins Riad", url: "https://magasinriad.com", logo: "/clients/magasins-riad.png", wide: true },
  { name: "Cafrina", url: "https://www.cafrina.com/fr", logo: "/clients/cafrina.jpg" },
  { name: "Ikoue", url: "https://www.ikoue.com/en", logo: "/clients/ikoue.png" },
  { name: "Blanchemind", url: "https://www.blanchemind.com/", logo: "/clients/blanchemind.png" },
  { name: "Yann Ouafete", url: "https://yannouafete.com/", logo: "/clients/yann-ouafete.jpg" },
  { name: "EDEV", url: "https://www.edev-ca.com/", logo: "/clients/edev.jpg" },
  { name: "ADEV", url: "https://arnaudbayale.vercel.app/" },
];

function ClientLogo({ client }: { client: Client }) {
  if (client.logo && client.wide) {
    // This logo already contains the company name
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={client.logo} alt={client.name} className="h-8 w-auto object-contain" loading="lazy" />;
  }
  return (
    <>
      {client.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={client.logo} alt="" className="w-7 h-7 rounded-lg object-cover" loading="lazy" />
      ) : (
        <span className="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold bg-[var(--ink)] text-[var(--bg)]">
          {client.name.charAt(0)}
        </span>
      )}
      <span>{client.name}</span>
    </>
  );
}

interface CollageItemProps {
  project: Project;
  label: string;
  delay: number;
  /** Position and width of the item inside the collage */
  className: string;
  /** Tilt of the screenshot card */
  cardClassName?: string;
  /** Where the title sits relative to the card */
  labelClassName: string;
  arrowStyle: React.CSSProperties;
}

/** A screenshot card with its hand-written title anchored to it, so they always line up. */
function CollageItem({ project, label, delay, className, cardClassName, labelClassName, arrowStyle }: CollageItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay }}
      className={cn("absolute hover:z-20", className)}
    >
      <a
        href={project.demoUrl ?? project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "block p-2 rounded-2xl bg-[var(--soft)] border border-[var(--border)] hover:scale-[1.03] hover:rotate-0 transition-transform duration-300",
          cardClassName
        )}
        style={{ boxShadow: "var(--shadow)" }}
      >
        <BrowserFrame
          src={project.image}
          alt={project.title}
          url={project.demoUrl}
          fallback={<ProjectPlaceholder title={project.title} />}
        />
      </a>
      <div className={cn("hidden sm:flex absolute items-end gap-1 pointer-events-none", labelClassName)}>
        <span className="font-hand text-lg lg:text-xl leading-none text-[var(--ink)] whitespace-nowrap">{label}</span>
        <HandArrow className="w-9 h-5 flex-shrink-0" style={arrowStyle} />
      </div>
    </motion.div>
  );
}

export function About() {
  const { t, lang } = useLang();
  // The collage shows the three delivered projects.
  const byId = (id: string) => projects[lang].find((p) => p.id === id);
  const left = byId("cafrina");
  const right = byId("portfolio");
  const center = byId("magasinriad");

  return (
    <section id="about" className="section-y">
      <div className="column">
        <SectionHeading title={t.about.title} />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="-mt-6 text-center max-w-lg mx-auto text-[15px] leading-relaxed text-[var(--muted)]"
        >
          {t.about.hello}  {t.about.intro1}{" "}
          <strong className="font-semibold text-[var(--ink)]">{t.about.introStrong}</strong> {t.about.intro2} 🇨🇫
          {t.about.intro3}{" "}
          <strong className="font-semibold text-[var(--ink)]">{t.about.introStrong2}</strong> {t.about.intro4} 
        </motion.p>

        {/* Screenshot collage: each hand-written title is attached to its own image */}
        {left && right && center && (
          <div className="relative mt-24 mb-6 h-[330px] sm:h-[430px] max-w-[640px] mx-auto">
            <CollageItem
              project={left}
              label={left.title}
              delay={0.1}
              className="left-0 top-10 w-[46%] sm:w-[44%]"
              cardClassName="-rotate-3"
              labelClassName="bottom-full left-1 mb-1"
              arrowStyle={{ transform: "rotate(40deg)" }}
            />
            <CollageItem
              project={right}
              label="Hermann Mandaba"
              delay={0.2}
              className="right-0 top-0 w-[46%] sm:w-[44%]"
              cardClassName="rotate-3"
              labelClassName="bottom-full right-1 mb-1 flex-row-reverse"
              arrowStyle={{ transform: "scaleX(-1) rotate(40deg)" }}
            />
            <CollageItem
              project={center}
              label={center.title}
              delay={0.3}
              className="left-1/2 -translate-x-1/2 bottom-0 w-[54%] sm:w-[48%] z-10"
              labelClassName="right-full top-1/2 -translate-y-1/2 mr-1"
              arrowStyle={{ transform: "rotate(-8deg)" }}
            />
          </div>
        )}

        {/* Trusted by */}
        <div className="mt-16 text-center">
          <p className="text-xs text-[var(--muted)] mb-6">{t.about.clientsLabel}</p>
          <div
            className="overflow-hidden"
            style={{
              maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
            }}
          >
            <div className="flex items-center gap-12 animate-marquee-clients whitespace-nowrap min-w-max">
              {[...CLIENTS, ...CLIENTS].map((client, i) => (
                <a
                  key={`${client.name}-${i}`}
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={client.name}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)] grayscale opacity-75 hover:grayscale-0 hover:opacity-100 hover:text-[var(--ink)] transition-all"
                >
                  <ClientLogo client={client} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
