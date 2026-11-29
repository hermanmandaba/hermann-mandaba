import { cn } from "@/lib/utils";

/** A small hand-drawn curved arrow, pointing right by default. */
export function HandArrow({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 60 30"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("w-12 h-6 text-[var(--ink)]", className)}
      style={style}
      aria-hidden
    >
      <path d="M3 22 C 15 6, 35 4, 52 14" />
      <path d="M45 8 L 53 14 L 44 19" />
    </svg>
  );
}

/** A loose hand-drawn ellipse, used to circle the active nav link. */
export function HandCircle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 40"
      fill="none"
      preserveAspectRatio="none"
      className={cn("pointer-events-none", className)}
      aria-hidden
    >
      <path
        d="M52 4 C 20 2, 3 10, 4 21 C 5 33, 34 38, 60 36 C 86 34, 98 26, 96 16 C 94 6, 70 2, 40 6"
        stroke="var(--accent)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
