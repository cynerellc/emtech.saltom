"use client";

import { MapPin, ExternalLink } from "lucide-react";
import { GlassButton } from "@/components/ui/GlassButton";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { COMPANY } from "@/lib/constants";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Al+Jurf+1+Industrial+Area+Ajman+UAE";

export function MapSection() {
  return (
    <div className="h-full">
      <AnimateIn variant="fadeUp">
        <h2 className="text-[22px] sm:text-[28px] font-bold text-text-primary mb-4">
          Our{" "}
          <span className="gradient-text-primary">Location</span>
        </h2>
      </AnimateIn>

      <AnimateIn variant="fadeRight" delay={0.1}>
        <div className="glass-panel rounded-3xl overflow-hidden min-h-[320px] md:min-h-[480px]">
          <div className="relative h-full flex flex-col min-h-[320px] md:min-h-[480px]">
            <div
              className="flex-1 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, #eef0f5 0%, #dde1eb 30%, #d4d9e5 60%, #c8cdd8 100%)",
              }}
              aria-label={`Map showing ${COMPANY.name} location at ${COMPANY.address}`}
            >
              <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(0,0,0,0.25) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(0,0,0,0.25) 1px, transparent 1px)
                  `,
                  backgroundSize: "48px 48px",
                }}
              />

              <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                  backgroundImage: `
                    linear-gradient(45deg, transparent 30%, rgba(0,0,0,0.2) 30%, rgba(0,0,0,0.2) 31%, transparent 31%),
                    linear-gradient(-30deg, transparent 40%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.15) 41%, transparent 41%)
                  `,
                  backgroundSize: "200px 200px",
                }}
              />

              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full pointer-events-none"
                style={{
                  background: "radial-gradient(circle, rgba(197,39,37,0.08) 0%, transparent 70%)",
                }}
              />

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="relative mb-4">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className="absolute w-14 h-14 rounded-full border-2 border-primary/40"
                      style={{ animation: "mapPulse 2s ease-out infinite" }}
                    />
                    <span
                      className="absolute w-14 h-14 rounded-full border-2 border-primary/20"
                      style={{ animation: "mapPulse 2s ease-out 0.6s infinite" }}
                    />
                  </div>
                  <div className="relative w-14 h-14 rounded-full gradient-primary flex items-center justify-center shadow-[0_4px_20px_rgba(197,39,37,0.4)] z-10">
                    <MapPin size={28} className="text-white" />
                  </div>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-2 bg-black/10 rounded-full blur-sm" />
                </div>

                <div className="bg-white/90 backdrop-blur-sm rounded-xl px-5 py-3 shadow-lg text-center max-w-[260px] border border-white/50">
                  <p className="text-sm font-semibold text-text-primary mb-0.5">
                    {COMPANY.shortName}
                  </p>
                  <p className="text-xs text-text-muted">{COMPANY.address}</p>
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-[rgba(0,0,0,0.06)]">
              <p className="text-sm text-text-secondary mb-3">
                {COMPANY.address}
                <br />
                <span className="text-text-muted">{COMPANY.poBox}</span>
              </p>
              <GlassButton
                variant="secondary"
                size="sm"
                href={GOOGLE_MAPS_URL}
                icon={<ExternalLink size={14} />}
                iconPosition="right"
                className="w-full justify-center"
              >
                Get Directions
              </GlassButton>
            </div>
          </div>
        </div>
      </AnimateIn>
    </div>
  );
}
