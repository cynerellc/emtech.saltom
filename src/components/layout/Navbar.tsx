"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  Phone,
  Mail,
  Clock,
  ChevronDown,
  Download,
  ArrowRight,
} from "lucide-react";
import { NAV_LINKS, COMPANY } from "@/lib/constants";
import { GlassButton } from "@/components/ui/GlassButton";
import { MobileMenu } from "./MobileMenu";
import { cn } from "@/lib/utils";
import productsData from "@/data/products.json";

const categories = productsData.categories.slice(0, 8);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  const showDark = scrolled || !isHome;

  const handleProductsEnter = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setProductsOpen(true);
  };

  const handleProductsLeave = () => {
    dropdownTimeout.current = setTimeout(() => setProductsOpen(false), 150);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-lg focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <div
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 overflow-hidden",
          scrolled
            ? "h-0 opacity-0"
            : "h-9 opacity-100 bg-bg-dark-2/80 backdrop-blur-md border-b border-white/[0.04] text-white/60"
        )}
      >
        <div className="max-w-[1440px] mx-auto h-full flex items-center justify-between px-6 lg:px-20 text-xs">
          <div className="flex items-center gap-3 sm:gap-5">
            <a
              href={`tel:${COMPANY.phone}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone size={11} />
              <span>{COMPANY.phone}</span>
            </a>
            <span className="hidden sm:block w-px h-3 bg-white/10" />
            <a
              href={`mailto:${COMPANY.email}`}
              className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail size={11} />
              <span>{COMPANY.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-5">
            <span className="hidden md:flex items-center gap-1.5 text-white/40">
              <Clock size={11} />
              Sun – Thu: 9 AM – 6 PM
            </span>
            <span className="hidden md:block w-px h-3 bg-white/10" />
            <a
              href={COMPANY.catalogueUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-primary-light hover:text-white transition-colors font-medium"
            >
              <Download size={11} />
              Catalogue
            </a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "fixed left-0 right-0 z-50 transition-[top,height,background-color,border-color,box-shadow,opacity] duration-300",
          scrolled
            ? "top-0 glass-nav h-16"
            : isHome
            ? "top-9 h-20"
            : "top-9 h-20 bg-white/70 backdrop-blur-2xl border-b border-white/40 shadow-[0_1px_12px_rgba(0,0,0,0.04)]"
        )}
      >
        {/* Backdrop blur layer with fade at bottom — only on home initial state */}
        {isHome && !scrolled && (
          <div
            className="absolute inset-0 bg-white/[0.06]"
            style={{
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              maskImage: "linear-gradient(to bottom, black 50%, rgba(0,0,0,0.45) 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 50%, rgba(0,0,0,0.45) 100%)",
            }}
          />
        )}
        <div className="relative max-w-[1440px] mx-auto h-full flex items-center justify-between px-6 lg:px-20">
          <Link href="/" className="relative shrink-0">
            <Image
              src="/images/logo/saltom_logo.png"
              alt="Saltom Medical"
              width={160}
              height={26}
              className={cn(
                "h-7 w-auto transition-all duration-300",
                !showDark && "brightness-0 invert drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]"
              )}
              priority
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              const isProducts = link.href === "/products";

              if (isProducts) {
                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={handleProductsEnter}
                    onMouseLeave={handleProductsLeave}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "relative flex items-center gap-1 px-4 py-2 text-[15px] font-medium rounded-full transition-all duration-200",
                        isActive
                          ? showDark
                            ? "text-primary bg-[rgba(197,39,37,0.08)]"
                            : "text-white bg-white/20 nav-text-shadow"
                          : showDark
                          ? "text-text-primary hover:text-primary hover:bg-[rgba(197,39,37,0.04)]"
                          : "text-white/90 hover:text-white hover:bg-white/10 nav-text-shadow"
                      )}
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={cn(
                          "transition-transform duration-200",
                          productsOpen && "rotate-180"
                        )}
                      />
                    </Link>

                    <div
                      className={cn(
                        "absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-200",
                        productsOpen
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 -translate-y-2 pointer-events-none"
                      )}
                    >
                      <div className="glass-elevated rounded-2xl p-5 w-[520px] shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
                        <div className="grid grid-cols-2 gap-1">
                          {categories.map((cat) => (
                            <Link
                              key={cat.id}
                              href={`/products/${cat.id}`}
                              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-text-secondary hover:text-primary hover:bg-[rgba(197,39,37,0.04)] transition-colors"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-primary/30 shrink-0" />
                              <span className="font-medium">{cat.name}</span>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-3 pt-3 border-t border-black/[0.04]">
                          <Link
                            href="/products"
                            className="flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-primary hover:bg-[rgba(197,39,37,0.04)] rounded-xl transition-colors"
                          >
                            View All Products
                            <ArrowRight size={14} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-4 py-2 text-[15px] font-medium rounded-full transition-all duration-200",
                    isActive
                      ? showDark
                        ? "text-primary bg-[rgba(197,39,37,0.08)]"
                        : "text-white bg-white/20 nav-text-shadow"
                      : showDark
                      ? "text-text-primary hover:text-primary hover:bg-[rgba(197,39,37,0.04)]"
                      : "text-white/90 hover:text-white hover:bg-white/10 nav-text-shadow"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <GlassButton
              variant="primary"
              size="sm"
              href="/contact"
              icon={<ArrowRight size={15} />}
              iconPosition="right"
            >
              Request Quote
            </GlassButton>
          </div>

          <button
            className={cn(
              "lg:hidden p-2 rounded-xl transition-colors",
              showDark
                ? "text-text-primary hover:bg-black/5"
                : "text-white hover:bg-white/10 drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]"
            )}
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
