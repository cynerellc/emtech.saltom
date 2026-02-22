"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { GlassButton } from "@/components/ui/GlassButton";
import { AnimateIn } from "@/components/ui/AnimateIn";
import {
  Download,
  ArrowRight,
} from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion, useIsMobile } from "@/hooks/useMediaQuery";

const HERO_SLIDES = [
  {
    src: "/images/hero/home-hero.jpg",
    alt: "Modern healthcare facility with advanced medical equipment",
    title: "Precision Healthcare Solutions for the",
    accent: "Middle East",
    description:
      "Leading distributor of premium medical disposables, surgical instruments, and hospital equipment across the GCC region.",
  },
  {
    src: "/images/hero/about-hero.jpg",
    alt: "Medical professionals in a clinical environment",
    title: "Trusted by Healthcare Professionals",
    accent: "Since 1998",
    description:
      "Over two decades of dedicated partnership with hospitals, clinics, and healthcare providers across the region.",
  },
  {
    src: "/images/hero/products-hero.jpg",
    alt: "Premium medical disposables and surgical instruments",
    title: "Premium Medical Disposables &",
    accent: "Surgical Instruments",
    description:
      "Comprehensive range of certified, high-quality products sourced from world-renowned manufacturers.",
  },
  {
    src: "/images/hero/contact-hero.jpg",
    alt: "Healthcare consultation and customer support",
    title: "Your Dedicated Partner in",
    accent: "Healthcare Excellence",
    description:
      "End-to-end support from product consultation to delivery, ensuring seamless procurement for every facility.",
  },
  {
    src: "/images/hero/cta-banner.jpg",
    alt: "Medical equipment distribution across the Middle East",
    title: "Delivering Across the",
    accent: "GCC & Beyond",
    description:
      "Reliable distribution network spanning the UAE, Saudi Arabia, Oman, and emerging markets throughout the Middle East.",
  },
];

const INTERVAL_MS = 5000;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedNumber, setDisplayedNumber] = useState(1);
  const [numberAnimState, setNumberAnimState] = useState<"in" | "out">("in");
  const [displayedSlide, setDisplayedSlide] = useState(0);
  const [textVisible, setTextVisible] = useState(true);
  const isFirstRender = useRef(true);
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

  // Animate text out, swap content, then animate text in
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    setTextVisible(false);

    const timeout = setTimeout(() => {
      setDisplayedSlide(activeIndex);
      setTextVisible(true);
    }, 400);

    return () => clearTimeout(timeout);
  }, [activeIndex]);

  // Auto-advance slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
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
    <section className="relative w-full h-[95vh] min-h-[600px] md:min-h-[700px] flex items-end overflow-hidden">
      {/* Background image carousel */}
      <div ref={containerRef} className="absolute inset-0 overflow-hidden">
        <div
          ref={parallaxRef}
          className="absolute inset-0"
          style={{ top: "-20%", bottom: "-20%", height: "140%" }}
        >
          {HERO_SLIDES.map((slide, i) => (
            <div
              key={slide.src}
              className="absolute inset-0 transition-opacity duration-[1200ms] ease-in-out"
              style={{ opacity: i === activeIndex ? 1 : 0 }}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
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
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 pb-[10rem] md:pb-36">
        {/* Slide text — grows upward; CTA stays fixed below */}
        <AnimateIn variant="blurUp" delay={0.3}>
          <div
            className="min-h-[140px] sm:min-h-[160px] md:min-h-[200px] lg:min-h-[230px] flex flex-col justify-end"
          >
            <div
              className="transition-all duration-[400ms] ease-out"
              style={{
                opacity: textVisible ? 1 : 0,
                transform: textVisible ? "none" : "translateY(10px)",
              }}
            >
              <h1
                className="text-[34px] sm:text-[34px] md:text-[44px] lg:text-[56px] xl:text-[64px] font-extrabold text-white leading-[1.08] tracking-[-0.03em] max-w-[800px] mb-4 md:mb-6"
                style={{ textShadow: "0 2px 16px rgba(0,0,0,0.45), 0 1px 3px rgba(0,0,0,0.3)" }}
              >
                {HERO_SLIDES[displayedSlide].title}{" "}
                <span className="gradient-text-primary relative" style={{ textShadow: "none" }}>
                  {HERO_SLIDES[displayedSlide].accent}
                  <span
                    className="absolute -bottom-1 left-0 w-full h-[3px] rounded-full opacity-60"
                    style={{
                      background: "linear-gradient(90deg, #C52725, #CC4918)",
                    }}
                  />
                </span>
              </h1>
              <p
                className="text-[15px] sm:text-sm md:text-base lg:text-lg text-[rgba(255,255,255,0.7)] max-w-[500px] leading-[1.7]"
                style={{ textShadow: "0 1px 10px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.25)" }}
              >
                {HERO_SLIDES[displayedSlide].description}
              </p>
            </div>
          </div>
        </AnimateIn>

        {/* CTA Buttons — fixed position, unaffected by text height changes */}
        <AnimateIn variant="fadeUp" delay={0.7}>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-8 md:mt-12">
            <GlassButton
              variant="primary"
              size="lg"
              href="/products"
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
              className="w-full sm:w-auto justify-center"
            >
              Explore Products
            </GlassButton>
            <GlassButton
              variant="glass"
              size="lg"
              href={COMPANY.catalogueUrl}
              icon={<Download className="w-4 h-4" />}
              className="w-full sm:w-auto justify-center"
            >
              Download Catalogue
            </GlassButton>
          </div>
        </AnimateIn>

      </div>

      {/* Slide indicators */}
      <AnimateIn
        variant="fadeUp"
        delay={1.1}
        triggerStart="top 110%"
        className="absolute bottom-10 md:bottom-32 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-auto right-auto md:right-12 lg:right-20 z-10"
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
            {HERO_SLIDES.map((_, i) => {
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
    </section>
  );
}
