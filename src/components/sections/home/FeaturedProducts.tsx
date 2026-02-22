"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { GlassPill } from "@/components/ui/GlassPill";
import { ArrowRight, Package } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import productsData from "@/data/products.json";

function ProductImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className="absolute inset-0 flex items-center justify-center gradient-primary opacity-80">
        <Package className="w-12 h-12 text-white/70" />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
      onError={() => setImgError(true)}
    />
  );
}

const featuredCategories = productsData.categories
  .filter((cat) => cat.products.some((p) => p.featured))
  .slice(0, 4);

const categoryTabs = featuredCategories.map((cat) => ({
  id: cat.id,
  name: cat.name,
}));

function getProductsForCategory(categoryId: string) {
  const category = featuredCategories.find((c) => c.id === categoryId);
  if (!category) return [];
  return category.products.filter((p) => p.featured).slice(0, 4);
}

export function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState(categoryTabs[0]?.id || "");
  const gridRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const isAnimating = useRef(false);

  const products = getProductsForCategory(activeTab);

  const handleTabSwitch = useCallback(
    (tabId: string) => {
      if (tabId === activeTab || isAnimating.current) return;

      if (reducedMotion || !gridRef.current) {
        setActiveTab(tabId);
        return;
      }

      isAnimating.current = true;
      const cards = gridRef.current.querySelectorAll(".product-card");

      gsap.to(cards, {
        opacity: 0,
        y: 20,
        duration: 0.2,
        stagger: 0.04,
        ease: "power2.in",
        onComplete: () => {
          setActiveTab(tabId);
          isAnimating.current = false;
        },
      });
    },
    [activeTab, reducedMotion]
  );

  useEffect(() => {
    if (reducedMotion || !gridRef.current) return;

    const cards = gridRef.current.querySelectorAll(".product-card");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.3,
        stagger: 0.08,
        ease: "power2.out",
      }
    );
  }, [activeTab, reducedMotion]);

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden section-mesh-light">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-[20%] left-[10%] w-[350px] h-[350px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(197,39,37,0.03) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimateIn>
          <SectionLabel>Featured</SectionLabel>
        </AnimateIn>
        <AnimateIn delay={0.1}>
          <h2 className="text-[32px] md:text-[48px] font-bold text-text-primary leading-[1.15] tracking-[-0.02em] mb-6">
            Top Products Our Clients{" "}
            <span className="gradient-text-primary">Trust</span>
          </h2>
        </AnimateIn>

        <AnimateIn delay={0.15}>
          <div className="flex flex-wrap gap-3 mb-10">
            {categoryTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabSwitch(tab.id)}
                className={`inline-flex items-center rounded-full px-3 sm:px-5 py-2 text-sm font-medium transition-all duration-300 cursor-pointer ${
                  activeTab === tab.id
                    ? "gradient-primary text-white shadow-[0_4px_16px_rgba(197,39,37,0.25)]"
                    : "glass-panel text-text-secondary hover:bg-[rgba(255,255,255,0.75)]"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </AnimateIn>

        <div
          ref={gridRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${activeTab}/${product.id}`}
              className="product-card group block"
            >
              <div className="glass-panel glass-shine rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 h-full flex flex-col">
                <div className="relative aspect-square bg-[rgba(245,245,248,0.6)] overflow-hidden rounded-t-3xl">
                  <ProductImage src={product.image} alt={product.name} />
                  {product.featured && (
                    <div className="absolute top-3 left-3 z-10">
                      <GlassPill variant="primary" size="sm">
                        Featured
                      </GlassPill>
                    </div>
                  )}
                </div>

                <div className="p-3.5 sm:p-5 flex flex-col flex-grow">
                  <GlassPill
                    variant="light"
                    size="sm"
                    className="mb-3 self-start normal-case tracking-normal"
                  >
                    {product.brand}
                  </GlassPill>

                  <h3 className="text-sm sm:text-base font-semibold text-text-primary mb-2 leading-[1.3] line-clamp-2">
                    {product.name}
                  </h3>

                  <p className="text-sm text-text-muted leading-[1.6] line-clamp-2 mb-4 flex-grow hidden sm:block">
                    {product.description}
                  </p>

                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary group-hover:gap-2.5 transition-all duration-300">
                    View Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
