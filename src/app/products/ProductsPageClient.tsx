"use client";

import { Package, Layers, Building2, Truck } from "lucide-react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ParallaxBackground } from "@/components/ui/ParallaxBackground";
import { CategoryNav } from "@/components/sections/products/CategoryNav";
import { CategorySection } from "@/components/sections/products/CategorySection";
import { CatalogueCta } from "@/components/sections/products/CatalogueCta";
import type { Category } from "@/types/product";

const PRODUCT_STATS = [
  { icon: Package, num: 2500, suffix: "+", label: "Products" },
  { icon: Layers, num: 25, suffix: "", label: "Categories" },
  { icon: Building2, num: 150, suffix: "+", label: "Active Clients" },
  { icon: Truck, num: 24, suffix: "h", label: "Delivery" },
];

interface ProductsPageClientProps {
  categories: Category[];
}

export function ProductsPageClient({ categories }: ProductsPageClientProps) {
  return (
    <main>
      <section className="relative h-[50vh] min-h-[380px] flex items-end overflow-hidden">
        <ParallaxBackground
          src="/images/hero/products-hero.jpg"
          alt="Medical supplies and equipment"
          speed={0.3}
          overlay="linear-gradient(to top, rgba(15,15,26,0.8) 0%, rgba(15,15,26,0.3) 50%, rgba(15,15,26,0.15) 100%)"
          priority
        />

        <div
          className="absolute -top-32 -right-32 w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(197,39,37,0.18) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-20 -left-20 w-[300px] h-[300px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(204,73,24,0.14) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
          <AnimateIn variant="fadeUp" delay={0}>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Products" },
              ]}
              light
            />
          </AnimateIn>

          <AnimateIn variant="fadeUp" delay={0.1}>
            <h1 className="text-4xl md:text-[56px] font-extrabold text-white leading-tight mb-4">
              Our Product <span className="gradient-text-primary">Range</span>
            </h1>
          </AnimateIn>

          <AnimateIn variant="fadeUp" delay={0.15}>
            <p className="text-lg text-white/70 max-w-[600px]">
              Over 2,500 medical products across 25 categories — from surgical
              disposables to hospital furniture.
            </p>
          </AnimateIn>

          <AnimateIn variant="fadeUp" delay={0.2}>
            <p className="text-sm text-white/50 mt-3 tracking-wide uppercase font-medium">
              Trusted by 150+ healthcare facilities across the UAE
            </p>
          </AnimateIn>
        </div>
      </section>

      <div className="relative z-10 w-full glass-panel-dark border-t border-[rgba(255,255,255,0.08)]" style={{ marginTop: "-1px" }}>
        <div
          className="absolute bottom-0 left-0 right-0 h-[2px]"
          style={{ background: "linear-gradient(135deg, #C52725, #CC4918)" }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
            {PRODUCT_STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <AnimateIn key={stat.label} variant="scaleUp" delay={0.1 + i * 0.1}>
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center mb-1" style={{ background: "rgba(197,39,37,0.15)", border: "1px solid rgba(197,39,37,0.25)" }}>
                      <Icon className="w-5 h-5 text-[#e05553]" />
                    </div>
                    <AnimatedCounter
                      end={stat.num}
                      suffix={stat.suffix}
                      duration={2}
                      className="text-[32px] md:text-[44px] font-extrabold text-white leading-none tracking-[-0.02em]"
                    />
                    <span className="text-[12px] md:text-[13px] text-[rgba(255,255,255,0.5)] uppercase tracking-[0.05em]">
                      {stat.label}
                    </span>
                  </div>
                </AnimateIn>
              );
            })}
          </div>
        </div>
      </div>

      <CategoryNav categories={categories} />

      {categories.map((category, index) => (
        <CategorySection
          key={category.id}
          category={category}
          index={index}
        />
      ))}

      <CatalogueCta />
    </main>
  );
}
