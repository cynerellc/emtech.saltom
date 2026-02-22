"use client";

import Image from "next/image";
import { useState } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimateIn } from "@/components/ui/AnimateIn";

const CERTIFICATIONS = [
  {
    image: "/images/about/certifications/iso-9001.png",
    name: "ISO 9001:2008",
    shortName: "ISO 9001",
    description:
      "Quality Management System certification ensuring consistent quality across all operations.",
  },
  {
    image: "/images/about/certifications/iso-13485.png",
    name: "ISO 13485:2003",
    shortName: "ISO 13485",
    description:
      "Medical Device Quality Management System for safe, effective medical products.",
  },
  {
    image: "/images/about/certifications/fda-registered.png",
    name: "FDA Registered",
    shortName: "FDA",
    description:
      "US Food and Drug Administration registered products meeting rigorous safety standards.",
  },
  {
    image: "/images/about/certifications/eu-compliant.png",
    name: "EU Compliant",
    shortName: "EU/CE",
    description:
      "Full compliance with European Union Medical Device Directive requirements.",
  },
  {
    image: "/images/about/certifications/moh-uae.png",
    name: "MOH UAE",
    shortName: "MOH",
    description:
      "Ministry of Health UAE approved facility and products for national distribution.",
  },
];

function CertImage({ src, alt }: { src: string; alt: string }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center text-white font-bold text-lg">
        {alt.charAt(0)}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={80}
      height={80}
      className="object-contain drop-shadow-lg transition-transform duration-300 group-hover:scale-110"
      onError={() => setError(true)}
    />
  );
}

export function Certifications() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden section-mesh-dark">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(197,39,37,0.04) 0%, transparent 60%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimateIn>
          <SectionLabel className="justify-center" light>
            QUALITY ASSURANCE
          </SectionLabel>
        </AnimateIn>
        <AnimateIn delay={0.1}>
          <h2 className="text-3xl sm:text-[40px] font-bold text-white leading-tight mb-4 text-center">
            Uncompromising Quality <span className="gradient-text-primary">Standards</span>
          </h2>
        </AnimateIn>
        <AnimateIn delay={0.15}>
          <p className="text-lg text-white/50 max-w-2xl mx-auto text-center mb-14">
            Every product meets international compliance standards
          </p>
        </AnimateIn>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CERTIFICATIONS.map((cert, i) => (
            <AnimateIn key={cert.name} delay={0.2 + i * 0.08}>
              <div className="glass-panel-dark glass-shine rounded-3xl p-4 sm:p-5 lg:p-6 text-center transition-all duration-300 hover:-translate-y-1 h-full group relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: "radial-gradient(circle at center, rgba(197,39,37,0.08) 0%, transparent 70%)",
                  }}
                />

                <div className="relative z-10 flex flex-col items-center h-full">
                  <div className="relative mb-5 w-20 h-20 flex items-center justify-center">
                    <div
                      className="absolute inset-0 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-300"
                      style={{
                        background: "radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)",
                      }}
                    />
                    <CertImage src={cert.image} alt={cert.shortName} />
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 leading-tight">
                    {cert.name}
                  </h3>

                  <p className="text-xs text-white/40 leading-relaxed line-clamp-3">
                    {cert.description}
                  </p>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
