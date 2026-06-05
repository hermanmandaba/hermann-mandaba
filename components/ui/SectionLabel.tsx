import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  centered?: boolean;
}

export function SectionLabel({ children, className, centered }: SectionLabelProps) {
  return (
    <div className={cn("flex mb-5", centered ? "justify-center" : "justify-start")}>
      <div className={cn("flex items-center gap-2", className)}>
        {!centered && (
          <span
            className="block flex-shrink-0"
            style={{ width: "1.25rem", height: "1px", background: "var(--violet)" }}
          />
        )}
        <span
          className="text-xs font-medium tracking-[0.12em] uppercase"
          style={{ color: "var(--violet)" }}
        >
          {children}
        </span>
      </div>
    </div>
  );
}
