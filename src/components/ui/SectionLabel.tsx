import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}

export function SectionLabel({ children, className, light = false }: SectionLabelProps) {
  return (
    <div className={cn("flex items-center gap-3 mb-4", className)}>
      <div className={cn("w-10 h-0.5 rounded-full", light ? "bg-white/40" : "gradient-primary")} />
      <span
        className={cn(
          "text-[13px] font-medium uppercase tracking-[0.15em]",
          light ? "text-white/70" : "text-primary"
        )}
      >
        {children}
      </span>
    </div>
  );
}
