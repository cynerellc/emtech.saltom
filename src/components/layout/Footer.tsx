import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { NAV_LINKS, COMPANY } from "@/lib/constants";
import { GlassButton } from "@/components/ui/GlassButton";
import productsData from "@/data/products.json";

const topCategories = productsData.categories.slice(0, 6);

const CERTIFICATIONS = [
  { label: "ISO 9001", sublabel: "Quality Management" },
  { label: "CE", sublabel: "European Conformity" },
  { label: "FDA", sublabel: "Partner Registered" },
  { label: "MOH", sublabel: "UAE Registered" },
];

export function Footer() {
  return (
    <footer>
      <section className="relative overflow-hidden gradient-primary">
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-white/[0.04]" />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-white/[0.04]" />

        <div className="relative max-w-[1440px] mx-auto px-6 lg:px-20 py-16 md:py-20">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h2 className="text-2xl md:text-3xl lg:text-[34px] font-bold text-white leading-tight mb-3">
                Ready to equip your healthcare facility?
              </h2>
              <p className="text-white/60 max-w-lg text-[15px] leading-relaxed">
                Get access to 2,500+ quality medical products from globally
                certified manufacturers at competitive prices.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <GlassButton
                variant="glass"
                size="lg"
                href="/contact"
                icon={<ArrowRight size={16} />}
                iconPosition="right"
              >
                Request a Quote
              </GlassButton>
              <a
                href={COMPANY.catalogueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 cursor-pointer select-none px-9 py-4 text-base text-white/80 hover:text-white hover:bg-white/[0.08]"
              >
                Download Catalogue
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-bg-dark border-b border-white/[0.06]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-6">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.label}
                className="flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] group-hover:border-white/[0.18] group-hover:bg-white/[0.07] transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                  <span className="text-[10px] font-bold text-white/60 tracking-wide">
                    {cert.label}
                  </span>
                </div>
                <span className="text-xs text-white/30 hidden sm:block">
                  {cert.sublabel}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-bg-dark-2 text-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 pt-14 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
            <div className="lg:col-span-4 space-y-5">
              <Image
                src="/images/logo/saltom_logo.png"
                alt="Saltom Medical"
                width={160}
                height={26}
                className="h-7 w-auto brightness-0 invert"
              />
              <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                {COMPANY.tagline}. Trusted by hospitals, clinics, and pharmacies
                across the UAE and Middle East since {COMPANY.established}.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <span className="text-[11px] text-white/20 uppercase tracking-[0.12em] font-medium">
                  Est. {COMPANY.established}
                </span>
                <span className="w-px h-3 bg-white/[0.08]" />
                <span className="text-[11px] text-white/20 uppercase tracking-[0.12em] font-medium">
                  2,500+ Products
                </span>
                <span className="w-px h-3 bg-white/[0.08]" />
                <span className="text-[11px] text-white/20 uppercase tracking-[0.12em] font-medium">
                  70+ Countries
                </span>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="glass-panel-dark rounded-2xl p-5">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/25 mb-5">
                  Quick Links
                </h3>
                <ul className="space-y-3">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/50 hover:text-white transition-colors duration-200 inline-flex items-center gap-1 group"
                      >
                        {link.label}
                        <ArrowUpRight
                          size={12}
                          className="opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200"
                        />
                      </Link>
                    </li>
                  ))}
                  <li>
                    <a
                      href={COMPANY.catalogueUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-white/50 hover:text-white transition-colors duration-200 inline-flex items-center gap-1.5"
                    >
                      Download Catalogue
                      <ExternalLink size={11} className="text-white/25" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="glass-panel-dark rounded-2xl p-5">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/25 mb-5">
                  Product Categories
                </h3>
                <ul className="space-y-3">
                  {topCategories.map((cat) => (
                    <li key={cat.id}>
                      <Link
                        href={`/products/${cat.id}`}
                        className="text-sm text-white/50 hover:text-white transition-colors duration-200 inline-flex items-center gap-1 group"
                      >
                        {cat.name}
                        <ArrowUpRight
                          size={12}
                          className="opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200"
                        />
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/products"
                      className="text-sm text-primary-light hover:text-primary transition-colors inline-flex items-center gap-1"
                    >
                      View All Categories
                      <ArrowRight size={13} />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="glass-panel-dark rounded-2xl p-5">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/25 mb-5">
                  Get in Touch
                </h3>
                <ul className="space-y-4">
                  <li>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(COMPANY.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 text-sm text-white/50 hover:text-white/70 transition-colors group"
                    >
                      <MapPin
                        size={16}
                        className="shrink-0 mt-0.5 text-white/20 group-hover:text-primary-light transition-colors"
                      />
                      <span>
                        {COMPANY.address}
                        <br />
                        {COMPANY.poBox}
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${COMPANY.phone}`}
                      className="flex items-center gap-3 text-sm text-white/50 hover:text-white/70 transition-colors group"
                    >
                      <Phone
                        size={16}
                        className="shrink-0 text-white/20 group-hover:text-primary-light transition-colors"
                      />
                      {COMPANY.phone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="flex items-center gap-3 text-sm text-white/50 hover:text-white/70 transition-colors group"
                    >
                      <Mail
                        size={16}
                        className="shrink-0 text-white/20 group-hover:text-primary-light transition-colors"
                      />
                      {COMPANY.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-sm text-white/40">
                    <Clock size={16} className="shrink-0 text-white/20" />
                    Sun – Thu: 9:00 AM – 6:00 PM GST
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-white/[0.06] backdrop-blur-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/20">
              &copy; {new Date().getFullYear()} {COMPANY.name}. All rights
              reserved.
            </p>
            <div className="flex items-center gap-5">
              <Link
                href="/contact"
                className="text-xs text-white/20 hover:text-white/40 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/contact"
                className="text-xs text-white/20 hover:text-white/40 transition-colors"
              >
                Terms of Service
              </Link>
              <span className="w-px h-3 bg-white/[0.06]" />
              <p className="text-xs text-white/20">
                Crafted by{" "}
                <a
                  href="https://emtech.ae"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/35 hover:text-white/60 transition-colors"
                >
                  Emtech
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
