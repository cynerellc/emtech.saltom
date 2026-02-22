"use client";

import { Phone, Mail, Download, ArrowRight, ShieldCheck, BadgeCheck, Globe } from "lucide-react";
import { ParallaxBackground } from "@/components/ui/ParallaxBackground";
import { GlassButton } from "@/components/ui/GlassButton";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { COMPANY } from "@/lib/constants";

const TRUST_BADGES = [
  { icon: ShieldCheck, label: "FDA Registered" },
  { icon: BadgeCheck, label: "ISO Certified" },
  { icon: Globe, label: "70+ Countries" },
];

export function AboutCTA() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <ParallaxBackground
        src="/images/hero/about-hero.jpg"
        alt="Medical environment background"
        speed={0.3}
        overlay="linear-gradient(to top, rgba(15,15,26,0.95) 0%, rgba(15,15,26,0.85) 50%, rgba(15,15,26,0.75) 100%)"
      />

      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[20%] left-[20%] w-[300px] h-[300px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(197,39,37,0.08) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-[20%] right-[20%] w-[200px] h-[200px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(204,73,24,0.05) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          {TRUST_BADGES.map((badge, i) => {
            const Icon = badge.icon;
            return (
              <AnimateIn key={badge.label} variant="scaleUp" delay={i * 0.08}>
                <div className="glass-elevated-dark flex items-center gap-2 px-4 py-2 rounded-full">
                  <Icon size={14} className="text-primary-light" />
                  <span className="text-white/60 font-medium text-xs">{badge.label}</span>
                </div>
              </AnimateIn>
            );
          })}
        </div>

        <AnimateIn variant="fadeUp" delay={0.15}>
          <h2 className="text-3xl sm:text-[42px] font-bold text-white leading-tight mb-5">
            Partner With Us for Your{" "}
            <span className="gradient-text-primary">Healthcare Needs</span>
          </h2>
        </AnimateIn>

        <AnimateIn variant="fadeUp" delay={0.2}>
          <p className="text-lg text-white/55 max-w-2xl mx-auto mb-10 leading-relaxed">
            Whether you&apos;re a hospital, clinic, or pharmacy &mdash; we have
            the products and expertise to serve you.
          </p>
        </AnimateIn>

        <AnimateIn variant="fadeUp" delay={0.25}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <GlassButton
              variant="primary"
              size="lg"
              href="/contact"
              icon={<ArrowRight size={18} />}
              iconPosition="right"
              className="w-full sm:w-auto justify-center"
            >
              Contact Our Team
            </GlassButton>
            <GlassButton
              variant="glass"
              size="lg"
              href={COMPANY.catalogueUrl}
              icon={<Download size={18} />}
              iconPosition="left"
              className="w-full sm:w-auto justify-center"
            >
              Download Catalogue
            </GlassButton>
          </div>
        </AnimateIn>

        <AnimateIn variant="fadeUp" delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
            <a
              href={`tel:${COMPANY.phone}`}
              className="flex items-center gap-2 text-white/40 hover:text-white/70 transition-colors"
            >
              <Phone size={14} />
              {COMPANY.phone}
            </a>
            <span className="hidden sm:block text-white/20">|</span>
            <a
              href={`mailto:${COMPANY.email}`}
              className="flex items-center gap-2 text-white/40 hover:text-white/70 transition-colors"
            >
              <Mail size={14} />
              {COMPANY.email}
            </a>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
