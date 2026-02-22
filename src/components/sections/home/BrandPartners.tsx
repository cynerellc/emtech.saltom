"use client";

import { useState } from "react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PARTNERS } from "@/lib/constants";
import { ShieldCheck, BadgeCheck, Globe, MapPin } from "lucide-react";

function getInitials(name: string): string {
  return name
    .split(/[\s.]+/)
    .filter((w) => w.length > 0 && w[0] === w[0].toUpperCase())
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

function PartnerCard({
  partner,
  index,
}: {
  partner: (typeof PARTNERS)[number];
  index: number;
}) {
  const [imgError, setImgError] = useState(false);
  const initials = getInitials(partner.name);

  return (
    <AnimateIn variant="scaleUp" delay={0.05 * index}>
      <div
        className="group glass-shine relative rounded-2xl p-4 md:p-6 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1.5"
        style={{
          background: "rgba(255, 255, 255, 0.12)",
          backdropFilter: "blur(24px) saturate(1.4)",
          WebkitBackdropFilter: "blur(24px) saturate(1.4)",
          boxShadow:
            "0 8px 32px rgba(0, 0, 0, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
        }}
      >
        {/* Specular top highlight */}
        <div
          className="absolute inset-x-0 top-0 h-[50%] rounded-t-2xl pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.1) 0%, transparent 100%)",
          }}
        />

        <div className="relative w-full h-16 md:h-20 flex items-center justify-center mb-3 md:mb-4 rounded-xl px-3 md:px-4 bg-white/90">
          {imgError ? (
            <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center">
              <span className="text-lg font-bold text-white">{initials}</span>
            </div>
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={partner.logo}
              alt={`${partner.name} logo`}
              className="max-h-14 max-w-[140px] object-contain transition-transform duration-300 group-hover:scale-105"
              onError={() => setImgError(true)}
            />
          )}
        </div>

        <h3 className="relative text-sm font-semibold text-white leading-tight mb-1.5">
          {partner.name}
        </h3>

        <p className="relative text-xs text-white/60 leading-[1.5] mb-2 line-clamp-2">
          {partner.description}
        </p>

        <div className="relative flex items-center gap-1 text-white/50">
          <MapPin className="w-3 h-3 flex-shrink-0" />
          <span className="text-xs font-medium">{partner.country}</span>
        </div>

        <div className="relative flex flex-wrap justify-center gap-1.5 mt-3 pt-3 w-full" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          {partner.certifications.map((cert) => (
            <span
              key={cert}
              className="text-[10px] font-medium text-white/80 rounded-full px-2 py-0.5"
              style={{ background: "rgba(255, 255, 255, 0.1)" }}
            >
              {cert}
            </span>
          ))}
        </div>
      </div>
    </AnimateIn>
  );
}

const TRUST_BADGES = [
  { icon: ShieldCheck, label: "FDA Registered" },
  { icon: BadgeCheck, label: "ISO 9001:2008 Certified" },
  { icon: Globe, label: "EU Compliant" },
];

export function BrandPartners() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden section-mesh-secondary">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-0 w-full h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.15) 30%, rgba(255,255,255,0.15) 70%, transparent)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-full h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.1) 30%, rgba(255,255,255,0.1) 70%, transparent)",
          }}
        />
        <div
          className="absolute top-[15%] right-[5%] w-[250px] h-[250px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div
          className="absolute bottom-[10%] left-[8%] w-[200px] h-[200px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)",
            filter: "blur(30px)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <AnimateIn className="flex justify-center">
            <SectionLabel className="justify-center" light>
              Our Partners
            </SectionLabel>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <h2 className="text-[32px] md:text-[48px] font-bold text-white leading-[1.15] tracking-[-0.02em] mb-4">
              Partnered with Global Leaders in{" "}
              <span className="text-white/80">Healthcare</span>
            </h2>
          </AnimateIn>
          <AnimateIn delay={0.15}>
            <p className="text-base md:text-lg text-white/70 max-w-[560px] mx-auto leading-[1.6]">
              Sole agency partnerships with FDA-registered manufacturers across 6
              countries
            </p>
          </AnimateIn>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 mb-14">
          {PARTNERS.map((partner, index) => (
            <PartnerCard
              key={partner.name}
              partner={partner}
              index={index}
            />
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {TRUST_BADGES.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <AnimateIn
                key={index}
                variant="scaleUp"
                delay={0.2 + index * 0.08}
              >
                <div
                  className="inline-flex items-center gap-2.5 rounded-full px-5 py-2.5"
                  style={{
                    background: "rgba(255, 255, 255, 0.1)",
                    backdropFilter: "blur(16px) saturate(1.3)",
                    WebkitBackdropFilter: "blur(16px) saturate(1.3)",
                    boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.15)",
                  }}
                >
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(255, 255, 255, 0.15)" }}
                  >
                    <Icon className="w-3.5 h-3.5 text-white" />
                  </span>
                  <span className="text-sm font-medium text-white/90">
                    {badge.label}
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
