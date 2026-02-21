"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "@/lib/gsap";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { MILESTONES } from "@/lib/constants";
import {
  Building2,
  Globe,
  Package,
  Landmark,
  Building,
  Monitor,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const MILESTONE_ICONS: LucideIcon[] = [
  Building2, // 1998 — Company Founded
  Globe,     // 2005 — Regional Expansion
  Package,   // 2010 — 2,500+ Products
  Landmark,  // 2015 — Government Partnerships
  Building,  // 2018 — New Corporate HQ
  Monitor,   // 2024 — Digital Transformation
];

/* ── Grey (inactive) accent values ── */
const GREY = {
  iconBg: "rgba(255, 255, 255, 0.06)",
  iconBorder: "rgba(255, 255, 255, 0.1)",
  iconColor: "rgba(255, 255, 255, 0.25)",
  ringBg: "rgba(255, 255, 255, 0.06)",
  ringBorder: "rgba(255, 255, 255, 0.1)",
  nodeShadow: "0 0 0px rgba(197,39,37,0)",
};

/* ── Red/orange (active) accent values ── */
const ACTIVE = {
  iconBg: "rgba(197, 39, 37, 0.1)",
  iconBorder: "rgba(197, 39, 37, 0.18)",
  iconColor: "#D43B39",
  ringBg: "rgba(197, 39, 37, 0.15)",
  ringBorder: "rgba(197, 39, 37, 0.25)",
  nodeShadow: "0 0 12px rgba(197,39,37,0.4)",
};

export function Timeline() {
  const desktopLineRef = useRef<HTMLDivElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  // Scroll-linked activation refs (desktop only)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activatedRef = useRef<boolean[]>(new Array(MILESTONES.length).fill(false));

  const animateMilestone = useCallback(
    (index: number, active: boolean, instant = false) => {
      const card = cardRefs.current[index];
      const node = nodeRefs.current[index];
      const duration = instant ? 0 : 0.45;
      const ease = "power2.out";
      const overwrite = "auto" as const;
      const vals = active ? ACTIVE : GREY;

      if (card) {
        const accent = card.querySelector(".accent-overlay");
        const iconCont = card.querySelector(".icon-cont");
        const iconEl = card.querySelector(".icon-el");
        const yearOv = card.querySelector(".year-overlay");

        if (accent) gsap.to(accent, { opacity: active ? 1 : 0, duration, ease, overwrite });
        if (iconCont)
          gsap.to(iconCont, {
            background: vals.iconBg,
            borderColor: vals.iconBorder,
            duration,
            ease,
            overwrite,
          });
        if (iconEl) gsap.to(iconEl, { color: vals.iconColor, duration, ease, overwrite });
        if (yearOv) gsap.to(yearOv, { opacity: active ? 1 : 0, duration, ease, overwrite });
      }

      if (node) {
        const overlay = node.querySelector(".node-overlay");
        const dot = node.querySelector(".node-dot");
        const ring = node.querySelector(".node-ring");

        if (overlay) gsap.to(overlay, { opacity: active ? 1 : 0, duration, ease, overwrite });
        if (dot) gsap.to(dot, { boxShadow: vals.nodeShadow, duration, ease, overwrite });
        if (ring)
          gsap.to(ring, {
            background: vals.ringBg,
            borderColor: vals.ringBorder,
            duration,
            ease,
            overwrite,
          });
      }
    },
    []
  );

  useEffect(() => {
    if (!sectionRef.current) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reduced-motion: show everything active immediately
    if (prefersReduced) {
      for (let i = 0; i < MILESTONES.length; i++) {
        activatedRef.current[i] = true;
        animateMilestone(i, true, true);
      }
      return;
    }

    const lineEl = isMobile ? mobileLineRef.current : desktopLineRef.current;
    if (!lineEl) return;

    const count = MILESTONES.length;

    const tween = gsap.fromTo(
      lineEl,
      { scaleX: isMobile ? 1 : 0, scaleY: isMobile ? 0 : 1 },
      {
        scaleX: 1,
        scaleY: 1,
        duration: 1.5,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "bottom 50%",
          scrub: 1,
          onUpdate: isMobile
            ? undefined
            : (self) => {
                const progress = self.progress;
                for (let i = 0; i < count; i++) {
                  const threshold = count <= 1 ? 0 : i / (count - 1);
                  const shouldBeActive = progress >= threshold;
                  if (shouldBeActive !== activatedRef.current[i]) {
                    activatedRef.current[i] = shouldBeActive;
                    animateMilestone(i, shouldBeActive);
                  }
                }
              },
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [isMobile, animateMilestone]);

  /* ── Shared card renderer (used by both above & below grids) ── */
  function renderCard(
    milestone: (typeof MILESTONES)[number],
    index: number,
    Icon: LucideIcon,
    direction: "above" | "below"
  ) {
    return (
      <div
        ref={(el) => {
          cardRefs.current[index] = el;
        }}
        className={`group glass-panel-dark rounded-2xl p-5 text-center relative overflow-hidden transition-all duration-300 ${
          direction === "above"
            ? "hover:-translate-y-0.5"
            : "hover:translate-y-0.5"
        } hover:shadow-[0_12px_40px_rgba(0,0,0,0.3),0_0_20px_rgba(197,39,37,0.08)]`}
      >
        {/* Accent bar: grey base + colored overlay */}
        <div className="absolute top-0 left-0 right-0 h-[2px]">
          <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-colors duration-300" />
          <div className="accent-overlay absolute inset-0 gradient-primary opacity-0" />
        </div>

        {/* Icon */}
        <div
          className="icon-cont w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
          style={{
            background: GREY.iconBg,
            border: `1px solid ${GREY.iconBorder}`,
          }}
        >
          <Icon
            className="icon-el w-5 h-5"
            style={{ color: GREY.iconColor }}
          />
        </div>

        {/* Year: grey base text + gradient overlay */}
        <div className="relative mb-1">
          <div className="text-[26px] font-extrabold text-white/25">
            {milestone.year}
          </div>
          <div className="year-overlay absolute inset-0 text-[26px] font-extrabold gradient-text-primary opacity-0">
            {milestone.year}
          </div>
        </div>

        <div className="text-sm font-semibold text-white mb-1.5">
          {milestone.title}
        </div>
        <p className="text-xs text-white/50 leading-relaxed line-clamp-3">
          {milestone.description}
        </p>
      </div>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-28 relative overflow-hidden section-mesh-dark"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[30%] left-[10%] w-[400px] h-[400px] rounded-full animate-pulse-soft"
          style={{
            background:
              "radial-gradient(circle, rgba(197,39,37,0.06) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-[20%] right-[15%] w-[300px] h-[300px] rounded-full animate-float"
          style={{
            background:
              "radial-gradient(circle, rgba(204,73,24,0.04) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimateIn>
          <SectionLabel className="justify-center" light>
            OUR JOURNEY
          </SectionLabel>
        </AnimateIn>
        <AnimateIn delay={0.1}>
          <h2 className="text-3xl sm:text-[40px] font-bold text-white leading-tight mb-4 text-center">
            Milestones That{" "}
            <span className="gradient-text-primary">Define Us</span>
          </h2>
        </AnimateIn>
        <AnimateIn delay={0.15}>
          <p className="text-base text-white/50 max-w-lg mx-auto text-center mb-16">
            Over two decades of building trust and delivering excellence
          </p>
        </AnimateIn>

        {/* ── Desktop Timeline ── */}
        <div className="hidden lg:block">
          {/* Row of above cards (1st, 3rd, 5th) */}
          <div className="grid grid-cols-6 gap-x-5 items-end">
            {MILESTONES.map((milestone, index) => {
              const isAbove = index % 2 === 0;
              const Icon = MILESTONE_ICONS[index];
              return (
                <div key={milestone.year}>
                  {isAbove ? (
                    <AnimateIn
                      variant="fadeDown"
                      delay={0.2 + index * 0.1}
                    >
                      {renderCard(milestone, index, Icon, "above")}
                    </AnimateIn>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Timeline line + nodes */}
          <div className="relative py-3">
            <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-[2px] bg-[rgba(255,255,255,0.06)]">
              <div
                ref={desktopLineRef}
                className="absolute inset-0 h-full origin-left"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(197,39,37,0.8), rgba(204,73,24,0.5), rgba(197,39,37,0.8))",
                  transformOrigin: "left center",
                }}
              />
            </div>
            <div className="grid grid-cols-6 gap-x-5 relative z-10">
              {MILESTONES.map((_, index) => (
                <div
                  key={index}
                  ref={(el) => {
                    nodeRefs.current[index] = el;
                  }}
                  className="flex flex-col items-center"
                >
                  <div className="w-px h-3 bg-gradient-to-b from-white/15 to-transparent" />
                  <AnimateIn
                    variant="scaleUp"
                    delay={0.3 + index * 0.1}
                  >
                    <div className="node-dot relative" style={{ boxShadow: GREY.nodeShadow }}>
                      {/* Grey base circle */}
                      <div className="w-5 h-5 rounded-full bg-white/20" />
                      {/* Gradient overlay */}
                      <div className="node-overlay absolute inset-0 rounded-full gradient-primary opacity-0" />
                      {/* Pulse ring */}
                      <div
                        className="node-ring absolute -inset-2.5 rounded-full animate-pulse-soft"
                        style={{
                          background: GREY.ringBg,
                          border: `1px solid ${GREY.ringBorder}`,
                        }}
                      />
                    </div>
                  </AnimateIn>
                  <div className="w-px h-3 bg-gradient-to-t from-white/15 to-transparent" />
                </div>
              ))}
            </div>
          </div>

          {/* Row of below cards (2nd, 4th, 6th) */}
          <div className="grid grid-cols-6 gap-x-5 items-start">
            {MILESTONES.map((milestone, index) => {
              const isAbove = index % 2 === 0;
              const Icon = MILESTONE_ICONS[index];
              return (
                <div key={milestone.year}>
                  {!isAbove ? (
                    <AnimateIn
                      variant="fadeUp"
                      delay={0.2 + index * 0.1}
                    >
                      {renderCard(milestone, index, Icon, "below")}
                    </AnimateIn>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Mobile Timeline ── */}
        <div className="lg:hidden relative pl-14">
          <div className="absolute left-[19px] top-0 bottom-0 w-[2px] bg-[rgba(255,255,255,0.06)]">
            <div
              ref={mobileLineRef}
              className="absolute inset-0 w-full origin-top"
              style={{
                background:
                  "linear-gradient(180deg, rgba(197,39,37,0.8), rgba(204,73,24,0.5))",
                transformOrigin: "top center",
              }}
            />
          </div>

          <div className="space-y-8">
            {MILESTONES.map((milestone, index) => {
              const Icon = MILESTONE_ICONS[index];
              return (
                <div key={milestone.year} className="relative">
                  <AnimateIn
                    variant="scaleUp"
                    delay={0.1 + index * 0.08}
                  >
                    <div className="absolute left-[-34px] top-5 z-10">
                      <div className="w-[30px] h-[30px] rounded-full gradient-primary flex items-center justify-center relative shadow-[0_0_12px_rgba(197,39,37,0.35)]">
                        <Icon className="w-3.5 h-3.5 text-white" />
                        <div
                          className="absolute -inset-2 rounded-full"
                          style={{
                            background: "rgba(197, 39, 37, 0.12)",
                            border: "1px solid rgba(197, 39, 37, 0.2)",
                          }}
                        />
                      </div>
                    </div>
                  </AnimateIn>

                  <AnimateIn
                    variant="fadeLeft"
                    delay={0.15 + index * 0.08}
                    className="flex-1"
                  >
                    <div className="glass-panel-dark rounded-2xl p-5 relative overflow-hidden transition-all duration-300 active:scale-[0.99]">
                      <div className="absolute top-0 left-0 w-16 h-[2px] gradient-primary" />
                      <div className="flex items-baseline gap-3 mb-2">
                        <span className="text-2xl font-extrabold gradient-text-primary">
                          {milestone.year}
                        </span>
                        <span className="text-base font-semibold text-white">
                          {milestone.title}
                        </span>
                      </div>
                      <p className="text-sm text-white/50 leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </AnimateIn>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
