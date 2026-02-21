"use client";

import { FileDown, MessageSquare } from "lucide-react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { GlassButton } from "@/components/ui/GlassButton";
import { COMPANY } from "@/lib/constants";

interface CatalogueCtaProps {
  variant?: "default" | "category";
  categoryName?: string;
  className?: string;
}

export function CatalogueCta({
  variant = "default",
  categoryName,
  className,
}: CatalogueCtaProps) {
  const headline =
    variant === "category" && categoryName
      ? { before: "Need These Products for Your ", accent: "Facility", after: "?" }
      : { before: "Looking for Something ", accent: "Specific", after: "?" };

  const subtitle =
    variant === "category" && categoryName
      ? `Request a custom quote or download our detailed catalogue for specifications.`
      : "Download our comprehensive product catalogue with detailed specifications for all 2,500+ products.";

  const primaryLabel =
    variant === "category" && categoryName
      ? `Request Quote for ${categoryName}`
      : "Download Full Catalogue";

  const secondaryLabel =
    variant === "category" ? "Download Catalogue" : "Request Custom Quote";

  return (
    <section
      className={`relative overflow-hidden ${className || ""}`}
    >
      <div className="absolute inset-0 gradient-primary" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M25 0h10v25h25v10H35v25H25V35H0V25h25z' fill='%23ffffff' fill-opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24 text-center">
        <AnimateIn variant="fadeUp" delay={0}>
          <h2 className="text-3xl md:text-[40px] font-bold text-white leading-tight mb-4">
            {headline.before}
            <span className="relative inline-block">
              {headline.accent}
              <span
                className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-white/40"
                aria-hidden="true"
              />
            </span>
            {headline.after}
          </h2>
        </AnimateIn>

        <AnimateIn variant="fadeUp" delay={0.1}>
          <p className="text-lg text-white/85 mb-10 max-w-xl mx-auto">
            {subtitle}
          </p>
        </AnimateIn>

        <AnimateIn variant="fadeUp" delay={0.2}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            {variant === "default" ? (
              <>
                <GlassButton
                  variant="secondary"
                  size="lg"
                  icon={<FileDown size={18} />}
                  href={COMPANY.catalogueUrl}
                >
                  {primaryLabel}
                </GlassButton>
                <GlassButton
                  variant="glass"
                  size="lg"
                  icon={<MessageSquare size={18} />}
                  href="/contact"
                >
                  {secondaryLabel}
                </GlassButton>
              </>
            ) : (
              <>
                <GlassButton
                  variant="secondary"
                  size="lg"
                  icon={<MessageSquare size={18} />}
                  href="/contact"
                >
                  {primaryLabel}
                </GlassButton>
                <GlassButton
                  variant="glass"
                  size="lg"
                  icon={<FileDown size={18} />}
                  href={COMPANY.catalogueUrl}
                >
                  {secondaryLabel}
                </GlassButton>
              </>
            )}
          </div>
        </AnimateIn>

        <AnimateIn variant="fadeUp" delay={0.3}>
          <p className="text-sm text-white/60">
            Or call us directly: {COMPANY.phone}
          </p>
        </AnimateIn>
      </div>
    </section>
  );
}
