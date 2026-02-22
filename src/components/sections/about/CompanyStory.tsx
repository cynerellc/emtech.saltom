"use client";

import Image from "next/image";
import { TrendingUp, Users, Handshake, Clock } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { AnimateIn } from "@/components/ui/AnimateIn";

const STORY_STATS = [
  { icon: Clock, value: 25, suffix: "+", label: "Years in Business" },
  { icon: Users, value: 500, suffix: "+", label: "Active Clients" },
  { icon: Handshake, value: 8, suffix: "", label: "Global Partners" },
];

export function CompanyStory() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden section-mesh-light">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[10%] right-[20%] w-[350px] h-[350px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(197,39,37,0.03) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <AnimateIn variant="fadeLeft">
            <div>
              <SectionLabel>OUR STORY</SectionLabel>
              <h2 className="text-3xl sm:text-[40px] font-bold text-text-primary leading-tight mb-8">
                A Legacy of{" "}
                <span className="gradient-text-primary">Quality</span> Healthcare
                Distribution
              </h2>
              <div className="space-y-5 max-w-[540px]">
                <p className="text-base text-text-secondary leading-[1.75]">
                  Founded in 1998, Saltom Medical Equipment Trading LLC was
                  established with a clear objective: to serve society by providing
                  high-quality medical products at economic prices. From its very
                  inception, the company set out to bridge the gap between
                  world-class medical manufacturers and healthcare institutions
                  across the region.
                </p>

                <blockquote className="border-l-[3px] border-primary pl-5 py-1">
                  <p className="text-[15px] text-text-primary font-medium leading-[1.7] italic">
                    &ldquo;A dynamic, multi-faceted medical distributor and the sole
                    distributor for BROMED and MEDISOFT products in the region.&rdquo;
                  </p>
                </blockquote>

                <p className="text-base text-text-secondary leading-[1.75]">
                  Over the years, Saltom Medical has grown rapidly, becoming
                  well-known in the UAE and across the Middle East as a major
                  importer, stockist, and exporter of medical equipment. In 2018,
                  the company inaugurated its state-of-the-art corporate office and
                  MOH-registered warehouse in Al Jurf 1, Ajman.
                </p>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn variant="fadeRight" delay={0.15}>
            <div className="relative">
              <div className="glass-panel rounded-3xl overflow-hidden">
                <div className="relative aspect-[4/3] bg-gradient-to-br from-[#F0F0F6] to-[#E8E8F0]">
                  <Image
                    src="/images/about/warehouse.jpg"
                    alt="Saltom Medical warehouse facility in Al Jurf 1, Ajman"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </div>
              </div>

              <div
                className="absolute -bottom-6 -left-2 sm:-bottom-8 sm:-left-8 w-[42%] rounded-2xl overflow-hidden z-10"
                style={{
                  border: "3px solid rgba(255, 255, 255, 0.8)",
                  boxShadow: "0 12px 40px rgba(0, 0, 0, 0.15)",
                }}
              >
                <div className="relative aspect-[4/3] bg-gradient-to-br from-[#E8E8F0] to-[#D8D8E4]">
                  <Image
                    src="/images/about/office.jpg"
                    alt="Saltom Medical office and team"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 40vw, 25vw"
                  />
                </div>
              </div>

              <AnimateIn variant="scaleUp" delay={0.3}>
                <div className="absolute -top-4 -right-2 sm:top-4 sm:right-4 z-10">
                  <div className="glass-elevated rounded-2xl flex items-center gap-2.5 px-5 py-3">
                    <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0">
                      <TrendingUp size={20} className="text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-extrabold text-text-primary leading-none">
                        25+
                      </div>
                      <div className="text-xs text-text-muted font-medium">
                        Years of Trust
                      </div>
                    </div>
                  </div>
                </div>
              </AnimateIn>
            </div>
          </AnimateIn>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-16 pt-12 border-t border-black/[0.06]">
          {STORY_STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <AnimateIn key={stat.label} delay={0.2 + i * 0.08}>
                <div className="glass-panel glass-shine rounded-2xl flex items-center gap-4 p-5 transition-all duration-300 hover:-translate-y-0.5">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(197, 39, 37, 0.08)" }}
                  >
                    <Icon size={22} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold text-text-primary leading-none mb-1">
                      <AnimatedCounter
                        end={stat.value}
                        suffix={stat.suffix}
                        duration={2}
                      />
                    </div>
                    <div className="text-sm text-text-muted">{stat.label}</div>
                  </div>
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
