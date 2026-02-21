"use client";

import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "glass";
  size?: "sm" | "md" | "lg";
  href?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      icon,
      iconPosition = "left",
      className,
      children,
      href,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 cursor-pointer select-none";

    const sizeClasses = {
      sm: "px-5 py-2 text-sm",
      md: "px-7 py-3 text-[15px]",
      lg: "px-9 py-4 text-base",
    };

    const variantClasses = {
      primary:
        "gradient-primary text-white hover:brightness-110 hover:scale-[1.02] shadow-[0_4px_16px_rgba(197,39,37,0.3)]",
      secondary:
        "bg-white text-text-primary border border-[rgba(0,0,0,0.08)] hover:bg-[#F8F9FC] hover:scale-[1.02]",
      ghost:
        "text-primary hover:bg-[rgba(197,39,37,0.06)]",
      glass:
        "glass-button text-white hover:bg-[rgba(255,255,255,0.25)] hover:scale-[1.02]",
    };

    const content = (
      <>
        {icon && iconPosition === "left" && icon}
        {children}
        {icon && iconPosition === "right" && icon}
      </>
    );

    if (href) {
      return (
        <a
          href={href}
          className={cn(baseClasses, sizeClasses[size], variantClasses[variant], className)}
        >
          {content}
        </a>
      );
    }

    return (
      <button
        ref={ref}
        className={cn(baseClasses, sizeClasses[size], variantClasses[variant], className)}
        {...props}
      >
        {content}
      </button>
    );
  }
);

GlassButton.displayName = "GlassButton";
