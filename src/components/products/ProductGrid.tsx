"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { AnimateIn } from "@/components/ui/AnimateIn";

interface ProductGridProps {
  children: React.ReactNode;
  className?: string;
}

export function ProductGrid({ children, className }: ProductGridProps) {
  return (
    <div
      className={cn(
        "grid gap-6",
        "grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
        className
      )}
    >
      {React.Children.map(children, (child, i) => (
        <AnimateIn variant="fadeUp" delay={0.1 + i * 0.08}>
          {child}
        </AnimateIn>
      ))}
    </div>
  );
}
