"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface ScrollTriggerConfig {
  trigger?: string | Element;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  toggleActions?: string;
  once?: boolean;
}

export function useGsapScrollTrigger(
  animation: (gsapInstance: typeof gsap, trigger: HTMLElement) => void,
  config?: ScrollTriggerConfig
) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      animation(gsap, ref.current!);
    }, ref);

    return () => {
      ctx.revert();
    };
  }, [animation]);

  return ref;
}

export function useScrollTrigger() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return ref;
}
