"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

type AnimationVariant =
  | "fadeUp"
  | "fadeDown"
  | "fadeLeft"
  | "fadeRight"
  | "scaleUp"
  | "blurUp";

interface AnimateInProps {
  children: React.ReactNode;
  variant?: AnimationVariant;
  delay?: number;
  duration?: number;
  className?: string;
  triggerStart?: string;
}

const ANIMATIONS: Record<
  AnimationVariant,
  { from: gsap.TweenVars; to: gsap.TweenVars }
> = {
  fadeUp: { from: { opacity: 0, y: 32 }, to: { opacity: 1, y: 0 } },
  fadeDown: { from: { opacity: 0, y: -32 }, to: { opacity: 1, y: 0 } },
  fadeLeft: { from: { opacity: 0, x: -40 }, to: { opacity: 1, x: 0 } },
  fadeRight: { from: { opacity: 0, x: 40 }, to: { opacity: 1, x: 0 } },
  scaleUp: {
    from: { opacity: 0, scale: 0.92 },
    to: { opacity: 1, scale: 1 },
  },
  blurUp: {
    from: { opacity: 0, y: 24, filter: "blur(6px)" },
    to: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
};

export function AnimateIn({
  children,
  variant = "fadeUp",
  delay = 0,
  duration = 0.7,
  className,
  triggerStart = "top 88%",
}: AnimateInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(el, { opacity: 1 });
      return;
    }

    const { from, to } = ANIMATIONS[variant];

    const tween = gsap.fromTo(el, from, {
      ...to,
      duration,
      delay,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: triggerStart,
        toggleActions: "play none none none",
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [variant, delay, duration, triggerStart]);

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}
