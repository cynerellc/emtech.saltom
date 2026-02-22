"use client";

import { Calendar, Package, Globe, Building2 } from "lucide-react";
import { ParallaxBackground } from "@/components/ui/ParallaxBackground";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { AnimateIn } from "@/components/ui/AnimateIn";

const BREADCRUMB_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About" },
];

const HERO_STATS = [
  { icon: Calendar, value: "25+", label: "Years" },
  { icon: Package, value: "2,500+", label: "Products" },
  { icon: Globe, value: "70+", label: "Countries" },
  { icon: Building2, value: "500+", label: "Partners" },
];

export function AboutHero() {
  const headlineWords = ["Building", "Healthcare", "Excellence"];
  const accentWords = ["Since", "1998"];

  return (
    <section className="relative h-[70vh] min-h-[520px] flex items-end overflow-hidden">
      <ParallaxBackground
        src="/images/hero/about-hero.jpg"
        alt="Saltom Medical corporate headquarters"
        speed={0.3}
        overlay="linear-gradient(to top, rgba(15,15,26,0.95) 0%, rgba(15,15,26,0.6) 40%, rgba(15,15,26,0.3) 70%, rgba(15,15,26,0.4) 100%)"
        priority
      />

      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[20%] right-[10%] w-[400px] h-[400px] rounded-full opacity-[0.15]"
          style={{
            background: "radial-gradient(circle, #C52725 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute bottom-[30%] left-[5%] w-[300px] h-[300px] rounded-full opacity-[0.08]"
          style={{
            background: "radial-gradient(circle, #CC4918 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 lg:pb-20 w-full">
        <AnimateIn variant="fadeUp" delay={0}>
          <div className="mb-6">
            <Breadcrumb items={BREADCRUMB_ITEMS} light />
          </div>
        </AnimateIn>

        <AnimateIn variant="fadeUp" delay={0.1}>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-extrabold leading-[1.1] mb-3">
            {headlineWords.map((word, i) => (
              <span key={i} className="inline-block mr-[0.25em] text-white">
                {word}
              </span>
            ))}
            <br className="hidden sm:block" />
            {accentWords.map((word, i) => (
              <span key={`accent-${i}`} className="inline-block mr-[0.25em] gradient-text-primary">
                {word}
              </span>
            ))}
          </h1>
        </AnimateIn>

        <AnimateIn variant="fadeUp" delay={0.2}>
          <p className="text-base sm:text-lg lg:text-xl text-white/60 max-w-[640px] mb-10 leading-relaxed">
            From a vision to serve society with quality medical products to
            becoming a trusted partner for hundreds of healthcare institutions
            across the Middle East.
          </p>
        </AnimateIn>

        <div className="flex flex-wrap gap-3 sm:gap-4">
          {HERO_STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <AnimateIn key={stat.label} variant="scaleUp" delay={0.3 + i * 0.08}>
                <div className="glass-elevated-dark flex items-center gap-2 sm:gap-3 px-3 py-2 sm:px-5 sm:py-3 rounded-2xl">
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0">
                    <Icon className="text-white size-4 sm:size-[18px]" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white leading-none">
                      {stat.value}
                    </div>
                    <div className="text-xs text-white/50 font-medium">
                      {stat.label}
                    </div>
                  </div>
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
