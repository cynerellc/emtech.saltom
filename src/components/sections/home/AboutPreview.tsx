"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  Award,
  ShieldCheck,
  Truck,
  Package,
  ArrowRight,
  ImageOff,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  usePrefersReducedMotion,
  useIsMobile,
} from "@/hooks/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

const KEY_POINTS = [
  {
    icon: ShieldCheck,
    title: "FDA Registered Partners",
    description: "Sole agency for FDA-registered manufacturers worldwide",
  },
  {
    icon: Truck,
    title: "24-Hour Delivery",
    description: "Rapid order fulfillment from our Ajman warehouse",
  },
  {
    icon: Package,
    title: "2,500+ Product Range",
    description: "Comprehensive medical supplies for every department",
  },
];

export function AboutPreview() {
  const [imageError, setImageError] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxImageRef = useRef<HTMLDivElement>(null);

  const handleImageError = useCallback(() => {
    setImageError(true);
  }, []);

  // Animation 1: Scroll-linked image parallax
  useEffect(() => {
    if (reducedMotion || isMobile || !sectionRef.current || !parallaxImageRef.current) return;

    const tl = gsap.to(parallaxImageRef.current, {
      yPercent: 15,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [reducedMotion, isMobile]);

  const animate = !reducedMotion;

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-28 overflow-hidden section-mesh-light">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[30%] right-[10%] w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(197,39,37,0.03) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <AnimateIn variant="fadeLeft" className="lg:col-span-7">
            <div className="relative">
              {/* Animation 5: Rotating gradient border + Animation 3: Periodic glass shine */}
              <div
                className={`relative rounded-3xl overflow-hidden glass-panel p-2 glass-shine ${animate ? "glass-shine-periodic" : ""}`}
              >
                {/* Animated conic-gradient border overlay */}
                <div
                  className={`absolute inset-0 rounded-3xl pointer-events-none z-10 ${animate ? "opacity-40" : "opacity-0"}`}
                  style={animate ? {
                    background: "conic-gradient(from var(--border-angle), rgba(197,39,37,0.3), rgba(204,73,24,0.3), rgba(197,39,37,0.05), rgba(204,73,24,0.3), rgba(197,39,37,0.3))",
                    mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    maskComposite: "exclude",
                    WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    padding: "2px",
                    borderRadius: "24px",
                    animation: "borderGradientRotate 4s linear infinite",
                  } : {
                    background: "linear-gradient(135deg, rgba(197,39,37,0.3), rgba(204,73,24,0.3))",
                    mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    maskComposite: "exclude",
                    WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    padding: "2px",
                    borderRadius: "24px",
                  }}
                />

                {/* Animation 1: Parallax wrapper */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                  <div
                    ref={parallaxImageRef}
                    className="absolute inset-0"
                    style={!reducedMotion && !isMobile ? {
                      top: "-15%",
                      bottom: "-15%",
                      height: "130%",
                    } : undefined}
                  >
                    {imageError ? (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 gradient-primary">
                        <ImageOff className="w-12 h-12 text-white/60" />
                        <span className="text-sm text-white/60 font-medium">
                          Image unavailable
                        </span>
                      </div>
                    ) : (
                      // Animation 6: Image breathing (scale pulse)
                      <Image
                        src="/images/about/about-preview.jpg"
                        alt="Saltom Medical warehouse and corporate office in Ajman, UAE"
                        fill
                        className={`object-cover ${animate ? "animate-image-breathe" : ""}`}
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        onError={handleImageError}
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* Animation 2: Floating "Est. 1998" badge */}
              <div className="absolute -top-5 right-5 z-20">
                <div className={`glass-elevated rounded-2xl px-5 py-3 flex items-center gap-2.5 ${animate ? "animate-float" : ""}`} style={{ background: "rgba(255, 255, 255, 0.25)" }}>
                  <div className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center">
                    <Award className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-[13px] text-text-muted uppercase tracking-wider">
                      Since
                    </p>
                    <p className="text-lg font-bold text-text-primary">
                      Est. 1998
                    </p>
                  </div>
                </div>
              </div>

              {/* Key points overlaying image bottom */}
              <div className="relative z-10 -mt-10 sm:-mt-16 mx-3 sm:mx-4 flex flex-col sm:flex-row gap-2.5">
                {KEY_POINTS.map((point, index) => {
                  const Icon = point.icon;
                  return (
                    <AnimateIn key={index} variant="fadeUp" delay={0.3 + index * 0.1}>
                      <div
                        className={`flex-1 rounded-xl px-3.5 py-3 border border-white/[0.12] ${animate ? "animate-float" : ""}`}
                        style={{
                          background: "rgba(15, 15, 15, 0.75)",
                          backdropFilter: "blur(20px)",
                          WebkitBackdropFilter: "blur(20px)",
                          animationDelay: animate ? `${index * 0.7}s` : undefined,
                        }}
                      >
                        <div className="flex items-center gap-2.5 mb-1">
                          {/* Animation 4: Staggered icon glow pulse */}
                          <div
                            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                            style={animate ? {
                              backgroundColor: "rgba(197, 39, 37, 0.15)",
                              animation: "iconGlowPulse 3s ease-in-out infinite",
                              animationDelay: `${index * 0.8}s`,
                            } : {
                              backgroundColor: "rgba(197, 39, 37, 0.15)",
                            }}
                          >
                            <Icon className="w-3.5 h-3.5 text-primary" />
                          </div>
                          <h3 className="text-[13px] font-semibold text-white leading-tight">
                            {point.title}
                          </h3>
                        </div>
                        <p className="text-[12px] text-white/55 leading-[1.4] pl-[38px]">
                          {point.description}
                        </p>
                      </div>
                    </AnimateIn>
                  );
                })}
              </div>
            </div>
          </AnimateIn>

          <div className="lg:col-span-5">
            <AnimateIn>
              <SectionLabel>About Saltom</SectionLabel>
            </AnimateIn>

            <AnimateIn delay={0.1}>
              <h2 className="text-[26px] sm:text-[32px] md:text-[48px] font-bold text-text-primary leading-[1.15] tracking-[-0.02em] mb-6">
                Your Trusted Partner in{" "}
                <span className="gradient-text-primary">Healthcare Excellence</span>
              </h2>
            </AnimateIn>

            <AnimateIn delay={0.15}>
              <div className="space-y-4 mb-8 max-w-[480px]">
                <p className="text-base text-text-secondary leading-[1.6]">
                  <span className="gradient-text-primary font-semibold">
                    Saltom Medical
                  </span>{" "}
                  Equipment Trading LLC has been a pillar of the healthcare supply
                  chain in the Middle East since 1998. Operating from our
                  MOH-registered warehouse in Al Jurf 1, Ajman, we distribute over
                  2,500 premium medical products across the UAE and GCC region.
                </p>
                <p className="text-base text-text-secondary leading-[1.6]">
                  As sole agents for leading international manufacturers, we
                  ensure every product meets the highest quality standards while
                  maintaining economic pricing. Our dedicated team provides 24-hour
                  order fulfillment and comprehensive after-sales support.
                </p>
              </div>
            </AnimateIn>

            <AnimateIn delay={0.5}>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-primary font-semibold text-[15px] hover:gap-3 transition-all duration-300"
              >
                <span className="relative">
                  Learn More About Us
                  <span className="absolute left-0 -bottom-0.5 w-0 h-[2px] gradient-primary group-hover:w-full transition-all duration-300" />
                </span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </AnimateIn>
          </div>
        </div>
      </div>
    </section>
  );
}
