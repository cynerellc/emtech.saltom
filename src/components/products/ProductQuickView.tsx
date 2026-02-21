"use client";

import { useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, MessageSquare, ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { GlassPill } from "@/components/ui/GlassPill";
import { GlassButton } from "@/components/ui/GlassButton";
import type { Product } from "@/types/product";

interface ProductQuickViewProps {
  product: Product | null;
  categorySlug: string;
  categoryName: string;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductQuickView({
  product,
  categorySlug,
  categoryName,
  isOpen,
  onClose,
}: ProductQuickViewProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const animateOpen = useCallback(() => {
    if (!overlayRef.current || !panelRef.current || !contentRef.current) return;

    const tl = gsap.timeline();

    tl.fromTo(
      overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: "power2.out" }
    );

    tl.fromTo(
      panelRef.current,
      { x: "100%" },
      { x: "0%", duration: 0.4, ease: "power3.out" },
      "-=0.2"
    );

    tl.fromTo(
      contentRef.current.children,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.3, stagger: 0.08, ease: "power2.out" },
      "-=0.1"
    );
  }, []);

  const animateClose = useCallback(() => {
    if (!overlayRef.current || !panelRef.current) return;

    const tl = gsap.timeline({
      onComplete: onClose,
    });

    tl.to(panelRef.current, {
      x: "100%",
      duration: 0.3,
      ease: "power3.in",
    });

    tl.to(
      overlayRef.current,
      { opacity: 0, duration: 0.2, ease: "power2.in" },
      "-=0.1"
    );
  }, [onClose]);

  useEffect(() => {
    if (isOpen && product) {
      animateOpen();
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, product, animateOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        animateClose();
      }
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen, animateClose]);

  if (!isOpen || !product) return null;

  const specEntries = Object.entries(product.specifications).slice(0, 3);

  return (
    <div className="fixed inset-0 z-50">
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-[rgba(15,15,26,0.4)] backdrop-blur-[8px]"
        onClick={animateClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        className="absolute top-0 right-0 bottom-0 w-full max-w-[520px] bg-white overflow-y-auto shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view: ${product.name}`}
      >
        <button
          onClick={animateClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-[rgba(0,0,0,0.06)] transition-colors cursor-pointer"
          aria-label="Close quick view"
        >
          <X size={20} className="text-text-primary" />
        </button>

        <div ref={contentRef} className="p-0">
          <div className="relative aspect-square bg-[#F4F4F8] p-8">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain p-8"
              sizes="520px"
            />
          </div>

          <div className="p-6">
            <GlassPill variant="default" size="sm" className="mb-3">
              {categoryName}
            </GlassPill>

            <h2 className="text-[28px] font-extrabold text-text-primary leading-tight mb-2">
              {product.name}
            </h2>

            <p className="text-[15px] font-medium text-text-secondary mb-4">
              By {product.brand}
            </p>

            <p className="text-base text-text-secondary leading-relaxed mb-6">
              {product.description}
            </p>

            {specEntries.length > 0 && (
              <div className="rounded-2xl glass-panel p-4 mb-6">
                {specEntries.map(([key, value], i) => (
                  <div
                    key={key}
                    className={cn(
                      "flex justify-between py-2.5",
                      i < specEntries.length - 1 && "border-b border-[rgba(0,0,0,0.06)]"
                    )}
                  >
                    <span className="text-sm text-text-muted capitalize">{key}</span>
                    <span className="text-sm font-semibold text-text-primary">{value}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="mb-6">
              {product.price ? (
                <span className="text-[28px] font-extrabold text-text-primary">
                  AED {product.price.toFixed(2)}
                </span>
              ) : (
                <span className="text-xl font-semibold text-primary">
                  {product.priceLabel}
                </span>
              )}
            </div>

            <GlassButton
              variant="primary"
              size="lg"
              icon={<MessageSquare size={18} />}
              className="w-full mb-3"
            >
              Request Quote
            </GlassButton>

            <Link
              href={`/products/${categorySlug}/${product.id}`}
              className="flex items-center justify-center gap-2 text-primary font-medium text-[15px] py-3 hover:underline"
            >
              View Full Details
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
