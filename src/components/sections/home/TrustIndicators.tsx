"use client";

import { useEffect, useState } from "react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { TRUST_STATS } from "@/lib/constants";

/* ── Custom SVG icons — native 72×72, white-themed for red glass bg ── */

function YearsIcon() {
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
      <path
        d="M36 6L10 17v17c0 16.8 10.8 32.5 26 36 15.2-3.5 26-19.2 26-36V17L36 6z"
        fill="rgba(255,255,255,0.12)"
        stroke="rgba(255,255,255,0.6)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M25 37l8 8 15-17"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="52" cy="20" r="2.5" fill="rgba(255,255,255,0.45)" />
    </svg>
  );
}

function ProductsIcon() {
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
      <rect x="27" y="10" width="18" height="52" rx="4" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
      <rect x="10" y="27" width="52" height="18" rx="4" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
      <path
        d="M14 36h12l4-8 5.5 16 5-12 4 4H58"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CountriesIcon() {
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
      <circle cx="36" cy="36" r="27" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />
      <ellipse cx="36" cy="36" rx="13" ry="27" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
      <line x1="9" y1="36" x2="63" y2="36" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
      <ellipse cx="36" cy="23" rx="23" ry="4.5" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
      <ellipse cx="36" cy="49" rx="23" ry="4.5" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
      <circle cx="23" cy="27" r="3.5" fill="white" fillOpacity="0.8" />
      <circle cx="48" cy="42" r="3.5" fill="white" fillOpacity="0.8" />
      <circle cx="36" cy="16" r="2.5" fill="white" fillOpacity="0.55" />
      <circle cx="52" cy="28" r="2.5" fill="white" fillOpacity="0.55" />
      <path d="M23 27q9-11 25 1" stroke="white" strokeWidth="0.8" strokeOpacity="0.4" strokeDasharray="3 3" />
      <path d="M36 16q6 10 12 26" stroke="white" strokeWidth="0.8" strokeOpacity="0.3" strokeDasharray="3 3" />
    </svg>
  );
}

function PartnersIcon() {
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
      {/* Main building */}
      <rect x="18" y="28" width="36" height="36" rx="2.5" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />
      {/* Roof pediment */}
      <path d="M13 29L36 10l23 19" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Medical cross on facade */}
      <rect x="32" y="33" width="8" height="19" rx="1.5" fill="white" fillOpacity="0.8" />
      <rect x="28" y="39" width="16" height="7" rx="1.5" fill="white" fillOpacity="0.8" />
      {/* Door */}
      <rect x="30" y="54" width="12" height="10" rx="2" fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
      {/* Partner connection nodes */}
      <circle cx="8" cy="42" r="3" fill="white" fillOpacity="0.45" />
      <circle cx="64" cy="42" r="3" fill="white" fillOpacity="0.45" />
      <path d="M11 42h7" stroke="white" strokeWidth="0.8" strokeOpacity="0.35" strokeDasharray="2.5 2.5" />
      <path d="M54 42h7" stroke="white" strokeWidth="0.8" strokeOpacity="0.35" strokeDasharray="2.5 2.5" />
    </svg>
  );
}

const iconMap: Record<string, () => React.JSX.Element> = {
  Calendar: YearsIcon,
  Package: ProductsIcon,
  Globe: CountriesIcon,
  Building2: PartnersIcon,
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="relative z-10 w-full">
      <div
        className="relative max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 trust-indicators-offset"
      >
        <div
          className="relative rounded-2xl overflow-hidden mb-[68px]"
          style={{
            background: "linear-gradient(135deg, rgba(160,25,22,0.75) 0%, rgba(185,40,35,0.65) 40%, rgba(190,55,30,0.6) 70%, rgba(165,30,25,0.75) 100%)",
            border: "1px solid rgba(255,255,255,0.15)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -1px 0 rgba(0,0,0,0.2)",
            backdropFilter: "blur(16px) saturate(1.2)",
            WebkitBackdropFilter: "blur(16px) saturate(1.2)",
          }}
        >
          {/* Top accent line */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)",
            }}
          />

          <div className="relative py-12 md:py-16 px-6 md:px-12 lg:px-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
              {TRUST_STATS.map((stat, index) => {
                const Icon = iconMap[stat.icon];
                const { num, suffix } = parseStatValue(stat.value);

                return (
                  <div key={index} className="group flex flex-col items-center text-center gap-3 relative">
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
                        className="mb-2 group-hover:scale-110 w-12 h-12 sm:w-auto sm:h-auto [&>svg]:w-full [&>svg]:h-full sm:[&>svg]:w-[72px] sm:[&>svg]:h-[72px]"
                        style={{
                          opacity: mounted ? 1 : 0,
                          transform: mounted ? "scale(1) translateY(0)" : "scale(0.5) translateY(10px)",
                          transition: `opacity 0.6s cubic-bezier(0.34,1.56,0.64,1) ${0.3 + index * 0.15}s, transform 0.6s cubic-bezier(0.34,1.56,0.64,1) ${0.3 + index * 0.15}s`,
                        }}
                      >
                        <Icon />
                      </div>
                    )}
                    <AnimateIn variant="scaleUp" delay={0.1 + index * 0.1}>
                      <AnimatedCounter
                        end={num}
                        suffix={suffix}
                        duration={2}
                        className="text-[28px] sm:text-[36px] md:text-[52px] font-extrabold text-white leading-none tracking-[-0.02em]"
                      />
                      <span className="text-[12px] md:text-[13px] text-[rgba(255,255,255,0.55)] uppercase tracking-[0.1em] font-medium">
                        {stat.label}
                      </span>
                    </AnimateIn>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
