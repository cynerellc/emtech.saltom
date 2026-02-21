"use client";

import { useRef, useState, useEffect, useCallback } from "react";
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
          <div
            ref={scrollContainerRef}
            className="flex gap-2 overflow-x-auto scrollbar-hide relative"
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
        </div>
      </nav>
    </>
  );
}
