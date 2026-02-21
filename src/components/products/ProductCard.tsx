"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Package } from "lucide-react";
import { cn } from "@/lib/utils";
import { GlassPill } from "@/components/ui/GlassPill";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  categorySlug: string;
  categoryName: string;
  variant?: "light" | "dark";
  href?: string;
  className?: string;
}

export function ProductCard({
  product,
  categorySlug,
  categoryName,
  variant = "light",
  href,
  className,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const productHref = href || `/products/${categorySlug}/${product.id}`;

  const isLight = variant === "light";

  return (
    <Link
      href={productHref}
      className={cn(
        "group block rounded-3xl overflow-hidden transition-all duration-350 cursor-pointer",
        isLight ? "glass-panel glass-shine" : "glass-panel-dark glass-shine",
        "hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)]",
        "hover:border-[rgba(197,39,37,0.15)]",
        "focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2",
        className
      )}
    >
      <div
        className={cn(
          "relative aspect-[4/3] overflow-hidden",
          isLight ? "bg-[#F4F4F8]" : "bg-[rgba(255,255,255,0.04)]"
        )}
      >
        {product.featured && (
          <div className="absolute top-3 left-3 z-10">
            <GlassPill variant="primary" size="sm">
              Featured
            </GlassPill>
          </div>
        )}

        {imgError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[rgba(197,39,37,0.08)] to-[rgba(204,73,24,0.08)]">
            <Package
              size={40}
              className={cn(
                isLight ? "text-text-muted/40" : "text-white/20"
              )}
            />
            <span
              className={cn(
                "text-xs font-medium",
                isLight ? "text-text-muted/60" : "text-white/30"
              )}
            >
              Image unavailable
            </span>
          </div>
        ) : (
          <div className="absolute inset-0 p-6 md:p-4 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.06]">
            <Image
              src={product.image}
              alt={`${product.name} - ${categoryName}`}
              fill
              className="object-contain"
              sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              onError={() => setImgError(true)}
            />
          </div>
        )}
      </div>

      <div className="p-5 pb-6 md:p-4 md:pb-5">
        <GlassPill
          variant={isLight ? "default" : "dark"}
          size="sm"
          className="mb-3"
          aria-hidden="true"
        >
          {categoryName}
        </GlassPill>

        <h3
          className={cn(
            "text-[17px] md:text-[15px] font-semibold leading-[1.3] mb-1.5 line-clamp-2",
            isLight ? "text-text-primary" : "text-white"
          )}
        >
          {product.name}
        </h3>

        <p
          className={cn(
            "text-sm leading-relaxed mb-3 line-clamp-2 hidden md:block",
            isLight ? "text-text-secondary" : "text-white/60"
          )}
        >
          {product.description}
        </p>

        <div className="mb-2">
          {product.price ? (
            <span
              className={cn(
                "text-base font-semibold",
                isLight ? "text-text-primary" : "text-white"
              )}
            >
              AED {product.price.toFixed(2)}
            </span>
          ) : (
            <span className="text-base font-semibold text-primary">
              {product.priceLabel}
            </span>
          )}
        </div>

        <span
          className={cn(
            "inline-flex items-center gap-1 text-sm font-medium text-primary py-1",
            "group-hover:underline"
          )}
        >
          View Details
          <ArrowRight
            size={14}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}
