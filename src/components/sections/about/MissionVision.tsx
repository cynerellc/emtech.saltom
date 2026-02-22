"use client";

import { Target, Eye, ShieldCheck, Zap, HeartHandshake, Award } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimateIn } from "@/components/ui/AnimateIn";

const CORE_VALUES = [
  { icon: ShieldCheck, label: "Quality First", description: "Every product meets international standards" },
  { icon: Zap, label: "Swift Delivery", description: "24-hour order fulfillment policy" },
  { icon: HeartHandshake, label: "Client Trust", description: "Built on transparency and reliability" },
  { icon: Award, label: "Excellence", description: "Continuous improvement in everything we do" },
];

export function MissionVision() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden section-mesh-light">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(197,39,37,0.03) 0%, transparent 60%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimateIn>
          <SectionLabel className="justify-center">
            WHAT DRIVES US
          </SectionLabel>
        </AnimateIn>
        <AnimateIn delay={0.1}>
          <h2 className="text-3xl sm:text-[40px] font-bold text-text-primary leading-tight mb-4 text-center">
            Our Mission &amp; <span className="gradient-text-primary">Vision</span>
          </h2>
        </AnimateIn>
        <AnimateIn delay={0.15}>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto text-center mb-14">
            Guided by purpose, driven by commitment to healthcare excellence
          </p>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <AnimateIn delay={0.2}>
            <div className="glass-panel glass-shine rounded-3xl overflow-hidden h-full">
              <div className="h-1 gradient-primary" />
              <div className="p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col h-full">
                <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-6">
                  <Target size={28} className="text-white" />
                </div>
                <span className="text-[13px] font-semibold uppercase tracking-[0.15em] text-primary mb-3 block">
                  OUR MISSION
                </span>
                <h3 className="text-xl font-bold text-text-primary mb-3">
                  Serving Healthcare Communities
                </h3>
                <p className="text-base text-text-secondary leading-[1.75] flex-1">
                  To serve the healthcare community with high-quality, affordable
                  medical products backed by world-class supply chain
                  infrastructure and unwavering customer commitment.
                </p>
                <div className="mt-8">
                  <div className="w-16 h-[3px] rounded-full gradient-primary" />
                </div>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.28}>
            <div className="glass-panel glass-shine rounded-3xl overflow-hidden h-full">
              <div className="h-1 gradient-primary" />
              <div className="p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col h-full">
                <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-6">
                  <Eye size={28} className="text-white" />
                </div>
                <span className="text-[13px] font-semibold uppercase tracking-[0.15em] text-primary mb-3 block">
                  OUR VISION
                </span>
                <h3 className="text-xl font-bold text-text-primary mb-3">
                  Leading Medical Distribution
                </h3>
                <p className="text-base text-text-secondary leading-[1.75] flex-1">
                  To be the most trusted and dynamic medical equipment
                  distributor in the Middle East, partnering with global
                  manufacturers to deliver accessible healthcare solutions that
                  improve lives.
                </p>
                <div className="mt-8">
                  <div className="w-16 h-[3px] rounded-full gradient-primary" />
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {CORE_VALUES.map((value, i) => {
            const Icon = value.icon;
            return (
              <AnimateIn key={value.label} delay={0.2 + i * 0.08}>
                <div className="glass-panel glass-shine rounded-2xl group flex flex-col items-center text-center p-4 sm:p-5 md:p-6 transition-all duration-300 hover:-translate-y-0.5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: "rgba(197, 39, 37, 0.08)" }}
                  >
                    <Icon size={22} className="text-primary" />
                  </div>
                  <h4 className="text-sm font-bold text-text-primary mb-1">
                    {value.label}
                  </h4>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
