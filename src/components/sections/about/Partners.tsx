"use client";

import { useState } from "react";
import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { GlassPill } from "@/components/ui/GlassPill";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { PARTNERS } from "@/lib/constants";

const COUNTRY_FLAGS: Record<string, string> = {
  USA: "\u{1F1FA}\u{1F1F8}",
  "UK / India": "\u{1F1EC}\u{1F1E7}",
  Belgium: "\u{1F1E7}\u{1F1EA}",
  India: "\u{1F1EE}\u{1F1F3}",
  Poland: "\u{1F1F5}\u{1F1F1}",
  Taiwan: "\u{1F1F9}\u{1F1FC}",
  China: "\u{1F1E8}\u{1F1F3}",
  Korea: "\u{1F1F0}\u{1F1F7}",
};

function getInitials(name: string): string {
  return name
    .split(/[\s.]+/)
    .filter((w) => w.length > 0 && w[0] === w[0].toUpperCase())
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

function PartnerLogo({
  partner,
}: {
  partner: (typeof PARTNERS)[number];
}) {
  const [imgError, setImgError] = useState(false);
  const initials = getInitials(partner.name);

  if (imgError) {
    return (
      <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center">
        <span className="text-xl font-bold text-white">{initials}</span>
      </div>
    );
  }

  return (
    <Image
      src={partner.logo}
      alt={`${partner.name} logo`}
      width={120}
      height={48}
      className="object-contain grayscale group-hover:grayscale-0 transition-all duration-300 max-h-12"
      onError={() => setImgError(true)}
    />
  );
}

export function Partners() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden section-mesh-light">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-[20%] left-[10%] w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(197,39,37,0.03) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimateIn>
          <SectionLabel className="justify-center">
            PRINCIPAL MANUFACTURERS
          </SectionLabel>
        </AnimateIn>
        <AnimateIn delay={0.1}>
          <h2 className="text-3xl sm:text-[40px] font-bold text-text-primary leading-tight mb-4 text-center">
            Global Manufacturing <span className="gradient-text-primary">Partners</span>
          </h2>
        </AnimateIn>
        <AnimateIn delay={0.15}>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto text-center mb-14">
            Sole agency partnerships with FDA-registered manufacturers spanning
            6 countries
          </p>
        </AnimateIn>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {PARTNERS.map((partner, i) => (
            <AnimateIn key={partner.name} delay={0.2 + i * 0.08}>
              <div className="glass-panel glass-shine rounded-3xl h-full group transition-all duration-300 hover:-translate-y-1">
                <div className="p-4 sm:p-5 lg:p-6 flex flex-col h-full">
                  <div className="relative h-16 mb-5 flex items-center justify-center">
                    <PartnerLogo partner={partner} />
                  </div>

                  <h3 className="text-base font-bold text-text-primary mb-1.5 leading-tight">
                    {partner.name}
                  </h3>

                  <p className="text-sm text-text-muted mb-3 flex items-center gap-1.5">
                    <span className="text-base">{COUNTRY_FLAGS[partner.country] || ""}</span>
                    {partner.country}
                  </p>

                  <p className="text-sm text-text-secondary leading-relaxed line-clamp-2 mb-4 flex-1">
                    {partner.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-black/[0.04]">
                    {partner.certifications.map((cert) => (
                      <GlassPill key={cert} variant="default" size="sm">
                        {cert}
                      </GlassPill>
                    ))}
                  </div>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
