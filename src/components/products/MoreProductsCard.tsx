"use client";

import Link from "next/link";
import { ArrowRight, Grid3X3 } from "lucide-react";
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
        "group relative flex flex-col justify-between rounded-3xl min-h-[220px] sm:min-h-[280px] overflow-hidden",
        "border border-[rgba(197,39,37,0.2)] bg-gradient-to-br from-[rgba(197,39,37,0.04)] to-[rgba(204,73,24,0.06)]",
        "transition-all duration-350 cursor-pointer",
        "hover:-translate-y-1.5 hover:shadow-[0_16px_48px_rgba(197,39,37,0.14)]",
        "hover:border-[rgba(197,39,37,0.35)]",
        "focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2",
        className
      )}
      aria-label={`View all ${productCount} products in ${categoryName}`}
    >
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" aria-hidden="true">
        <div className="absolute top-4 left-4 grid grid-cols-4 gap-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-current text-primary"
            />
          ))}
        </div>
      </div>

      {/* Top section */}
      <div className="relative p-6 pt-7">
        <div className="flex items-center gap-2 mb-4">
          <Grid3X3 size={16} className="text-primary/60" />
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-primary/60">
            Full catalogue
          </span>
        </div>
        <div className="text-[32px] sm:text-[42px] font-extrabold leading-none tracking-tight gradient-text-primary">
          {productCount}
        </div>
        <div className="text-sm text-text-secondary mt-1">
          products in {categoryName}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="relative p-6 pt-0">
        <div
          className={cn(
            "inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold",
            "bg-gradient-to-r from-[#C52725] to-[#CC4918] text-white",
            "shadow-[0_2px_12px_rgba(197,39,37,0.25)]",
            "transition-all duration-300",
            "group-hover:shadow-[0_4px_20px_rgba(197,39,37,0.35)] group-hover:gap-3"
          )}
        >
          View All
          <ArrowRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </div>
      </div>

      {/* Corner accent */}
      <div
        className="absolute -bottom-12 -right-12 w-40 h-40 rounded-full pointer-events-none transition-opacity duration-300 opacity-40 group-hover:opacity-60"
        style={{
          background: "radial-gradient(circle, rgba(197,39,37,0.15) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
    </Link>
  );
}
