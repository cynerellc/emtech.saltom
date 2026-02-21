"use client";

import { useEffect, useRef, useState } from "react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { gsap } from "@/lib/gsap";

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  duration = 2,
  className,
}: AnimatedCounterProps) {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.5 });
  const numberRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!isIntersecting || hasAnimated || !numberRef.current) return;

    if (reducedMotion) {
      numberRef.current.textContent = end.toLocaleString();
      setHasAnimated(true);
      return;
    }

    const obj = { value: 0 };
    gsap.to(obj, {
      value: end,
      duration,
      ease: "power1.out",
      onUpdate: () => {
        if (numberRef.current) {
          numberRef.current.textContent = Math.round(obj.value).toLocaleString();
        }
      },
    });
    setHasAnimated(true);
  }, [isIntersecting, end, duration, hasAnimated, reducedMotion]);

  return (
    <div ref={ref} className={className}>
      <span style={{ fontVariantNumeric: "tabular-nums" }}>
        {prefix}
        <span ref={numberRef}>0</span>
        {suffix}
      </span>
    </div>
  );
}
