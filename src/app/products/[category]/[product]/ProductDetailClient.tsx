"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MessageSquare,
  FileDown,
  Phone,
  ArrowRight,
  ShieldCheck,
  Package,
  CheckCircle,
  Truck,
  Clock,
} from "lucide-react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { GlassPill } from "@/components/ui/GlassPill";
import { GlassButton } from "@/components/ui/GlassButton";
import { ProductSpecsTable } from "@/components/products/ProductSpecsTable";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductGrid } from "@/components/products/ProductGrid";
import { CatalogueCta } from "@/components/sections/products/CatalogueCta";
import { COMPANY } from "@/lib/constants";
import type { Product, Category } from "@/types/product";

interface ProductDetailClientProps {
  product: Product;
  category: Category;
  relatedProducts: Product[];
}

/* ──────────────────────────────────────────────
   Certification registry — data-driven from
   product.specifications.certification field
   ────────────────────────────────────────────── */

interface CertInfo {
  name: string;
  description: string;
}

const CERT_REGISTRY: Record<string, CertInfo> = {
  "iso 13485": {
    name: "ISO 13485",
    description:
      "Medical Devices Quality Management System — specific to medical device manufacturing.",
  },
  "iso 9001": {
    name: "ISO 9001:2015",
    description:
      "Quality Management System certification ensuring consistent quality processes.",
  },
  "ce marked": {
    name: "CE Marking",
    description:
      "European conformity mark indicating compliance with EU health, safety, and environmental requirements.",
  },
  "ce marking": {
    name: "CE Marking",
    description:
      "European conformity mark indicating compliance with EU health, safety, and environmental requirements.",
  },
  "fda": {
    name: "FDA Cleared",
    description:
      "Cleared by the U.S. Food and Drug Administration for commercial distribution.",
  },
};

const UAE_MOH_CERT: CertInfo = {
  name: "UAE MOH Registered",
  description:
    "Registered with UAE Ministry of Health for distribution within the United Arab Emirates.",
};

function parseCertifications(certField: string | undefined): CertInfo[] {
  const certs: CertInfo[] = [];
  const seen = new Set<string>();

  if (certField) {
    const parts = certField.split(",").map((s) => s.trim().toLowerCase());
    for (const part of parts) {
      for (const [key, info] of Object.entries(CERT_REGISTRY)) {
        if (part.includes(key) && !seen.has(info.name)) {
          certs.push(info);
          seen.add(info.name);
        }
      }
    }
  }

  // Always include UAE MOH as a company-wide certification
  if (!seen.has(UAE_MOH_CERT.name)) {
    certs.push(UAE_MOH_CERT);
  }

  return certs;
}

/* ──────────────────────────────────────────────
   Trust micro-signals shown below CTA buttons
   ────────────────────────────────────────────── */

const TRUST_SIGNALS = [
  { icon: CheckCircle, label: "Certified Products" },
  { icon: Truck, label: "UAE Delivery" },
  { icon: Clock, label: "24hr Response" },
] as const;

/* ──────────────────────────────────────────────
   Component
   ────────────────────────────────────────────── */

