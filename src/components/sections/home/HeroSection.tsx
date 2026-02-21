"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { GlassButton } from "@/components/ui/GlassButton";
import { AnimateIn } from "@/components/ui/AnimateIn";
import {
  Download,
  ArrowRight,
  Calendar,
  Package,
  Globe,
} from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion, useIsMobile } from "@/hooks/useMediaQuery";

const HERO_IMAGES = [
  { src: "/images/hero/home-hero.jpg", alt: "Modern healthcare facility with advanced medical equipment" },
  { src: "/images/hero/about-hero.jpg", alt: "Medical professionals in a clinical environment" },
  { src: "/images/hero/products-hero.jpg", alt: "Premium medical disposables and surgical instruments" },
  { src: "/images/hero/contact-hero.jpg", alt: "Healthcare consultation and customer support" },
  { src: "/images/hero/cta-banner.jpg", alt: "Medical equipment distribution across the Middle East" },
];

const HERO_STATS = [
  { icon: Calendar, value: "25+", label: "Years of Excellence" },
  { icon: Package, value: "2,500+", label: "Medical Products" },
  { icon: Globe, value: "70+", label: "Countries Served" },
];

const INTERVAL_MS = 5000;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedNumber, setDisplayedNumber] = useState(1);
  const [numberAnimState, setNumberAnimState] = useState<"in" | "out">("in");
  const containerRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();

  // Animate number out, swap, then animate in
  useEffect(() => {
    setNumberAnimState("out");
    const timeout = setTimeout(() => {
      setDisplayedNumber(activeIndex + 1);
      setNumberAnimState("in");
    }, 300);
    return () => clearTimeout(timeout);
  }, [activeIndex]);

  // Auto-advance slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  // Parallax scroll effect on the image container
  useEffect(() => {
    if (reducedMotion || isMobile || !containerRef.current || !parallaxRef.current) return;

    const tl = gsap.to(parallaxRef.current, {
      yPercent: 30,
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
  }, [reducedMotion, isMobile]);

  const goToSlide = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-end overflow-hidden">
      {/* Background image carousel */}
      <div ref={containerRef} className="absolute inset-0 overflow-hidden">
        <div
          ref={parallaxRef}
          className="absolute inset-0"
          style={{ top: "-20%", bottom: "-20%", height: "140%" }}
        >
          {HERO_IMAGES.map((image, i) => (
            <div
              key={image.src}
              className="absolute inset-0 transition-opacity duration-[1200ms] ease-in-out"
              style={{ opacity: i === activeIndex ? 1 : 0 }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className={`object-cover transition-transform duration-[6000ms] ease-out ${
                  i === activeIndex ? "scale-110" : "scale-100"
                }`}
                priority={i === 0}
                sizes="100vw"
              />
            </div>
          ))}
        </div>

        {/* Dark overlay — bottom-up for content + top-down for nav readability */}
        <div
          className="absolute inset-0"
          style={{
            background: [
              "linear-gradient(to bottom, rgba(10,10,20,0.6) 0%, rgba(10,10,20,0.25) 8%, transparent 18%)",
              "linear-gradient(to top, rgba(10,10,20,0.92) 0%, rgba(15,15,26,0.6) 40%, rgba(15,15,26,0.2) 70%, transparent 100%)",
            ].join(", "),
          }}
        />
      </div>

      {/* Decorative gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[10%] right-[5%] w-[600px] h-[600px] rounded-full opacity-[0.10]"
          style={{
            background: "radial-gradient(circle, #C52725 0%, transparent 65%)",
            filter: "blur(100px)",
          }}
        />
        <div
          className="absolute bottom-[30%] left-[3%] w-[400px] h-[400px] rounded-full opacity-[0.07]"
          style={{
            background: "radial-gradient(circle, #CC4918 0%, transparent 65%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute bottom-[15%] left-[15%] w-[700px] h-[350px] pointer-events-none opacity-[0.08]"
          style={{
            background:
              "radial-gradient(ellipse at center, #C52725 0%, transparent 65%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 pb-28 md:pb-36">
        {/* Badge */}
        <AnimateIn variant="fadeUp" delay={0.3}>
          <span className="glass-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[12px] sm:text-[13px] uppercase tracking-[0.15em] text-[rgba(255,255,255,0.65)] font-medium mb-7">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C52725] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full gradient-primary" />
            </span>
            Established {COMPANY.established} &middot; Ajman, UAE
          </span>
        </AnimateIn>

        {/* Headline */}
        <AnimateIn variant="blurUp" delay={0.5}>
          <h1 className="text-[36px] sm:text-[44px] md:text-[56px] lg:text-[72px] xl:text-[80px] font-extrabold text-white leading-[1.05] tracking-[-0.03em] max-w-[900px] mb-5 md:mb-7">
            Precision Healthcare Solutions for the{" "}
            <span className="gradient-text-primary relative">
              Middle East
              <span
                className="absolute -bottom-1 left-0 w-full h-[3px] rounded-full opacity-60"
                style={{
                  background: "linear-gradient(90deg, #C52725, #CC4918)",
                }}
              />
            </span>
          </h1>
        </AnimateIn>

        {/* Subheading */}
        <AnimateIn variant="fadeUp" delay={0.7}>
          <p className="text-[15px] sm:text-base md:text-lg lg:text-xl text-[rgba(255,255,255,0.7)] max-w-[540px] leading-[1.7] mb-10 md:mb-12">
            Leading distributor of premium medical disposables, surgical
            instruments, and hospital equipment across the GCC region.
          </p>
        </AnimateIn>

        {/* CTA Buttons */}
        <AnimateIn variant="fadeUp" delay={0.9}>
          <div className="flex flex-wrap items-center gap-4 mb-12 md:mb-14">
            <GlassButton
              variant="primary"
              size="lg"
              href="/products"
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
            >
              Explore Products
            </GlassButton>
            <GlassButton
              variant="glass"
              size="lg"
              href={COMPANY.catalogueUrl}
              icon={<Download className="w-4 h-4" />}
            >
              Download Catalogue
            </GlassButton>
          </div>
        </AnimateIn>

        {/* Stats strip */}
        <AnimateIn variant="fadeUp" delay={1.1}>
          <div className="flex items-center gap-0">
            {HERO_STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="flex items-center">
                  {i > 0 && (
                    <div className="hidden sm:block w-px h-10 bg-white/15 mx-5 md:mx-7" />
                  )}
                  {i > 0 && (
                    <div className="block sm:hidden w-px h-8 bg-white/10 mx-3" />
                  )}
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0 shadow-[0_2px_12px_rgba(197,39,37,0.25)]">
                      <Icon size={17} className="text-white" />
                    </div>
                    <div>
                      <div className="text-lg md:text-xl font-bold text-white leading-none tracking-tight">
                        {stat.value}
                      </div>
                      <div className="text-[11px] md:text-xs text-white/45 font-medium mt-0.5">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </AnimateIn>
      </div>

      {/* Slide indicators */}
      <AnimateIn
        variant="fadeUp"
        delay={1.3}
        className="absolute bottom-28 md:bottom-32 right-6 md:right-12 lg:right-20 z-10"
      >
        <div className="relative">
          {/* Floating number circle */}
          <div
            className="absolute -top-8 flex items-center justify-center w-7 h-7 rounded-full border border-white/30 transition-[left] duration-500 ease-out"
            style={{
              left: `${activeIndex * (16 + 12) + 48 / 2}px`,
              transform: "translateX(-50%)",
              animation: numberAnimState === "in"
                ? "heroNumberIn 450ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards"
                : "heroNumberOut 250ms ease-in forwards",
            }}
          >
            <span className="text-white text-[11px] font-semibold leading-none tracking-wide">
              {displayedNumber}
            </span>
          </div>

          {/* Progress bars */}
          <div className="flex items-center gap-3">
            {HERO_IMAGES.map((_, i) => {
              const isActive = i === activeIndex;
              return (
                <button
                  key={i}
                  onClick={() => goToSlide(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className="relative flex items-center h-6"
                >
                  <div
                    className="relative overflow-hidden rounded-full transition-all duration-500 ease-out"
                    style={{
                      width: isActive ? 48 : 16,
                      height: isActive ? 3 : 2,
                      backgroundColor: isActive ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.35)",
                    }}
                  >
                    {isActive && (
                      <div
                        className="absolute inset-y-0 left-0 rounded-full"
                        style={{
                          background: "linear-gradient(90deg, #C52725, #CC4918)",
                          animation: `heroProgress ${INTERVAL_MS}ms linear forwards`,
                        }}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </AnimateIn>

      {/* Scroll indicator */}
      <AnimateIn
        variant="fadeUp"
        delay={1.5}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-[11px] text-white/35 tracking-[0.2em] uppercase font-medium">
            Scroll
          </span>
          <div className="relative w-px h-8 overflow-hidden">
            <div
              className="absolute w-full bg-gradient-to-b from-white/50 to-transparent"
              style={{
                height: "50%",
                animation: "scrollLine 1.8s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </AnimateIn>
    </section>
  );
}
