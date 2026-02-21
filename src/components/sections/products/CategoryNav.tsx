"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { CategoryCard } from "@/components/products/CategoryCard";
import type { Category } from "@/types/product";

interface CategoryNavProps {
  categories: Category[];
  className?: string;
}

export function CategoryNav({ categories, className }: CategoryNavProps) {
  const [activeId, setActiveId] = useState<string>(categories[0]?.id || "");
  const [isSticky, setIsSticky] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<Map<string, HTMLElement>>(new Map());

  useEffect(() => {
    if (!sentinelRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSticky(!entry.isIntersecting);
      },
      { threshold: 0, rootMargin: "-65px 0px 0px 0px" }
    );

    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sectionEls = categories
      .map((cat) => document.getElementById(`category-${cat.id}`))
      .filter(Boolean) as HTMLElement[];

    if (sectionEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id.replace("category-", "");
            setActiveId(id);
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [categories]);

  useEffect(() => {
    const activePill = pillRefs.current.get(activeId);
    if (activePill && scrollContainerRef.current) {
      activePill.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeId]);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scroll = useCallback((direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.6;
    el.scrollBy({ left: direction === "left" ? -amount : amount, behavior: "smooth" });
  }, []);

  const handleClick = useCallback((categoryId: string) => {
    setActiveId(categoryId);
    const section = document.getElementById(`category-${categoryId}`);
    if (section) {
      const offset = 130;
      const top = section.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  return (
    <>
      <div ref={sentinelRef} className="h-0" aria-hidden="true" />

      <nav
        className={cn(
          "sticky top-[64px] z-40 transition-all duration-300",
          isSticky
            ? "bg-[rgba(255,255,255,0.85)] backdrop-blur-[20px] border-b border-[rgba(0,0,0,0.06)] shadow-[0_2px_16px_rgba(0,0,0,0.04)] py-3"
            : "bg-transparent py-4",
          className
        )}
        aria-label="Product categories navigation"
        role="tablist"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Left arrow */}
            <button
              onClick={() => scroll("left")}
              className={cn(
                "absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full flex items-center justify-center",
                "bg-white/90 shadow-[0_2px_8px_rgba(0,0,0,0.1)] border border-[rgba(0,0,0,0.06)]",
                "text-text-secondary hover:text-primary hover:border-[rgba(197,39,37,0.2)]",
                "transition-all duration-200",
                canScrollLeft ? "opacity-100" : "opacity-0 pointer-events-none"
              )}
              aria-label="Scroll categories left"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Left fade */}
            <div
              className={cn(
                "absolute left-0 top-0 bottom-0 w-8 z-[5] pointer-events-none transition-opacity duration-200",
                canScrollLeft ? "opacity-100" : "opacity-0"
              )}
              style={{ background: "linear-gradient(to right, rgba(255,255,255,0.9), transparent)" }}
              aria-hidden="true"
            />

            <div
              ref={scrollContainerRef}
              className="flex gap-2 overflow-x-auto scrollbar-hide px-1"
            >
              {categories.map((category, i) => (
                <AnimateIn key={category.id} variant="fadeUp" delay={0.05 + i * 0.04}>
                  <div
                    ref={(el) => {
                      if (el) pillRefs.current.set(category.id, el);
                    }}
                  >
                    <CategoryCard
                      category={category}
                      variant="pill"
                      isActive={activeId === category.id}
                      onClick={() => handleClick(category.id)}
                    />
                  </div>
                </AnimateIn>
              ))}
            </div>

            {/* Right fade */}
            <div
              className={cn(
                "absolute right-0 top-0 bottom-0 w-8 z-[5] pointer-events-none transition-opacity duration-200",
                canScrollRight ? "opacity-100" : "opacity-0"
              )}
              style={{ background: "linear-gradient(to left, rgba(255,255,255,0.9), transparent)" }}
              aria-hidden="true"
            />

            {/* Right arrow */}
            <button
              onClick={() => scroll("right")}
              className={cn(
                "absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full flex items-center justify-center",
                "bg-white/90 shadow-[0_2px_8px_rgba(0,0,0,0.1)] border border-[rgba(0,0,0,0.06)]",
                "text-text-secondary hover:text-primary hover:border-[rgba(197,39,37,0.2)]",
                "transition-all duration-200",
                canScrollRight ? "opacity-100" : "opacity-0 pointer-events-none"
              )}
              aria-label="Scroll categories right"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
