"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MessageSquare,
  FileDown,
  Phone,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { GlassPill } from "@/components/ui/GlassPill";
import { GlassButton } from "@/components/ui/GlassButton";
import { ProductImageGallery } from "@/components/products/ProductImageGallery";
import { ProductSpecsTable } from "@/components/products/ProductSpecsTable";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductGrid } from "@/components/products/ProductGrid";
import { COMPANY } from "@/lib/constants";
import type { Product, Category } from "@/types/product";

interface ProductDetailClientProps {
  product: Product;
  category: Category;
  relatedProducts: Product[];
}

type TabKey = "description" | "specifications" | "certifications";

const TABS: { key: TabKey; label: string }[] = [
  { key: "description", label: "Description" },
  { key: "specifications", label: "Specifications" },
  { key: "certifications", label: "Certifications" },
];

const CERTIFICATIONS = [
  {
    name: "ISO 9001:2015",
    description: "Quality Management System certification ensuring consistent quality processes.",
    icon: ShieldCheck,
  },
  {
    name: "ISO 13485:2016",
    description: "Medical Devices Quality Management System — specific to medical device manufacturing.",
    icon: ShieldCheck,
  },
  {
    name: "CE Marking",
    description: "European conformity mark indicating compliance with EU health, safety, and environmental requirements.",
    icon: ShieldCheck,
  },
  {
    name: "UAE MOH Registered",
    description: "Registered with UAE Ministry of Health for distribution within the United Arab Emirates.",
    icon: ShieldCheck,
  },
];

export function ProductDetailClient({
  product,
  category,
  relatedProducts,
}: ProductDetailClientProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("description");

  const images = [product.image];

  const specEntries = Object.entries(product.specifications).filter(
    ([, v]) => v !== undefined
  );
  const quickSpecs = specEntries.slice(0, 5);

  return (
    <main>
      <section className="section-mesh-light border-b border-[rgba(0,0,0,0.04)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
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
        </div>
      </section>

      <section className="section-mesh-light py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <AnimateIn variant="fadeLeft" delay={0.1}>
              <ProductImageGallery
                images={images}
                productName={product.name}
              />
            </AnimateIn>

            <div>
              <AnimateIn variant="fadeRight" delay={0.15}>
                <GlassPill variant="default" size="sm" className="mb-3">
                  {category.name}
                </GlassPill>
              </AnimateIn>

              <AnimateIn variant="fadeRight" delay={0.2}>
                <h1 className="text-[28px] md:text-[36px] font-extrabold leading-[1.15] mb-2 gradient-text-primary">
                  {product.name}
                </h1>
              </AnimateIn>

              <AnimateIn variant="fadeRight" delay={0.25}>
                <p className="text-[15px] font-medium text-text-secondary mb-4">
                  By {product.brand}
                </p>
              </AnimateIn>

              <AnimateIn variant="fadeRight" delay={0.3}>
                <p className="text-base text-text-secondary leading-relaxed mb-6">
                  {product.description}
                </p>
              </AnimateIn>

              {quickSpecs.length > 0 && (
                <AnimateIn variant="fadeRight" delay={0.35}>
                  <div className="glass-elevated glass-specular rounded-2xl p-5 mb-6">
                    {quickSpecs.map(([key, value], i) => (
                      <div
                        key={key}
                        className={cn(
                          "flex items-center justify-between py-2.5",
                          i < quickSpecs.length - 1 &&
                            "border-b border-[rgba(0,0,0,0.06)]"
                        )}
                      >
                        <span className="text-sm text-text-muted capitalize">
                          {key.replace(/([A-Z])/g, " $1").trim()}
                        </span>
                        <span className="text-sm font-semibold text-text-primary">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </AnimateIn>
              )}

              <AnimateIn variant="fadeRight" delay={0.4}>
                <div className="mb-6">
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
              </AnimateIn>

              <AnimateIn variant="fadeRight" delay={0.45}>
                <div className="flex flex-col gap-3 mb-6">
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
                  <a
                    href={`tel:${COMPANY.phone}`}
                    className="inline-flex items-center justify-center gap-2 text-primary font-medium text-[15px] py-2 hover:underline"
                  >
                    <Phone size={16} />
                    Contact Sales Team
                  </a>
                </div>
              </AnimateIn>
            </div>
          </div>
        </div>
      </section>

      <section className="section-mesh-light py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn variant="fadeUp" delay={0}>
            <div
              className="flex gap-1 mb-8 glass-panel rounded-full p-1.5 w-fit"
              role="tablist"
            >
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={activeTab === tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    "px-5 py-2.5 text-sm font-medium transition-all duration-200 rounded-full cursor-pointer",
                    activeTab === tab.key
                      ? "gradient-primary text-white shadow-[0_2px_8px_rgba(197,39,37,0.25)]"
                      : "text-text-muted hover:text-text-primary hover:bg-[rgba(0,0,0,0.04)]"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </AnimateIn>

          <AnimateIn variant="fadeUp" delay={0.1}>
            <div role="tabpanel">
              {activeTab === "description" && (
                <div className="glass-elevated rounded-2xl p-6 md:p-8">
                  <div className="prose prose-lg text-text-secondary leading-[1.7] max-w-none">
                    <p>{product.description}</p>
                    <h3>Key Features</h3>
                    <ul>
                      {specEntries.slice(0, 4).map(([key, value]) => (
                        <li key={key}>
                          <strong className="capitalize">
                            {key.replace(/([A-Z])/g, " $1").trim()}:
                          </strong>{" "}
                          {value}
                        </li>
                      ))}
                    </ul>
                    <p>
                      For detailed technical specifications, pricing, and bulk order
                      inquiries, please contact our sales team or request a quote through
                      our contact form.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "specifications" && (
                <ProductSpecsTable specifications={product.specifications} />
              )}

              {activeTab === "certifications" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {CERTIFICATIONS.map((cert) => {
                    const CertIcon = cert.icon;
                    return (
                      <div
                        key={cert.name}
                        className="glass-panel glass-shine rounded-2xl p-5 flex gap-4 transition-all duration-300 hover:-translate-y-0.5"
                      >
                        <div className="flex items-center justify-center w-11 h-11 rounded-xl glass-panel shrink-0">
                          <CertIcon size={20} className="text-primary" />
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
                    );
                  })}
                </div>
              )}
            </div>
          </AnimateIn>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateIn variant="fadeUp" delay={0}>
              <div className="mb-10">
                <h2 className="text-2xl md:text-[28px] font-bold text-text-primary">
                  Related Products
                </h2>
                <p className="text-sm text-text-muted mt-1">
                  More from {category.name}
                </p>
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
          </div>
        </section>
      )}

      <section className="gradient-primary relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M25 0h10v25h25v10H35v25H25V35H0V25h25z' fill='%23ffffff' fill-opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-0 md:h-20 flex flex-col md:flex-row items-center justify-between gap-4">
          <AnimateIn variant="fadeLeft" delay={0}>
            <p className="text-lg text-white font-medium text-center md:text-left">
              Need help choosing the right product?
            </p>
          </AnimateIn>
          <AnimateIn variant="fadeRight" delay={0.1}>
            <GlassButton
              variant="glass"
              size="md"
              icon={<ArrowRight size={16} />}
              iconPosition="right"
              href="/contact"
            >
              Talk to Our Experts
            </GlassButton>
          </AnimateIn>
        </div>
      </section>
    </main>
  );
}
