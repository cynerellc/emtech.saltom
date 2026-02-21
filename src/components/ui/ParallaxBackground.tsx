"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion, useIsMobile } from "@/hooks/useMediaQuery";

interface ParallaxBackgroundProps {
  src: string;
  alt: string;
  speed?: number;
  overlay?: string;
  className?: string;
  priority?: boolean;
}

export function ParallaxBackground({
  src,
  alt,
  speed = 0.3,
  overlay,
  className,
  priority = false,
}: ParallaxBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (reducedMotion || isMobile || !containerRef.current || !imageRef.current) return;

    const tl = gsap.to(imageRef.current, {
      yPercent: speed * 100,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [speed, reducedMotion, isMobile]);

  return (
    <div ref={containerRef} className={cn("absolute inset-0 overflow-hidden", className)}>
      <div
        ref={imageRef}
        className="absolute inset-0"
        style={{ top: "-20%", bottom: "-20%", height: "140%" }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          priority={priority}
          sizes="100vw"
        />
      </div>
      {overlay && (
        <div className="absolute inset-0" style={{ background: overlay }} />
      )}
    </div>
  );
}
