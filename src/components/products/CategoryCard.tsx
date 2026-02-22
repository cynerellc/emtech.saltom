"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  Syringe,
  Droplets,
  SmilePlus,
  Wind,
  Activity,
  Scan,
  Beaker,
  Heart,
  ShieldCheck,
  HardHat,
  Stethoscope,
  FlaskConical,
  Package,
  Wrench,
  Scissors,
  GitBranch,
  Cross,
  Box,
  Bone,
  Monitor,
  Armchair,
  Layers,
  BedDouble,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import type { Category } from "@/types/product";

export const categoryIconMap: Record<string, LucideIcon> = {
  Syringe,
  Droplets,
  SmilePlus,
  Wind,
  Activity,
  Scan,
  Beaker,
  Heart,
  ShieldCheck,
  HardHat,
  Stethoscope,
  FlaskConical,
  Package,
  Wrench,
  Scissors,
  GitBranch,
  Cross,
  Box,
  Bone,
  Monitor,
  Armchair,
  Layers,
  BedDouble,
  Trash2,
};

interface CategoryCardProps {
  category: Category;
  variant?: "card" | "pill";
  theme?: "light" | "dark";
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
}

export function CategoryCard({
  category,
  variant = "card",
  theme = "light",
  isActive = false,
  onClick,
  className,
}: CategoryCardProps) {
  const IconComponent = categoryIconMap[category.icon] || Package;
  const isLight = theme === "light";

  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "inline-flex items-center gap-2 whitespace-nowrap rounded-full transition-all duration-200 cursor-pointer select-none",
          isActive
            ? "gradient-primary text-white px-[22px] py-2.5 font-semibold text-sm"
            : "bg-transparent border border-[rgba(0,0,0,0.08)] text-text-secondary px-5 py-2 font-medium text-sm hover:bg-[rgba(0,0,0,0.04)] hover:text-text-primary",
          className
        )}
        aria-selected={isActive}
        role="tab"
      >
        <IconComponent size={16} className={isActive ? "text-white" : "text-text-muted"} />
        {category.name}
      </button>
    );
  }

  return (
    <Link
      href={`/products/${category.id}`}
      className={cn(
        "group block text-center rounded-3xl min-h-[140px] sm:min-h-[180px] p-6 sm:p-10 px-5 sm:px-6 transition-all duration-350 cursor-pointer",
        isLight ? "glass-panel glass-shine" : "glass-panel-dark glass-shine",
        "hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(197,39,37,0.15),0_8px_24px_rgba(0,0,0,0.08)] hover:border-[rgba(197,39,37,0.2)]",
        "focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2",
        className
      )}
    >
      <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[rgba(197,39,37,0.1)] border border-[rgba(197,39,37,0.08)] mb-4 transition-transform duration-350 group-hover:scale-110">
        <IconComponent className="text-primary size-5 sm:size-7" />
      </div>

      <h3
        className={cn(
          "text-lg font-semibold mb-1",
          isLight ? "text-text-primary" : "text-white"
        )}
      >
        {category.name}
      </h3>

      <p
        className={cn(
          "text-[13px]",
          isLight ? "text-text-muted" : "text-white/50"
        )}
      >
        {category.productCount} Products
      </p>
    </Link>
  );
}
