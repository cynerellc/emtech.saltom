"use client";

import { AnimateIn } from "@/components/ui/AnimateIn";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import Image from "next/image";

const FEATURES = [
  {
    image: "/images/why-choose-us/quality-assured.png",
    alt: "Quality control inspector examining medical instruments",
    title: "Quality Assured",
    description:
      "Every product meets international standards including ISO 9001:2008 and ISO 13485:2003 certifications.",
  },
  {
    image: "/images/why-choose-us/rapid-delivery.png",
    alt: "Medical supply delivery van with packages at warehouse",
    title: "Rapid Delivery",
    description:
      "Our Ajman warehouse ensures 24-hour order fulfillment across the UAE and GCC region.",
  },
  {
    image: "/images/why-choose-us/expert-support.png",
    alt: "Biomedical engineer providing expert customer support",
    title: "Expert Support",
    description:
      "Dedicated sales and biomedical engineering team providing end-to-end customer support.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden section-mesh-light">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[25%] left-[20%] w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(197,39,37,0.03) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-[15%] right-[15%] w-[300px] h-[300px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(204,73,24,0.02) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <AnimateIn className="flex justify-center">
            <SectionLabel>WHY SALTOM</SectionLabel>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <h2 className="text-[32px] md:text-[48px] font-bold text-text-primary leading-[1.15] tracking-[-0.02em] mb-4">
              Why Healthcare Professionals{" "}
              <span className="gradient-text-primary">Choose Us</span>
            </h2>
          </AnimateIn>
          <AnimateIn delay={0.15}>
            <p className="text-base md:text-lg text-text-secondary max-w-[640px] mx-auto leading-[1.6] mb-2">
              Decades of expertise, unmatched product range, and unwavering
              commitment to quality
            </p>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <p className="text-sm md:text-base text-text-muted max-w-[640px] mx-auto leading-[1.6]">
              Trusted by 500+ healthcare institutions across the Middle East
            </p>
          </AnimateIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {FEATURES.map((feature, index) => (
            <AnimateIn key={index} delay={0.2 + index * 0.08}>
              <GlassCard
                variant="light"
                padding="none"
                hover
                className="group/card h-full text-center glass-shine overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
                  style={{
                    background:
                      "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 45%, rgba(255,255,255,0.25) 50%, rgba(255,255,255,0.15) 55%, transparent 60%)",
                    backgroundSize: "200% 100%",
                    animation: "shimmer 1.5s ease-in-out infinite",
                  }}
                />

                <div className="relative z-[1] h-[200px] lg:h-[240px] flex items-end justify-center overflow-hidden">
                  <div
                    className="absolute inset-0 rounded-t-3xl"
                    style={{
                      background:
                        "radial-gradient(ellipse at 50% 100%, rgba(197,39,37,0.06) 0%, rgba(204,73,24,0.03) 40%, transparent 70%)",
                    }}
                  />
                  <Image
                    src={feature.image}
                    alt={feature.alt}
                    width={400}
                    height={400}
                    className="relative h-[85%] w-auto object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-transform duration-500 group-hover/card:scale-105"
                  />
                </div>

                <div className="relative z-[1] px-5 pt-5 pb-8 md:px-8 md:pt-6 md:pb-10 lg:px-10 lg:pb-12">
                  <h3 className="text-[22px] font-semibold text-text-primary mb-3 leading-[1.3] tracking-[-0.01em]">
                    {feature.title}
                  </h3>
                  <p className="text-[15px] text-text-muted leading-[1.6]">
                    {feature.description}
                  </p>
                </div>
              </GlassCard>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
