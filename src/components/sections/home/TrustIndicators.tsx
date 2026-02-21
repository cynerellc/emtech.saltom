"use client";

import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { TRUST_STATS } from "@/lib/constants";
import { Calendar, Package, Globe, Building2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Calendar,
  Package,
  Globe,
  Building2,
};

function parseStatValue(value: string): { num: number; suffix: string } {
  const match = value.match(/^([\d,]+)(.*)$/);
  if (!match) return { num: 0, suffix: "" };
  return {
    num: parseInt(match[1].replace(/,/g, ""), 10),
    suffix: match[2],
  };
}

export function TrustIndicators() {
  return (
    <section
      className="relative z-10 w-full overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0A0A14 0%, #0F0F1A 100%)",
      }}
    >
      {/* Subtle red ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] opacity-[0.06]"
          style={{
            background:
              "radial-gradient(ellipse at center, #C52725 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(197,39,37,0.4) 50%, transparent 100%)",
        }}
      />

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px]"
        style={{
          background: "linear-gradient(90deg, #C52725, #CC4918)",
        }}
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-12 md:py-16 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
          {TRUST_STATS.map((stat, index) => {
            const Icon = iconMap[stat.icon];
            const { num, suffix } = parseStatValue(stat.value);

            return (
              <AnimateIn key={index} variant="scaleUp" delay={0.1 + index * 0.1}>
                <div className="group flex flex-col items-center text-center gap-3 relative">
                  {/* Vertical divider between items (hidden on first & mobile) */}
                  {index > 0 && (
                    <div
                      className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-16"
                      style={{
                        background:
                          "linear-gradient(180deg, transparent, rgba(255,255,255,0.1), transparent)",
                      }}
                    />
                  )}

                  {Icon && (
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center mb-1 transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(197,39,37,0.2), rgba(204,73,24,0.12))",
                        border: "1px solid rgba(197,39,37,0.2)",
                        boxShadow: "0 4px 20px rgba(197,39,37,0.1)",
                      }}
                    >
                      <Icon className="w-5 h-5 text-[#e8605e]" />
                    </div>
                  )}
                  <AnimatedCounter
                    end={num}
                    suffix={suffix}
                    duration={2}
                    className="text-[36px] md:text-[52px] font-extrabold text-white leading-none tracking-[-0.02em]"
                  />
                  <span className="text-[12px] md:text-[13px] text-[rgba(255,255,255,0.55)] uppercase tracking-[0.1em] font-medium">
                    {stat.label}
                  </span>
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
