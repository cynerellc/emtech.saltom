"use client";

import { Thermometer, ShieldCheck, Truck, Warehouse, MapPin, Clock } from "lucide-react";
import { ParallaxBackground } from "@/components/ui/ParallaxBackground";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimateIn } from "@/components/ui/AnimateIn";

const FEATURES = [
  {
    icon: Thermometer,
    label: "Temperature Controlled Storage",
    description:
      "Climate-regulated warehouse maintaining optimal conditions for sensitive medical products.",
  },
  {
    icon: ShieldCheck,
    label: "MOH Registered Facility",
    description:
      "Fully compliant with UAE Ministry of Health regulations and inspection standards.",
  },
  {
    icon: Truck,
    label: "24-Hour Order Fulfillment",
    description:
      "Rapid dispatch policy ensuring timely delivery across all Emirates.",
  },
];

const FACILITY_STATS = [
  { icon: Warehouse, value: "15,000+", unit: "sq ft", label: "Warehouse Space" },
  { icon: MapPin, value: "Al Jurf 1", unit: "", label: "Ajman, UAE" },
  { icon: Clock, value: "24h", unit: "", label: "Fulfillment" },
];

export function Infrastructure() {
  return (
    <section className="relative min-h-[640px] lg:min-h-[720px] flex items-center overflow-hidden">
      <ParallaxBackground
        src="/images/about/warehouse.jpg"
        alt="Saltom Medical warehouse interior in Al Jurf 1, Ajman"
        speed={0.3}
        overlay="linear-gradient(to right, rgba(15,15,26,0.95) 0%, rgba(15,15,26,0.8) 45%, rgba(15,15,26,0.4) 100%)"
      />

      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <AnimateIn variant="fadeLeft">
          <div className="w-full lg:w-[48%] glass-elevated-dark rounded-3xl overflow-hidden">
            <div className="h-[2px] gradient-primary" />

            <div className="p-6 sm:p-8 md:p-10 lg:p-12">
              <AnimateIn variant="fadeUp" delay={0.1}>
                <SectionLabel light>OUR FACILITY</SectionLabel>
              </AnimateIn>
              <AnimateIn variant="fadeUp" delay={0.15}>
                <h2 className="text-3xl sm:text-[36px] font-bold text-white leading-tight mb-5">
                  State-of-the-Art{" "}
                  <span className="gradient-text-primary">Infrastructure</span>
                </h2>
              </AnimateIn>
              <AnimateIn variant="fadeUp" delay={0.2}>
                <p className="text-base text-white/60 leading-[1.75] mb-8">
                  Our modern facility in Al Jurf 1, Ajman houses a
                  temperature-controlled, MOH-registered integrated warehouse designed
                  for efficient logistics and rapid order processing.
                </p>
              </AnimateIn>

              <div className="space-y-4 mb-8">
                {FEATURES.map((feature, i) => {
                  const Icon = feature.icon;
                  return (
                    <AnimateIn key={feature.label} variant="fadeLeft" delay={0.25 + i * 0.08}>
                      <div className="flex items-start gap-4">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{
                            background: "rgba(197, 39, 37, 0.15)",
                            border: "1px solid rgba(197, 39, 37, 0.2)",
                          }}
                        >
                          <Icon size={20} className="text-primary-light" />
                        </div>
                        <div>
                          <h3 className="text-[15px] font-semibold text-white mb-0.5">
                            {feature.label}
                          </h3>
                          <p className="text-sm text-white/45 leading-relaxed">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </AnimateIn>
                  );
                })}
              </div>

              <AnimateIn variant="fadeUp" delay={0.5}>
                <div
                  className="grid grid-cols-3 gap-3 pt-6"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
                >
                  {FACILITY_STATS.map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <div key={stat.label} className="text-center">
                        <Icon size={16} className="text-primary mx-auto mb-1.5" />
                        <div className="text-base font-bold text-white leading-none mb-0.5">
                          {stat.value}
                          {stat.unit && (
                            <span className="text-xs text-white/50 font-normal ml-0.5">
                              {stat.unit}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-white/40">{stat.label}</div>
                      </div>
                    );
                  })}
                </div>
              </AnimateIn>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