export function ProductDetailClient({
  product,
  category,
  relatedProducts,
}: ProductDetailClientProps) {
  const [imgError, setImgError] = useState(false);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const ctaRef = useRef<HTMLDivElement>(null);

  // IntersectionObserver — show mobile sticky CTA when hero CTA leaves viewport
  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyCta(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const specEntries = Object.entries(product.specifications).filter(
    ([, v]) => v !== undefined
  );

  const certifications = parseCertifications(
    product.specifications.certification
  );

  return (
    <main>
      {/* ── Hero: Breadcrumb + Image | Info + CTA ── */}
      <section className="section-mesh-light pt-28 pb-8 md:pt-40 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn variant="fadeUp" delay={0}>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Products", href: "/products" },
                { label: category.name, href: `/products/${category.id}` },
                { label: product.name },
              ]}
              light={false}
            />
          </AnimateIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Product image — simple with error fallback */}
            <AnimateIn variant="fadeLeft" delay={0.05}>
              <div className="glass-panel glass-shine rounded-3xl aspect-square flex items-center justify-center overflow-hidden p-2">
                {imgError ? (
                  <div className="flex flex-col items-center gap-3 text-text-muted">
                    <Package size={48} strokeWidth={1.5} />
                    <span className="text-sm">Image unavailable</span>
                  </div>
                ) : (
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={600}
                    height={600}
                    className="object-contain w-full h-full"
                    priority
                    onError={() => setImgError(true)}
                  />
                )}
              </div>
            </AnimateIn>

            {/* Product info + CTA */}
            <div>
              <AnimateIn variant="fadeRight" delay={0.08}>
                <GlassPill variant="default" size="sm" className="mb-3">
                  {category.name}
                </GlassPill>
              </AnimateIn>

              <AnimateIn variant="fadeRight" delay={0.1}>
                <h1 className="text-[28px] md:text-[36px] font-extrabold leading-[1.15] mb-2 gradient-text-primary">
                  {product.name}
                </h1>
              </AnimateIn>

              <AnimateIn variant="fadeRight" delay={0.12}>
                <p className="text-[15px] font-medium text-text-secondary mb-4">
                  By {product.brand}
                </p>
              </AnimateIn>

              <AnimateIn variant="fadeRight" delay={0.14}>
                <p className="text-base text-text-secondary leading-relaxed mb-6">
                  {product.description}
                </p>
              </AnimateIn>

              {/* CTA glass card with price, buttons, trust signals */}
              <AnimateIn variant="fadeRight" delay={0.18}>
                <div
                  ref={ctaRef}
                  className="glass-elevated glass-specular rounded-2xl p-6"
                >
                  {/* Price */}
                  <div className="mb-5">
                    {product.price ? (
                      <span className="text-[28px] font-extrabold gradient-text-primary">
                        AED {product.price.toFixed(2)}
                      </span>
                    ) : (
                      <span className="text-xl font-semibold gradient-text-primary">
                        {product.priceLabel}
                      </span>
                    )}
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-col gap-3 mb-5">
                    <GlassButton
                      variant="primary"
                      size="lg"
                      icon={<MessageSquare size={18} />}
                      href="/contact"
                      className="w-full justify-center h-[52px]"
                    >
                      Request Quote
                    </GlassButton>
                    <GlassButton
                      variant="secondary"
                      size="md"
                      icon={<FileDown size={18} />}
                      href={COMPANY.catalogueUrl}
                      className="w-full justify-center"
                    >
                      Download Catalogue
                    </GlassButton>
                    <GlassButton
                      variant="ghost"
                      size="md"
                      icon={<Phone size={18} />}
                      href={`tel:${COMPANY.phone}`}
                      className="w-full justify-center"
                    >
                      Contact Sales Team
                    </GlassButton>
                  </div>

                  {/* Trust micro-signals */}
                  <div className="flex items-center justify-between gap-2 pt-4 border-t border-[rgba(0,0,0,0.06)]">
                    {TRUST_SIGNALS.map(({ icon: Icon, label }) => (
                      <div
                        key={label}
                        className="flex items-center gap-1.5 text-text-muted"
                      >
                        <Icon size={14} className="text-primary shrink-0" />
                        <span className="text-[11px] sm:text-xs font-medium">
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateIn>
            </div>
          </div>
        </div>
      </section>

      {/* ── Technical Specifications — always visible ── */}
      {specEntries.length > 0 && (
        <section className="section-mesh-light py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateIn variant="fadeUp" delay={0}>
              <h2 className="text-2xl md:text-[28px] font-bold text-text-primary mb-2">
                Technical Specifications
              </h2>
              <p className="text-sm text-text-muted mb-8">
                Full product details and technical data
              </p>
            </AnimateIn>

            <AnimateIn variant="fadeUp" delay={0.05}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Split specs into two columns */}
                <ProductSpecsTable
                  specifications={Object.fromEntries(
                    specEntries.slice(0, Math.ceil(specEntries.length / 2))
                  )}
                />
                {specEntries.length > 1 && (
                  <ProductSpecsTable
                    specifications={Object.fromEntries(
                      specEntries.slice(Math.ceil(specEntries.length / 2))
                    )}
                  />
                )}
              </div>
            </AnimateIn>
          </div>
        </section>
      )}

      {/* ── Certifications & Compliance — data-driven ── */}
      {certifications.length > 0 && (
        <section className="bg-white py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateIn variant="fadeUp" delay={0}>
              <h2 className="text-2xl md:text-[28px] font-bold text-text-primary mb-2">
                Certifications & Compliance
              </h2>
              <p className="text-sm text-text-muted mb-8">
                Quality assurance and regulatory approvals
              </p>
            </AnimateIn>

            <AnimateIn variant="fadeUp" delay={0.05}>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {certifications.map((cert) => (
                  <div
                    key={cert.name}
                    className="glass-panel glass-shine rounded-2xl p-4 sm:p-5 flex gap-3 sm:gap-4 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-center w-11 h-11 rounded-xl glass-panel shrink-0">
                      <ShieldCheck size={20} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-text-primary mb-1">
                        {cert.name}
                      </h4>
                      <p className="text-[13px] text-text-muted leading-relaxed">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>
        </section>
      )}

      {/* ── Related Products ── */}
      {relatedProducts.length > 0 && (
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateIn variant="fadeUp" delay={0}>
              <div className="flex items-end justify-between mb-10">
                <div>
                  <h2 className="text-2xl md:text-[28px] font-bold text-text-primary">
                    More in {category.name}
                  </h2>
                  <p className="text-sm text-text-muted mt-1">
                    Compare similar products from our catalogue
                  </p>
                </div>
                <Link
                  href={`/products/${category.id}`}
                  className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors border border-primary/20 rounded-full px-4 py-2 hover:bg-primary/5"
                >
                  View All
                  <ArrowRight size={14} />
                </Link>
              </div>
            </AnimateIn>

            <ProductGrid>
              {relatedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  categorySlug={category.id}
                  categoryName={category.name}
                  variant="light"
                />
              ))}
            </ProductGrid>

            {/* Mobile "View All" link */}
            <div className="mt-8 text-center sm:hidden">
              <Link
                href={`/products/${category.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors border border-primary/20 rounded-full px-5 py-2.5 hover:bg-primary/5"
              >
                View All {category.name}
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── Bottom CTA — reused component ── */}
      <CatalogueCta variant="category" categoryName={category.name} />

      {/* ── Mobile Sticky CTA Bar ── */}
      <div
        className={`fixed bottom-0 inset-x-0 z-50 lg:hidden transition-transform duration-300 ${
          showStickyCta ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="bg-white/95 backdrop-blur-lg border-t border-[rgba(0,0,0,0.08)] px-4 py-3 flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-text-primary truncate">
              {product.name}
            </p>
            <p className="text-xs text-text-muted">
              {product.price
                ? `AED ${product.price.toFixed(2)}`
                : product.priceLabel}
            </p>
          </div>
          <GlassButton
            variant="primary"
            size="md"
            icon={<MessageSquare size={16} />}
            href="/contact"
            className="shrink-0"
          >
            Get Quote
          </GlassButton>
        </div>
      </div>
    </main>
  );
}
