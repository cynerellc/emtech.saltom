"use client";

import { useState } from "react";
import Image from "next/image";
import { Linkedin } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimateIn } from "@/components/ui/AnimateIn";

const TEAM_MEMBERS = [
  {
    name: "Ahmad Al Shamsi",
    initials: "AS",
    title: "Managing Director",
    image: "/images/about/team-1.jpg",
    gradient: "linear-gradient(135deg, #C52725, #CC4918)",
  },
  {
    name: "Fatima Hassan",
    initials: "FH",
    title: "Operations Director",
    image: "/images/about/team-2.jpg",
    gradient: "linear-gradient(135deg, #CC4918, #E07830)",
  },
  {
    name: "Rajesh Kumar",
    initials: "RK",
    title: "Sales Manager",
    image: "/images/about/team-3.jpg",
    gradient: "linear-gradient(135deg, #A01F1D, #C52725)",
  },
  {
    name: "Sara Al Marzouqi",
    initials: "SM",
    title: "Logistics Manager",
    image: "/images/about/team-4.jpg",
    gradient: "linear-gradient(135deg, #C52725, #8B1A19)",
  },
];

function TeamAvatar({
  member,
}: {
  member: (typeof TEAM_MEMBERS)[number];
}) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div
        className="w-full h-full rounded-full flex items-center justify-center"
        style={{ background: member.gradient }}
      >
        <span className="text-3xl lg:text-4xl font-bold text-white/90">
          {member.initials}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={member.image}
      alt={`${member.name} - ${member.title}`}
      fill
      className="object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
      sizes="(max-width: 768px) 128px, 160px"
      onError={() => setImgError(true)}
    />
  );
}

export function Team() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden section-mesh-light">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[30%] right-[15%] w-[350px] h-[350px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(197,39,37,0.03) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimateIn>
          <SectionLabel className="justify-center">LEADERSHIP</SectionLabel>
        </AnimateIn>
        <AnimateIn delay={0.1}>
          <h2 className="text-3xl sm:text-[40px] font-bold text-text-primary leading-tight mb-4 text-center">
            Meet Our <span className="gradient-text-primary">Team</span>
          </h2>
        </AnimateIn>
        <AnimateIn delay={0.15}>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto text-center mb-14">
            Experienced professionals dedicated to healthcare excellence
          </p>
        </AnimateIn>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {TEAM_MEMBERS.map((member, i) => (
            <AnimateIn key={member.name} delay={0.2 + i * 0.08}>
              <div className="group">
                <div className="glass-panel glass-shine rounded-3xl p-4 sm:p-5 lg:p-8 text-center transition-all duration-300 hover:-translate-y-1">
                  <div className="relative w-20 h-20 sm:w-28 sm:h-28 lg:w-36 lg:h-36 mx-auto mb-4 sm:mb-5">
                    <div
                      className="absolute -inset-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background: member.gradient,
                        filter: "blur(8px)",
                      }}
                    />
                    <div
                      className="relative w-full h-full rounded-full overflow-hidden"
                      style={{
                        border: "3px solid rgba(255,255,255,0.8)",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                      }}
                    >
                      <TeamAvatar member={member} />
                    </div>
                  </div>

                  <h3 className="text-base lg:text-lg font-bold text-text-primary mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm text-text-muted mb-3">{member.title}</p>

                  <div className="flex justify-center">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300 bg-black/[0.03] group-hover:bg-primary/10">
                      <Linkedin size={14} className="text-text-muted group-hover:text-primary transition-colors duration-300" />
                    </div>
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
