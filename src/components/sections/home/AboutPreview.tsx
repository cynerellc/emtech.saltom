"use client";

import { useState, useCallback } from "react";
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

  const handleImageError = useCallback(() => {
    setImageError(true);
  }, []);

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden section-mesh-light">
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
            <div className="group relative rounded-3xl overflow-hidden glass-panel p-2 transition-all duration-500 hover:shadow-[0_0_30px_rgba(197,39,37,0.1)]">
              <div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10"
                style={{
                  background: "linear-gradient(135deg, rgba(197,39,37,0.3), rgba(204,73,24,0.3))",
                  mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  maskComposite: "exclude",
                  WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  padding: "2px",
                  borderRadius: "24px",
                }}
              />

              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                {imageError ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 gradient-primary">
                    <ImageOff className="w-12 h-12 text-white/60" />
                    <span className="text-sm text-white/60 font-medium">
                      Image unavailable
                    </span>
                  </div>
                ) : (
                  <Image
                    src="/images/about/about-preview.jpg"
                    alt="Saltom Medical warehouse and corporate office in Ajman, UAE"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    onError={handleImageError}
                  />
                )}
              </div>
            </div>

            <div className="absolute -bottom-4 -right-2 md:bottom-4 md:right-4 z-10">
              <div className="glass-elevated rounded-2xl px-5 py-3 flex items-center gap-2.5">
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
          </AnimateIn>

          <div className="lg:col-span-5">
            <AnimateIn>
              <SectionLabel>About Saltom</SectionLabel>
            </AnimateIn>

            <AnimateIn delay={0.1}>
              <h2 className="text-[32px] md:text-[48px] font-bold text-text-primary leading-[1.15] tracking-[-0.02em] mb-6">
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

            <div className="space-y-4 mb-8">
              {KEY_POINTS.map((point, index) => {
                const Icon = point.icon;
                return (
                  <AnimateIn key={index} variant="fadeRight" delay={0.2 + index * 0.08}>
                    <div className="flex items-start gap-4 glass-panel rounded-2xl px-4 py-3 border-l-2 border-primary">
                      <div className="w-9 h-9 rounded-full bg-[rgba(197,39,37,0.08)] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-[15px] font-semibold text-text-primary mb-0.5">
                          {point.title}
                        </h3>
                        <p className="text-[14px] text-text-muted leading-[1.5]">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  </AnimateIn>
                );
              })}
            </div>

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
