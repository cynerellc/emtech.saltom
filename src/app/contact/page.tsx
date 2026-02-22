import type { Metadata } from "next";
import { Phone, MapPin, Mail, Building2, Globe } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ParallaxBackground } from "@/components/ui/ParallaxBackground";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { GlassButton } from "@/components/ui/GlassButton";
import { PageFaq } from "@/components/ui/PageFaq";
import { ContactCards } from "@/components/sections/contact/ContactCards";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { MapSection } from "@/components/sections/contact/MapSection";
import { WorkingHours } from "@/components/sections/contact/WorkingHours";
import { COMPANY, CONTACT_FAQ } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Saltom Medical Equipment Trading LLC. Request a quote, product inquiry, or partnership opportunity. Located in Ajman, UAE serving the Middle East.",
  openGraph: {
    title: "Contact Us | Saltom Medical",
    description:
      "Reach Saltom Medical for product quotes, partnerships, or technical support. Our team responds within 24 hours.",
  },
};

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Contact" },
];

const officeDetails = [
  { icon: MapPin, label: "Address", value: COMPANY.address },
  { icon: Mail, label: "P.O. Box", value: COMPANY.poBox },
  {
    icon: Phone,
    label: "Phone",
    value: COMPANY.phone,
    href: `tel:${COMPANY.phone.replace(/\s/g, "")}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: COMPANY.email,
    href: `mailto:${COMPANY.email}`,
  },
  {
    icon: Building2,
    label: "Facility",
    value: "MOH Registered, Temperature Controlled Warehouse",
  },
  { icon: Globe, label: "Coverage", value: "UAE, GCC, Middle East, International" },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative w-full h-[45vh] min-h-[360px] flex items-end overflow-hidden">
        <ParallaxBackground
          src="/images/hero/contact-hero.jpg"
          alt="Professional customer service and healthcare communication"
          speed={0.3}
          overlay="linear-gradient(to top, rgba(15,15,26,0.85) 0%, rgba(15,15,26,0.4) 50%, rgba(15,15,26,0.2) 100%)"
          priority
        />

        <div
          className="absolute top-1/4 left-[15%] w-[300px] h-[300px] rounded-full opacity-20 blur-[100px] pointer-events-none"
          style={{ background: "radial-gradient(circle, #C52725 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-1/3 right-[10%] w-[250px] h-[250px] rounded-full opacity-15 blur-[80px] pointer-events-none"
          style={{ background: "radial-gradient(circle, #CC4918 0%, transparent 70%)" }}
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 pb-20">
          <Breadcrumb items={breadcrumbItems} light />

          <AnimateIn variant="fadeUp">
            <h1 className="text-[30px] sm:text-[40px] md:text-[56px] font-extrabold text-white leading-[1.1] tracking-[-0.02em] mb-4">
              Get{" "}
              <span className="gradient-text-primary">in Touch</span>
            </h1>
          </AnimateIn>

          <AnimateIn variant="fadeUp" delay={0.1}>
            <p className="text-lg text-[rgba(255,255,255,0.75)] max-w-[580px] leading-relaxed">
              Whether you need a product quote, partnership inquiry, or technical
              support — our team is ready to help.
            </p>
          </AnimateIn>
        </div>
      </section>

      <ContactCards />

      <section className="section-mesh-light py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-10 lg:gap-12">
            <ContactForm />
            <MapSection />
          </div>
        </div>
      </section>

      <section className="section-mesh-dark py-20 lg:py-24 relative overflow-hidden">
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
          <AnimateIn variant="scaleUp">
            <div className="glass-panel-dark rounded-3xl p-5 sm:p-6 md:p-10 max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
                <div>
                  <h3 className="text-[22px] font-semibold text-white mb-8">
                    {COMPANY.name} — Head Office
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {officeDetails.map((detail, i) => {
                      const Icon = detail.icon;
                      return (
                        <AnimateIn key={detail.label} variant="fadeUp" delay={0.1 + i * 0.06}>
                          <div className="flex items-start gap-3">
                            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                              <Icon size={18} className="text-primary-light" />
                            </div>
                            <div>
                              <p className="text-[13px] text-[rgba(255,255,255,0.4)] mb-0.5">
                                {detail.label}
                              </p>
                              {detail.href ? (
                                <a
                                  href={detail.href}
                                  className="text-[15px] text-white hover:text-primary transition-colors"
                                >
                                  {detail.value}
                                </a>
                              ) : (
                                <p className="text-[15px] text-white">{detail.value}</p>
                              )}
                            </div>
                          </div>
                        </AnimateIn>
                      );
                    })}
                  </div>
                </div>

                <WorkingHours variant="dark" />
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      <PageFaq
        items={CONTACT_FAQ}
        title="Questions About Contacting Us"
        highlightWord="Contacting"
        subtitle="Quick answers to help you reach us"
      />

      <section className="gradient-primary py-6">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
          <AnimateIn variant="fadeLeft">
            <p className="text-lg text-white font-semibold text-center sm:text-left">
              Need urgent assistance? Call us now
            </p>
          </AnimateIn>
          <AnimateIn variant="fadeRight" delay={0.1}>
            <GlassButton
              variant="glass"
              size="md"
              href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
              icon={<Phone size={16} className="animate-pulse-soft" />}
            >
              {COMPANY.phone}
            </GlassButton>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
