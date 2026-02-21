"use client";

import { ParallaxBackground } from "@/components/ui/ParallaxBackground";
import { GlassButton } from "@/components/ui/GlassButton";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { FileDown } from "lucide-react";
import { COMPANY } from "@/lib/constants";

export function CtaBanner() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <ParallaxBackground
        src="/images/hero/cta-banner.jpg"
        alt="Medical equipment warehouse"
        speed={0.4}
        overlay="rgba(15,15,26,0.8)"
      />

      <div
        className="absolute -top-20 -left-32 w-[400px] h-[400px] rounded-full opacity-20 blur-[100px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #C52725 0%, transparent 70%)" }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-20 -right-32 w-[350px] h-[350px] rounded-full opacity-15 blur-[100px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #CC4918 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateIn variant="scaleUp">
          <div className="text-center max-w-[720px] mx-auto">
            <div className="glass-elevated-dark rounded-3xl px-8 py-12 md:px-14 md:py-16">
              <AnimateIn delay={0.1}>
                <h2 className="text-[32px] md:text-[48px] font-bold text-white leading-[1.15] tracking-[-0.02em] mb-5">
                  Ready to Equip Your{" "}
                  <span className="gradient-text-primary">Facility</span>?
                </h2>
              </AnimateIn>
              <AnimateIn delay={0.2}>
                <p className="text-base md:text-lg text-[rgba(255,255,255,0.6)] leading-[1.6] mb-10">
                  Download our complete product catalogue or get in touch with our
                  team for a custom quote.
                </p>
              </AnimateIn>

              <AnimateIn delay={0.3}>
                <div className="flex flex-wrap justify-center gap-4">
                  <GlassButton
                    variant="primary"
                    size="lg"
                    href={COMPANY.catalogueUrl}
                    icon={<FileDown className="w-5 h-5" />}
                    className="shadow-[0_4px_24px_rgba(197,39,37,0.4),0_0_60px_rgba(197,39,37,0.15)]"
                  >
                    Download Full Catalogue
                  </GlassButton>
                  <GlassButton
                    variant="glass"
                    size="lg"
                    href="/contact"
                  >
                    Contact Our Team
                  </GlassButton>
                </div>
              </AnimateIn>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
