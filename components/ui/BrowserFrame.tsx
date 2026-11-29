import { cn } from "@/lib/utils";

interface BrowserFrameProps {
  src?: string;
  alt: string;
  url?: string;
  fallback?: React.ReactNode;
  className?: string;
}

/** A small browser window wrapping a website screenshot. */
export function BrowserFrame({ src, alt, url, fallback, className }: BrowserFrameProps) {
  const host = url ? url.replace(/^https?:\/\//, "").replace(/\/.*$/, "") : undefined;

  return (
    <div
      className={cn("rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--card)]", className)}
    >
      <div className="flex items-center gap-2 px-3 h-7 border-b border-[var(--border)] bg-[var(--soft)]">
        <span className="flex gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff5f57]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#febc2e]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#28c840]" />
        </span>
        {host && (
          <span className="mx-auto px-3 py-0.5 rounded-md text-[9px] text-[var(--muted)] bg-[var(--card)] border border-[var(--border)] truncate max-w-[60%]">
            {host}
          </span>
        )}
      </div>
      <div className="aspect-[16/10] bg-[var(--soft)] flex items-center justify-center overflow-hidden">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover object-top" />
        ) : (
          fallback
        )}
      </div>
    </div>
  );
}
