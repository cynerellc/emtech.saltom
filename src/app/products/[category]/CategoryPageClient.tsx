"use client";

import Link from "next/link";
import {
  Package as PackageIcon,
  Building2,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ParallaxBackground } from "@/components/ui/ParallaxBackground";
import { GlassPill } from "@/components/ui/GlassPill";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductGrid } from "@/components/products/ProductGrid";
import { CategoryCard, categoryIconMap } from "@/components/products/CategoryCard";
import { CatalogueCta } from "@/components/sections/products/CatalogueCta";
import type { Category } from "@/types/product";

interface CategoryPageClientProps {
  category: Category;
  relatedCategories: Category[];
}

const quickStats = [
  { icon: PackageIcon, getValue: (cat: Category) => `${cat.productCount}`, label: "Products in Category" },
  { icon: Building2, value: "150+", label: "Active Clients" },
  { icon: ShieldCheck, value: "ISO", label: "Certified Quality" },
  { icon: Truck, value: "24h", label: "Delivery Available" },
];

export function CategoryPageClient({
  category,
  relatedCategories,
}: CategoryPageClientProps) {
  const IconComponent = categoryIconMap[category.icon];
  const applications = ["Hospitals", "Clinics", "Laboratories", "Home Care"];

  return (
    <main>
      <section className="relative h-[40vh] min-h-[420px] flex items-end overflow-hidden pt-28">
        <ParallaxBackground
          src={category.image}
          alt={`${category.name} medical products`}
          speed={0.2}
          overlay="linear-gradient(to top, rgba(15,15,26,0.85) 0%, rgba(15,15,26,0.35) 50%, rgba(15,15,26,0.2) 100%)"
          priority
        />

        <div
          className="absolute inset-0 -z-[1] bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460]"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 md:pb-14">
          <AnimateIn variant="fadeUp" delay={0}>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Products", href: "/products" },
                { label: category.name },
              ]}
              light
            />
          </AnimateIn>

          <AnimateIn variant="fadeUp" delay={0.1}>
            <div className="flex items-center gap-4 mb-3">
              {IconComponent && (
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[rgba(197,39,37,0.2)] border border-[rgba(197,39,37,0.15)]">
                  <IconComponent size={24} className="text-white" />
                </div>
              )}
              <h1 className="text-3xl md:text-[48px] font-extrabold text-white leading-tight">
                <span className="gradient-text-primary">{category.name}</span>
              </h1>
            </div>
          </AnimateIn>

          <AnimateIn variant="fadeUp" delay={0.15}>
            <p className="text-base text-white/60 mb-2">
              {category.productCount} Products Available
            </p>
          </AnimateIn>

          <AnimateIn variant="fadeUp" delay={0.2}>
            <p className="text-[17px] text-white/70 max-w-[560px] leading-relaxed">
              {category.description}
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className="section-mesh-light py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-16">
            <AnimateIn variant="fadeLeft" delay={0}>
              <div>
                <h2 className="text-[28px] md:text-[32px] font-bold text-text-primary mb-6">
                  About {category.name}
                </h2>

                <div className="prose prose-lg text-text-secondary leading-[1.7] mb-8 max-w-none">
                  <p>{category.description}</p>
                  <p>
                    All products in this category are sourced from certified manufacturers
                    and comply with international quality standards including ISO 13485 and
                    CE marking. We maintain comprehensive inventory to ensure consistent
                    supply for healthcare facilities across the region.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {applications.map((app) => (
                    <GlassPill key={app} variant="light" size="md">
                      {app}
                    </GlassPill>
                  ))}
                </div>
              </div>
            </AnimateIn>

            <AnimateIn variant="fadeRight" delay={0.15}>
              <div className="glass-elevated glass-specular rounded-[20px] p-6">
                {quickStats.map((stat, i) => {
                  const StatIcon = stat.icon;
                  const value = stat.getValue
                    ? stat.getValue(category)
                    : stat.value;
                  return (
                    <div
                      key={stat.label}
                      className={cn(
                        "flex items-center gap-4 py-5",
                        i < quickStats.length - 1 &&
                          "border-b border-[rgba(0,0,0,0.06)]"
                      )}
                    >
                      <div className="flex items-center justify-center w-11 h-11 rounded-xl glass-panel">
                        <StatIcon size={20} className="text-primary" />
                      </div>
                      <div>
                        <span className="block text-[28px] font-extrabold leading-none gradient-text-primary">
                          {value}
                        </span>
                        <span className="text-[13px] text-text-muted">
                          {stat.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <AnimateIn variant="fadeLeft" delay={0}>
              <div>
                <h2 className="text-2xl md:text-[28px] font-bold text-text-primary">
                  All Products
                </h2>
                <p className="text-sm text-text-muted mt-1">
                  Browse our complete {category.name.toLowerCase()} collection
                </p>
              </div>
            </AnimateIn>
            <AnimateIn variant="fadeRight" delay={0.1}>
              <span className="glass-panel rounded-full px-4 py-2 text-sm font-medium text-text-secondary">
                {category.products.length} products
              </span>
            </AnimateIn>
          </div>

          <ProductGrid>
            {category.products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categorySlug={category.id}
                categoryName={category.name}
                variant="light"
              />
            ))}
          </ProductGrid>
        </div>
      </section>

      <section className="section-mesh-light py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn variant="fadeUp" delay={0}>
            <div className="mb-10">
              <h2 className="text-2xl md:text-[28px] font-bold text-text-primary">
                Related Categories
              </h2>
              <p className="text-sm text-text-muted mt-1">
                Explore more medical product categories
              </p>
            </div>
          </AnimateIn>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {relatedCategories.map((cat, i) => (
              <AnimateIn key={cat.id} variant="fadeUp" delay={0.1 + i * 0.08}>
                <CategoryCard
                  category={cat}
                  variant="card"
                  theme="light"
                />
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <CatalogueCta variant="category" categoryName={category.name} />
    </main>
  );
}
