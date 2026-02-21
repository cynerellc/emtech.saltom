"use client";

import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { GlassButton } from "@/components/ui/GlassButton";
import { ProductCard } from "@/components/products/ProductCard";
import { MoreProductsCard } from "@/components/products/MoreProductsCard";
import { ProductGrid } from "@/components/products/ProductGrid";
import { categoryIconMap } from "@/components/products/CategoryCard";
import type { Category } from "@/types/product";

interface CategorySectionProps {
  category: Category;
  index: number;
  className?: string;
}

export function CategorySection({
  category,
  index,
  className,
}: CategorySectionProps) {
  const IconComponent = categoryIconMap[category.icon];
  const featuredProducts = category.products.filter((p) => p.featured).slice(0, 4);
  const isEven = index % 2 === 1;

  return (
    <section
      id={`category-${category.id}`}
      className={cn(
        "py-16 md:py-20",
        isEven ? "section-mesh-light" : "bg-white",
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <AnimateIn variant="fadeLeft" delay={0}>
            <div className="flex items-center gap-4">
              {IconComponent && (
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl glass-panel glass-specular shrink-0">
                  <IconComponent size={26} className="text-primary" />
                </div>
              )}

              <div>
                <h2 className="text-[28px] md:text-[32px] font-bold text-text-primary leading-tight">
                  {category.name}
                </h2>
                <span className="text-sm text-text-muted">
                  {category.productCount} products available
                </span>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn variant="fadeRight" delay={0.1}>
            <GlassButton
              variant="ghost"
              size="sm"
              icon={<ArrowRight size={15} />}
              iconPosition="right"
              href={`/products/${category.id}`}
            >
              View All in {category.name}
            </GlassButton>
          </AnimateIn>
        </div>

        <ProductGrid>
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              categorySlug={category.id}
              categoryName={category.name}
              variant="light"
            />
          ))}
          <MoreProductsCard
            categorySlug={category.id}
            categoryName={category.name}
            productCount={category.productCount}
          />
        </ProductGrid>
      </div>
    </section>
  );
}
