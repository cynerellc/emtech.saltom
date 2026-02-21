"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface MoreProductsCardProps {
  categorySlug: string;
  categoryName: string;
  productCount: number;
  className?: string;
}

export function MoreProductsCard({
  categorySlug,
  categoryName,
  productCount,
  className,
}: MoreProductsCardProps) {
  return (
    <Link
      href={`/products/${categorySlug}`}
      className={cn(
        "group flex flex-col items-center justify-center rounded-3xl min-h-[280px]",
        "glass-panel glass-shine glass-specular",
        "transition-all duration-350 cursor-pointer",
        "hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(197,39,37,0.12)]",
        "hover:border-[rgba(197,39,37,0.2)]",
        "focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2",
        className
      )}
      aria-label={`View all ${productCount} products in ${categoryName}`}
    >
      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[rgba(197,39,37,0.08)] mb-5 transition-all duration-300 group-hover:bg-[rgba(197,39,37,0.14)] group-hover:scale-110">
        <ArrowRight
          size={28}
          className="text-primary transition-transform duration-300 group-hover:translate-x-1"
        />
      </div>

      <span className="text-lg font-bold gradient-text-primary mb-1">
        View All {productCount}
      </span>
      <span className="text-sm text-text-muted">
        Products in {categoryName}
      </span>
    </Link>
  );
}
