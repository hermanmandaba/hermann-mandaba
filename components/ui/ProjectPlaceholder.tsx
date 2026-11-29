/** Stand-in preview for a project that has no screenshot (e.g. this portfolio before it's deployed). */
export function ProjectPlaceholder({ title }: { title: string }) {
  return (
    <div className="w-full h-full flex flex-col justify-center gap-[6%] px-[10%] bg-[var(--bg)]">
      <span className="font-black text-[clamp(8px,1.4vw,12px)] tracking-tighter text-[var(--ink)]">
        HM<span className="text-[var(--accent)]">.</span>
      </span>
      <span className="font-serif leading-none text-[var(--ink)] text-[clamp(12px,2.4vw,22px)]">{title}</span>
      <span className="h-[5%] w-1/2 rounded-full bg-[var(--border)]" />
      <span className="h-[5%] w-1/3 rounded-full bg-[var(--border)]" />
      <span className="h-[9%] w-[22%] rounded bg-[var(--accent)]" />
    </div>
  );
}
