"use client";

import { AnimateIn } from "@/components/ui/AnimateIn";
import { CLIENTELE } from "@/lib/constants";
import type { LucideIcon } from "lucide-react";

import {
  Building2,
  Stethoscope,
  FlaskConical,
  PawPrint,
  GraduationCap,
  Pill,
  Home,
  Heart,
  Truck,
  Globe,
  Landmark,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Building2,
  Stethoscope,
  FlaskConical,
  PawPrint,
  GraduationCap,
  Pill,
  Home,
  Heart,
  Truck,
  Globe,
  Landmark,
};

const MAP_CITIES = [
  { name: "Ajman (HQ)", x: 72, y: 48, isHQ: true },
  { name: "Dubai", x: 70, y: 52 },
  { name: "Abu Dhabi", x: 60, y: 54 },
  { name: "Sharjah", x: 73, y: 46 },
  { name: "Oman", x: 80, y: 58 },
  { name: "Saudi Arabia", x: 40, y: 40 },
  { name: "Kuwait", x: 48, y: 22 },
  { name: "Bahrain", x: 55, y: 30 },
  { name: "Qatar", x: 58, y: 35 },
];

function MiddleEastMap() {
  return (
    <div className="relative w-full max-w-[600px] mx-auto">
      <div className="glass-panel-dark rounded-3xl p-6 md:p-10">
        <svg
          viewBox="0 0 100 80"
          className="w-full h-auto"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 15 15 Q 20 10, 30 12 L 45 8 Q 55 6, 60 10 L 65 15 Q 68 18, 70 22 L 72 28 Q 74 32, 72 38 L 75 42 Q 78 44, 80 48 L 82 55 Q 83 60, 80 65 L 75 68 Q 70 72, 60 70 L 50 68 Q 40 66, 30 62 L 22 55 Q 18 50, 15 42 L 12 30 Q 12 20, 15 15 Z"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="0.5"
          />

          <ellipse
            cx="70"
            cy="50"
            rx="12"
            ry="8"
            fill="rgba(197,39,37,0.08)"
            stroke="rgba(197,39,37,0.2)"
            strokeWidth="0.3"
          />

          {MAP_CITIES.map((city, i) => (
            <g key={i}>
              <circle
                cx={city.x}
                cy={city.y}
                r={city.isHQ ? 3 : 1.5}
                fill={city.isHQ ? "rgba(197,39,37,0.3)" : "rgba(197,39,37,0.15)"}
                className="animate-pulse-soft"
                style={{ animationDelay: `${i * 0.3}s` }}
              />
              <circle
                cx={city.x}
                cy={city.y}
                r={city.isHQ ? 1.5 : 0.8}
                fill={city.isHQ ? "#C52725" : "rgba(197,39,37,0.7)"}
              />
              <text
                x={city.x}
                y={city.y - (city.isHQ ? 4 : 2.5)}
                textAnchor="middle"
                fill="rgba(255,255,255,0.5)"
                fontSize={city.isHQ ? "2.8" : "2.2"}
                fontFamily="Inter, sans-serif"
              >
                {city.name}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

export function ClienteleReach() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden section-mesh-dark">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.06] animate-float pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(197,39,37,0.4) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <AnimateIn>
            <h2 className="text-[32px] md:text-[48px] font-bold text-white leading-[1.15] tracking-[-0.02em] mb-4">
              Serving the Entire Healthcare{" "}
              <span className="gradient-text-primary">Ecosystem</span>
            </h2>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <p className="text-base md:text-lg text-[rgba(255,255,255,0.55)] max-w-[560px] mx-auto leading-[1.6]">
              From hospitals and clinics to research labs and pharmacies — our{" "}
              <span className="gradient-text-primary font-semibold">reach</span>{" "}
              spans every corner of the healthcare landscape.
            </p>
          </AnimateIn>
        </div>

        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-16">
          {CLIENTELE.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <AnimateIn key={index} variant="scaleUp" delay={0.2 + index * 0.08}>
                <div className="glass-panel-dark rounded-full px-5 py-2.5 flex items-center gap-2.5 hover:bg-[rgba(255,255,255,0.12)] hover:border-[rgba(255,255,255,0.15)] hover:shadow-[0_4px_16px_rgba(197,39,37,0.1)] transition-all duration-300 cursor-default">
                  {Icon && (
                    <Icon className="w-4 h-4 text-[rgba(197,39,37,0.7)] transition-colors duration-300" />
                  )}
                  <span className="text-sm font-medium text-[rgba(255,255,255,0.85)]">
                    {item.label}
                  </span>
                </div>
              </AnimateIn>
            );
          })}
        </div>

        <AnimateIn variant="scaleUp" delay={0.4}>
          <MiddleEastMap />
        </AnimateIn>
      </div>
    </section>
  );
}
