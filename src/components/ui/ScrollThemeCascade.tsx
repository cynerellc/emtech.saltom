"use client";

import { useEffect, useRef, Children, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Section theme configuration for the cascade system.
 * Order must match the children passed to ScrollThemeCascade.
 */
const SECTIONS = [
  { id: "trust-indicators", theme: "dark-base", themeFamily: "dark" },
  { id: "about-preview", theme: "light", themeFamily: "light" },
  { id: "product-categories", theme: "dark-products", themeFamily: "dark" },
  { id: "featured-products", theme: "light", themeFamily: "light" },
  { id: "brand-partners", theme: "secondary", themeFamily: "dark" },
  { id: "why-choose-us", theme: "light", themeFamily: "light" },
  { id: "clientele-reach", theme: "dark", themeFamily: "dark" },
] as const;

interface ScrollThemeCascadeProps {
  children: ReactNode;
}

export function ScrollThemeCascade({ children }: ScrollThemeCascadeProps) {
  const wrapperRefs = useRef<(HTMLDivElement | null)[]>([]);
  const overlayRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activatedRef = useRef<Set<number>>(new Set([0]));

  const childArray = Children.toArray(children);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const triggers: ScrollTrigger[] = [];

    // Apply initial cascade state (section 0 active, all others inherit)
    updateCascade();

    // Create ScrollTriggers for sections 1–6
    for (let i = 1; i < SECTIONS.length; i++) {
      const wrapper = wrapperRefs.current[i];
      if (!wrapper) continue;

      const trigger = ScrollTrigger.create({
        trigger: wrapper,
        start: "top 40%",
        onEnter: () => {
          activatedRef.current.add(i);
          revealSection(i);
          updateCascade();
        },
        onLeaveBack: () => {
          activatedRef.current.delete(i);
          hideSection(i);
          updateCascade();
        },
      });

      triggers.push(trigger);
    }

    // Handle pre-scrolled page loads
    ScrollTrigger.refresh();

    return () => {
      triggers.forEach((t) => t.kill());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Fade overlay to 0 — reveal section's own theme */
  function revealSection(index: number) {
    const overlay = overlayRefs.current[index];
    const wrapper = wrapperRefs.current[index];
    if (!overlay || !wrapper) return;

    gsap.to(overlay, { opacity: 0, duration: 0.5, ease: "power2.out" });
    wrapper.setAttribute("data-cascade-active", "true");
  }

  /** Fade overlay to 1 — hide section behind cascade theme */
  function hideSection(index: number) {
    const overlay = overlayRefs.current[index];
    const wrapper = wrapperRefs.current[index];
    if (!overlay || !wrapper) return;

    gsap.to(overlay, { opacity: 1, duration: 0.5, ease: "power2.out" });
    wrapper.setAttribute("data-cascade-active", "false");
  }

  /** Update all inactive sections' overlays to inherit from the nearest activated section above */
  function updateCascade() {
    const activated = activatedRef.current;

    for (let j = 1; j < SECTIONS.length; j++) {
      if (activated.has(j)) continue;

      const wrapper = wrapperRefs.current[j];
      const overlay = overlayRefs.current[j];
      if (!wrapper || !overlay) continue;

      // Find cascade source: highest activated index before this section
      let sourceIndex = 0;
      for (let i = j - 1; i >= 0; i--) {
        if (activated.has(i)) {
          sourceIndex = i;
          break;
        }
      }

      const sourceTheme = SECTIONS[sourceIndex].theme;
      const sourceFamily = SECTIONS[sourceIndex].themeFamily;

      // Update overlay background class
      const classes = Array.from(overlay.classList);
      for (const cls of classes) {
        if (cls.startsWith("cascade-bg-")) overlay.classList.remove(cls);
      }
      overlay.classList.add(`cascade-bg-${sourceTheme}`);

      // Update cascade text theme data attributes
      wrapper.setAttribute("data-cascade-text-theme", sourceFamily);
      wrapper.setAttribute("data-cascade-source-theme", sourceTheme);
    }
  }

  return (
    <>
      {childArray.map((child, index) => {
        const config = SECTIONS[index];
        if (!config) return child;

        return (
          <div
            key={config.id}
            ref={(el) => {
              wrapperRefs.current[index] = el;
            }}
            className="cascade-section-wrapper"
            data-section-id={config.id}
            data-cascade-active={index === 0 ? "true" : "false"}
            data-cascade-text-theme="dark"
            data-cascade-source-theme="dark-base"
            data-section-own-theme={config.themeFamily}
          >
            {index > 0 && (
              <div
                ref={(el) => {
                  overlayRefs.current[index] = el;
                }}
                className="cascade-overlay cascade-bg-dark-base"
                aria-hidden="true"
              />
            )}
            {child}
          </div>
        );
      })}
    </>
  );
}
