"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Package } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimateIn } from "@/components/ui/AnimateIn";

interface ProductImageGalleryProps {
  images: string[];
  productName: string;
  className?: string;
}

export function ProductImageGallery({
  images,
  productName,
  className,
}: ProductImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Set<number>>(new Set());

  const handleImageError = useCallback((index: number) => {
    setFailedImages((prev) => new Set(prev).add(index));
  }, []);

  const handleThumbnailClick = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "Escape") setLightboxOpen(false);
    },
    [handlePrev, handleNext]
  );

  return (
    <div className={cn("space-y-4", className)} onKeyDown={handleKeyDown}>
      <AnimateIn variant="scaleUp" delay={0.1}>
        <button
          type="button"
          onClick={() => !failedImages.has(activeIndex) && setLightboxOpen(true)}
          className={cn(
            "relative w-full aspect-square rounded-3xl overflow-hidden glass-panel group",
            failedImages.has(activeIndex) ? "cursor-default" : "cursor-zoom-in"
          )}
          aria-label={`View ${productName} full size`}
        >
          {failedImages.has(activeIndex) ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[rgba(197,39,37,0.06)] to-[rgba(204,73,24,0.06)]">
              <Package size={56} className="text-text-muted/30" />
              <span className="text-sm font-medium text-text-muted/50">
                Image unavailable
              </span>
            </div>
          ) : (
            <div className="absolute inset-0 p-4 md:p-8 transition-opacity duration-300">
              <Image
                src={images[activeIndex]}
                alt={`${productName} - Image ${activeIndex + 1}`}
                fill
                className="object-contain p-4 md:p-8"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                onError={() => handleImageError(activeIndex)}
              />
            </div>
          )}
        </button>
      </AnimateIn>

      {images.length > 1 && (
        <AnimateIn variant="fadeUp" delay={0.25}>
          <div className="flex gap-3" role="tablist" aria-label="Product image gallery">
            {images.slice(0, 4).map((src, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleThumbnailClick(i)}
                className={cn(
                  "relative w-16 h-16 rounded-xl overflow-hidden glass-panel border-2 transition-all duration-200 cursor-pointer",
                  "hover:-translate-y-0.5 hover:shadow-md",
                  i === activeIndex
                    ? "border-primary shadow-sm"
                    : "border-transparent hover:border-[rgba(0,0,0,0.1)]"
                )}
                role="tab"
                aria-selected={i === activeIndex}
                aria-label={`View image ${i + 1}`}
              >
                {failedImages.has(i) ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[rgba(197,39,37,0.06)] to-[rgba(204,73,24,0.06)]">
                    <Package size={16} className="text-text-muted/30" />
                  </div>
                ) : (
                  <Image
                    src={src}
                    alt={`${productName} thumbnail ${i + 1}`}
                    fill
                    className="object-contain p-1.5"
                    sizes="64px"
                    onError={() => handleImageError(i)}
                  />
                )}
              </button>
            ))}
          </div>
        </AnimateIn>
      )}

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(15,15,26,0.85)] backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          onClick={() => setLightboxOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setLightboxOpen(false)}
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full glass-panel-dark flex items-center justify-center hover:bg-[rgba(255,255,255,0.25)] transition-colors cursor-pointer z-10"
            aria-label="Close lightbox"
          >
            <X size={24} className="text-white" />
          </button>

          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-4 md:left-8 w-12 h-12 rounded-full glass-panel-dark flex items-center justify-center hover:bg-[rgba(255,255,255,0.25)] transition-colors cursor-pointer z-10"
                aria-label="Previous image"
              >
                <ChevronLeft size={24} className="text-white" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-4 md:right-8 w-12 h-12 rounded-full glass-panel-dark flex items-center justify-center hover:bg-[rgba(255,255,255,0.25)] transition-colors cursor-pointer z-10"
                aria-label="Next image"
              >
                <ChevronRight size={24} className="text-white" />
              </button>
            </>
          )}

          <div
            className="relative w-[90vw] h-[80vh] max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[activeIndex]}
              alt={`${productName} - Full size image ${activeIndex + 1}`}
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-sm font-medium">
            {activeIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </div>
  );
}
