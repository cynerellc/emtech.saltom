"use client";

import Image from "next/image";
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
  { name: "Ajman (HQ)", x: 79, y: 46, isHQ: true },
  { name: "Dubai", x: 77, y: 50 },
  { name: "Abu Dhabi", x: 67, y: 52 },
  { name: "Sharjah", x: 80, y: 43 },
  { name: "Oman", x: 88, y: 58 },
  { name: "Saudi Arabia", x: 35, y: 42 },
  { name: "Kuwait", x: 52, y: 18 },
  { name: "Bahrain", x: 60, y: 28 },
  { name: "Qatar", x: 63, y: 34 },
];

// Network connections from HQ to each city
const MAP_CONNECTIONS = MAP_CITIES.filter((c) => !c.isHQ).map((city) => ({
  from: MAP_CITIES[0], // HQ
  to: city,
}));

function MiddleEastMap() {
  const hq = MAP_CITIES[0];
  return (
    <div className="relative w-full max-w-[600px]">
      <div className="relative glass-elevated-dark rounded-3xl p-5 md:p-8 overflow-hidden">
        {/* Subtle warm glow behind the UAE region */}
        <div
          className="absolute top-[40%] right-[10%] w-[50%] h-[50%] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(197,39,37,0.12) 0%, rgba(204,73,24,0.05) 50%, transparent 75%)",
            filter: "blur(30px)",
          }}
        />

        <svg
          viewBox="0 0 100 75"
          className="relative z-[1] w-full h-auto"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Grid pattern */}
            <pattern id="mapGrid" width="5" height="5" patternUnits="userSpaceOnUse">
              <path
                d="M 5 0 L 0 0 0 5"
                fill="none"
                stroke="rgba(255,255,255,0.03)"
                strokeWidth="0.15"
              />
            </pattern>
            {/* Glow filter for HQ */}
            <filter id="hqGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {/* Gradient for connection lines */}
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(197,39,37,0.5)" />
              <stop offset="100%" stopColor="rgba(197,39,37,0.08)" />
            </linearGradient>
            {/* Radial gradient for the land mass */}
            <radialGradient id="landGrad" cx="75%" cy="50%" r="60%">
              <stop offset="0%" stopColor="rgba(197,39,37,0.06)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
            </radialGradient>
          </defs>

          {/* Background grid */}
          <rect width="100" height="75" fill="url(#mapGrid)" />

          {/* Arabian Peninsula — more geographic shape */}
          <path
            d="M 18 8 L 30 5 Q 42 3, 50 6 L 56 10 Q 58 12, 56 16 L 52 18 L 54 22 Q 56 24, 60 26 L 64 30 Q 66 33, 64 36 L 66 40 Q 68 42, 72 42 L 78 40 Q 82 39, 86 42 L 90 46 Q 93 50, 92 55 L 88 62 Q 84 68, 76 70 L 64 72 Q 52 73, 42 70 L 30 65 Q 22 60, 18 52 L 14 40 Q 12 30, 14 20 Z"
            fill="url(#landGrad)"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="0.3"
          />

          {/* Inner country borders — subtle dashes */}
          {/* Saudi/UAE border */}
          <path
            d="M 66 40 Q 68 46, 72 50 L 78 52"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="0.2"
            strokeDasharray="1 1"
          />
          {/* Saudi/Oman border */}
          <path
            d="M 78 52 Q 82 56, 88 62"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="0.2"
            strokeDasharray="1 1"
          />
          {/* Kuwait border */}
          <path
            d="M 50 16 Q 52 18, 54 22"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="0.2"
            strokeDasharray="1 1"
          />

          {/* UAE highlight region */}
          <ellipse
            cx="78"
            cy="48"
            rx="14"
            ry="9"
            fill="rgba(197,39,37,0.06)"
            stroke="rgba(197,39,37,0.15)"
            strokeWidth="0.3"
            strokeDasharray="1.5 1"
          />

          {/* Persian Gulf water body */}
          <path
            d="M 54 22 Q 58 20, 62 22 L 68 28 Q 72 32, 76 36 L 78 40 Q 74 42, 70 42 L 66 40 Q 64 36, 64 32 L 62 28 Q 58 24, 54 22 Z"
            fill="rgba(255,255,255,0.015)"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="0.2"
          />

          {/* Connection lines from HQ to cities */}
          {MAP_CONNECTIONS.map((conn, i) => (
            <line
              key={`conn-${i}`}
              x1={conn.from.x}
              y1={conn.from.y}
              x2={conn.to.x}
              y2={conn.to.y}
              stroke="url(#lineGrad)"
              strokeWidth="0.25"
              strokeDasharray="1.2 0.8"
              opacity={0.6}
            />
          ))}

          {/* City markers */}
          {MAP_CITIES.map((city, i) =>
            city.isHQ ? (
              /* HQ marker — larger, glowing */
              <g key={i} filter="url(#hqGlow)">
                {/* Outer pulse ring */}
                <circle
                  cx={city.x}
                  cy={city.y}
                  r="4"
                  fill="none"
                  stroke="rgba(197,39,37,0.25)"
                  strokeWidth="0.3"
                  className="animate-pulse-soft"
                />
                {/* Mid glow */}
                <circle
                  cx={city.x}
                  cy={city.y}
                  r="2.5"
                  fill="rgba(197,39,37,0.2)"
                />
                {/* Core dot */}
                <circle cx={city.x} cy={city.y} r="1.3" fill="#C52725" />
                {/* Inner highlight */}
                <circle cx={city.x - 0.3} cy={city.y - 0.3} r="0.5" fill="rgba(255,255,255,0.3)" />
                {/* Label */}
                <text
                  x={city.x}
                  y={city.y - 5.5}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.8)"
                  fontSize="2.6"
                  fontWeight="600"
                  fontFamily="Inter, sans-serif"
                >
                  {city.name}
                </text>
              </g>
            ) : (
              /* Standard city marker */
              <g key={i}>
                <circle
                  cx={city.x}
                  cy={city.y}
                  r="1.8"
                  fill="rgba(197,39,37,0.12)"
                  className="animate-pulse-soft"
                  style={{ animationDelay: `${i * 0.3}s` }}
                />
                <circle
                  cx={city.x}
                  cy={city.y}
                  r="0.9"
                  fill="rgba(197,39,37,0.6)"
                />
                <circle cx={city.x} cy={city.y} r="0.4" fill="rgba(255,255,255,0.25)" />
                <text
                  x={city.x}
                  y={city.y - 3}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.45)"
                  fontSize="2.1"
                  fontFamily="Inter, sans-serif"
                >
                  {city.name}
                </text>
              </g>
            )
          )}
        </svg>
      </div>
    </div>
  );
}

