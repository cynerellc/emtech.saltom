"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { GlassButton } from "@/components/ui/GlassButton";
import { ArrowRight, ArrowUpRight, Package } from "lucide-react";
import productsData from "@/data/products.json";

const categoryImageMap: Record<string, string> = {
  "syringes-and-needles": "/images/categories/syringes-and-needles-product.png",
  "iv-infusion": "/images/categories/iv-infusion-product.png",
  "dental-items": "/images/categories/dental-items-product.png",
  "respiratory-airway": "/images/categories/respiratory-airway-product.png",
  "anesthesia": "/images/categories/anesthesia-product.png",
  "gastroenterology": "/images/categories/gastroenterology-product.png",
  "urology": "/images/categories/urology-product.png",
  "gynecology": "/images/categories/gynecology-product.png",
};

const categories = productsData.categories.slice(0, 8);

function CategoryImage({
  categoryId,
  name,
}: {
  categoryId: string;
  name: string;
}) {
  const [imgError, setImgError] = useState(false);
  const src = categoryImageMap[categoryId];

  if (imgError || !src) {
    return (
      <Package className="w-10 h-10 text-[rgba(255,255,255,0.5)]" />
    );
  }

  return (
    <Image
      src={src}
      alt={name}
      width={140}
      height={140}
      className="object-contain drop-shadow-[0_4px_20px_rgba(197,39,37,0.15)] transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_8px_30px_rgba(197,39,37,0.25)]"
      onError={() => setImgError(true)}
    />
  );
}

export function ProductCategories() {
  return (
    <section className="relative py-16 md:py-24 lg:py-32 overflow-hidden section-mesh-dark-products">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header — centered */}
        <div className="text-center mb-16">
          <AnimateIn className="flex justify-center">
            <SectionLabel light>Our Products</SectionLabel>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <h2 className="text-[32px] md:text-[48px] font-bold text-white leading-[1.15] tracking-[-0.02em] mb-5">
              Comprehensive Medical{" "}
              <span className="gradient-text-primary">Solutions</span>
            </h2>
          </AnimateIn>
          <AnimateIn delay={0.15}>
            <p className="text-base md:text-lg text-[rgba(255,255,255,0.5)] max-w-[560px] mx-auto leading-[1.6]">
              From surgical sutures to hospital furniture — everything your
              facility needs under one roof
            </p>
          </AnimateIn>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 mb-14">
          {categories.map((category, i) => (
            <AnimateIn
              key={category.id}
              variant="scaleUp"
              delay={0.2 + i * 0.06}
            >
              <Link
                href={`/products/${category.id}`}
                className="group block h-full"
              >
                <div className="relative h-full rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] backdrop-blur-sm overflow-hidden transition-all duration-400 hover:-translate-y-2 hover:border-[rgba(197,39,37,0.35)] hover:bg-[rgba(255,255,255,0.07)] hover:shadow-[0_20px_60px_-12px_rgba(197,39,37,0.15)]">
                  {/* Top accent line */}
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#C52725] to-transparent opacity-0 group-hover:opacity-80 transition-opacity duration-400" />

                  {/* Image area */}
                  <div className="relative flex items-center justify-center pt-8 pb-4 px-6">
                    {/* Radial glow behind the image */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-32 h-32 rounded-full bg-[rgba(197,39,37,0.04)] blur-2xl transition-all duration-500 group-hover:w-40 group-hover:h-40 group-hover:bg-[rgba(197,39,37,0.08)]" />
                    </div>
                    <div className="relative w-36 h-36 flex items-center justify-center">
                      <CategoryImage
                        categoryId={category.id}
                        name={category.name}
                      />
                    </div>
                  </div>

                  {/* Content area */}
                  <div className="px-6 pb-6 pt-2">
                    {/* Divider */}
                    <div className="h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.08)] to-transparent mb-5" />

                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-[15px] font-semibold text-white leading-snug mb-1.5 group-hover:text-white transition-colors">
                          {category.name}
                        </h3>
                        <p className="text-[13px] text-[rgba(255,255,255,0.35)] leading-[1.5] line-clamp-2">
                          {category.description.split(".")[0]}.
                        </p>
                      </div>

                      {/* Arrow indicator */}
                      <div className="shrink-0 mt-0.5 w-8 h-8 rounded-full border border-[rgba(255,255,255,0.1)] flex items-center justify-center transition-all duration-300 group-hover:border-[rgba(197,39,37,0.5)] group-hover:bg-[rgba(197,39,37,0.15)]">
                        <ArrowUpRight className="w-3.5 h-3.5 text-[rgba(255,255,255,0.3)] transition-all duration-300 group-hover:text-white group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
                      </div>
                    </div>

                    {/* Product count badge */}
                    <div className="mt-4">
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[rgba(255,255,255,0.4)] bg-[rgba(255,255,255,0.05)] rounded-full px-3 py-1 border border-[rgba(255,255,255,0.06)]">
                        <span className="w-1 h-1 rounded-full bg-[#C52725]" />
                        {category.productCount} Products
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </AnimateIn>
          ))}
        </div>

        {/* CTA */}
        <AnimateIn delay={0.7}>
          <div className="flex justify-center">
            <GlassButton
              variant="glass"
              size="md"
              href="/products"
              icon={
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              }
              iconPosition="right"
            >
              <span className="group">View All Product Categories</span>
            </GlassButton>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
