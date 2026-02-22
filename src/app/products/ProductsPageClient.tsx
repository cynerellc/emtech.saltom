"use client";

import { AnimateIn } from "@/components/ui/AnimateIn";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ParallaxBackground } from "@/components/ui/ParallaxBackground";
import { CategoryNav } from "@/components/sections/products/CategoryNav";
import { CategorySection } from "@/components/sections/products/CategorySection";
import { CatalogueCta } from "@/components/sections/products/CatalogueCta";
import type { Category } from "@/types/product";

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
            <h1 className="text-3xl sm:text-4xl md:text-[56px] font-extrabold text-white leading-tight mb-4">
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