function MedicalPersonCutout() {
  return (
    <div className="relative flex justify-center lg:justify-end h-full">
      {/* Subtle red/orange glow behind the person */}
      <div
        className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-[80%] h-[70%] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(197,39,37,0.15) 0%, rgba(204,73,24,0.08) 40%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <Image
        src="/images/home/medical-person-cutout.png"
        alt="Healthcare professional"
        width={400}
        height={533}
        className="relative z-[1] w-auto h-full object-contain drop-shadow-[0_8px_32px_rgba(197,39,37,0.2)]"
        sizes="(max-width: 1024px) 50vw, 400px"
      />
    </div>
  );
}

export function ClienteleReach() {
  return (
    <section className="relative pt-20 lg:pt-28 pb-0 overflow-hidden section-mesh-dark">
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
                <div className="glass-panel-dark rounded-full px-3 py-2 md:px-5 md:py-2.5 flex items-center gap-2 md:gap-2.5 hover:bg-[rgba(255,255,255,0.12)] hover:border-[rgba(255,255,255,0.15)] hover:shadow-[0_4px_16px_rgba(197,39,37,0.1)] transition-all duration-300 cursor-default">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <AnimateIn variant="scaleUp" delay={0.4} className="lg:col-span-7 pb-20 lg:pb-28">
            <MiddleEastMap />
          </AnimateIn>
          <AnimateIn variant="fadeRight" delay={0.6} className="hidden md:block lg:col-span-5 h-full">
            <MedicalPersonCutout />
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
