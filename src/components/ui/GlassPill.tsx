import { cn } from "@/lib/utils";

interface GlassPillProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary" | "dark" | "light";
  size?: "sm" | "md";
  icon?: React.ReactNode;
}

export function GlassPill({
  variant = "default",
  size = "sm",
  icon,
  className,
  children,
  ...props
}: GlassPillProps) {
  const variantClasses = {
    default: "bg-[rgba(197,39,37,0.08)] text-primary",
    primary: "gradient-primary text-white",
    dark: "glass-pill text-white",
    light: "bg-[rgba(0,0,0,0.04)] text-text-secondary border border-[rgba(0,0,0,0.06)]",
  };

  const sizeClasses = {
    sm: "px-3 py-1 text-xs",
    md: "px-4 py-1.5 text-sm",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium uppercase tracking-wider",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {icon}
      {children}
    </span>
  );
}
