"use client";

import { Phone, Mail, MapPin } from "lucide-react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { COMPANY } from "@/lib/constants";

const contactMethods = [
  {
    icon: Phone,
    title: "Call Us",
    info: COMPANY.phone,
    href: `tel:${COMPANY.phone.replace(/\s/g, "")}`,
    secondary: "Sun-Thu, 9AM-6PM GST",
  },
  {
    icon: Mail,
    title: "Email Us",
    info: COMPANY.email,
    href: `mailto:${COMPANY.email}`,
    secondary: "We respond within 24 hours",
  },
  {
    icon: MapPin,
    title: "Visit Our Office",
    info: COMPANY.address,
    href: undefined,
    secondary: COMPANY.poBox,
  },
];

export function ContactCards() {
  return (
    <section className="relative z-10 -mt-[60px]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contactMethods.map((method, i) => {
            const Icon = method.icon;
            return (
              <AnimateIn key={method.title} variant="fadeUp" delay={0.2 + i * 0.08}>
                <div className="glass-panel glass-shine rounded-3xl p-5 sm:p-6 md:p-8 text-center relative overflow-hidden transition-shadow duration-300 hover:shadow-[0_8px_32px_rgba(197,39,37,0.15)]">
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{ background: "linear-gradient(90deg, #C52725, #CC4918)" }}
                  />

                  <div className="mx-auto mb-4 sm:mb-5 w-14 h-14 sm:w-[72px] sm:h-[72px] rounded-full flex items-center justify-center bg-primary/[0.06] backdrop-blur-sm border border-primary/15 shadow-[inset_0_1px_2px_rgba(255,255,255,0.1)]">
                    <Icon className="text-primary size-7 sm:size-9" />
                  </div>

                  <h3 className="text-xl font-semibold text-text-primary mb-3">
                    {method.title}
                  </h3>

                  {method.href ? (
                    <a
                      href={method.href}
                      className="block text-base text-primary font-medium hover:underline transition-colors mb-2"
                    >
                      {method.info}
                    </a>
                  ) : (
                    <p className="text-base text-text-primary mb-2">
                      {method.info}
                    </p>
                  )}

                  <p className="text-[13px] text-text-muted">{method.secondary}</p>
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
