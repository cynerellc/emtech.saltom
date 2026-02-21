"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { MILESTONES } from "@/lib/constants";

export function Timeline() {
  const desktopLineRef = useRef<HTMLDivElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!sectionRef.current) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lineEl = isMobile ? mobileLineRef.current : desktopLineRef.current;
    if (!lineEl) return;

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
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [isMobile]);

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-28 relative overflow-hidden section-mesh-dark"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[30%] left-[10%] w-[400px] h-[400px] rounded-full animate-pulse-soft"
          style={{
            background: "radial-gradient(circle, rgba(197,39,37,0.06) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-[20%] right-[15%] w-[300px] h-[300px] rounded-full animate-float"
          style={{
            background: "radial-gradient(circle, rgba(204,73,24,0.04) 0%, transparent 70%)",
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
            Milestones That <span className="gradient-text-primary">Define Us</span>
          </h2>
        </AnimateIn>
        <AnimateIn delay={0.15}>
          <p className="text-base text-white/50 max-w-lg mx-auto text-center mb-16">
            Over two decades of building trust and delivering excellence
          </p>
        </AnimateIn>

        <div className="hidden lg:block relative">
          <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-[2px] bg-[rgba(255,255,255,0.06)]">
            <div
              ref={desktopLineRef}
              className="absolute inset-0 h-full origin-left"
              style={{
                background: "linear-gradient(90deg, rgba(197,39,37,0.7), rgba(204,73,24,0.5), rgba(197,39,37,0.7))",
                transformOrigin: "left center",
              }}
            />
          </div>

          <div className="grid grid-cols-6 gap-5 relative">
            {MILESTONES.map((milestone, index) => {
              const isAbove = index % 2 === 0;
              return (
                <div
                  key={milestone.year}
                  className="relative flex flex-col items-center"
                >
                  {isAbove ? (
                    <>
                      <AnimateIn variant="fadeDown" delay={0.2 + index * 0.1}>
                        <div className="glass-panel-dark rounded-2xl p-5 text-center relative overflow-hidden mb-6" style={{ minHeight: "150px" }}>
                          <div className="absolute top-0 left-0 right-0 h-[2px] gradient-primary" />
                          <div className="text-[28px] font-extrabold gradient-text-primary mb-2">
                            {milestone.year}
                          </div>
                          <div className="text-sm font-semibold text-white mb-2">
                            {milestone.title}
                          </div>
                          <p className="text-xs text-white/50 leading-relaxed line-clamp-3">
                            {milestone.description}
                          </p>
                        </div>
                      </AnimateIn>
                      <AnimateIn variant="scaleUp" delay={0.3 + index * 0.1}>
                        <div className="relative z-10">
                          <div className="w-4 h-4 rounded-full gradient-primary relative">
                            <div
                              className="absolute -inset-2 rounded-full animate-pulse-soft"
                              style={{
                                background: "rgba(197, 39, 37, 0.2)",
                                border: "1px solid rgba(197, 39, 37, 0.3)",
                              }}
                            />
                          </div>
                        </div>
                      </AnimateIn>
                      <div className="h-20" />
                    </>
                  ) : (
                    <>
                      <div className="h-20" />
                      <AnimateIn variant="scaleUp" delay={0.3 + index * 0.1}>
                        <div className="relative z-10">
                          <div className="w-4 h-4 rounded-full gradient-primary relative">
                            <div
                              className="absolute -inset-2 rounded-full animate-pulse-soft"
                              style={{
                                background: "rgba(197, 39, 37, 0.2)",
                                border: "1px solid rgba(197, 39, 37, 0.3)",
                              }}
                            />
                          </div>
                        </div>
                      </AnimateIn>
                      <AnimateIn variant="fadeUp" delay={0.2 + index * 0.1}>
                        <div className="glass-panel-dark rounded-2xl p-5 text-center relative overflow-hidden mt-6" style={{ minHeight: "150px" }}>
                          <div className="absolute top-0 left-0 right-0 h-[2px] gradient-primary" />
                          <div className="text-[28px] font-extrabold gradient-text-primary mb-2">
                            {milestone.year}
                          </div>
                          <div className="text-sm font-semibold text-white mb-2">
                            {milestone.title}
                          </div>
                          <p className="text-xs text-white/50 leading-relaxed line-clamp-3">
                            {milestone.description}
                          </p>
                        </div>
                      </AnimateIn>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:hidden relative pl-10">
          <div className="absolute left-[14px] top-0 bottom-0 w-[2px] bg-[rgba(255,255,255,0.06)]">
            <div
              ref={mobileLineRef}
              className="absolute inset-0 w-full origin-top"
              style={{
                background: "linear-gradient(180deg, rgba(197,39,37,0.7), rgba(204,73,24,0.5))",
                transformOrigin: "top center",
              }}
            />
          </div>

          <div className="space-y-6">
            {MILESTONES.map((milestone, index) => (
              <div key={milestone.year} className="relative flex items-start">
                <AnimateIn variant="scaleUp" delay={0.1 + index * 0.08}>
                  <div className="absolute left-[-24px] top-6 z-10">
                    <div className="w-4 h-4 rounded-full gradient-primary relative">
                      <div
                        className="absolute -inset-2 rounded-full"
                        style={{
                          background: "rgba(197, 39, 37, 0.15)",
                          border: "1px solid rgba(197, 39, 37, 0.25)",
                        }}
                      />
                    </div>
                  </div>
                </AnimateIn>

                <AnimateIn variant={index % 2 === 0 ? "fadeLeft" : "fadeRight"} delay={0.15 + index * 0.08} className="flex-1">
                  <div className="glass-panel-dark rounded-2xl p-5 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-12 h-[2px] gradient-primary" />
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
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
