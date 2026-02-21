"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { X, Phone, Mail, ChevronRight, Download } from "lucide-react";
import { NAV_LINKS, COMPANY } from "@/lib/constants";
import { GlassButton } from "@/components/ui/GlassButton";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import productsData from "@/data/products.json";

const categories = productsData.categories.slice(0, 6);

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!overlayRef.current || !menuRef.current) return;

    if (open) {
      document.body.style.overflow = "hidden";
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 0.3,
        display: "block",
      });
      gsap.fromTo(
        menuRef.current,
        { x: "100%" },
        { x: "0%", duration: 0.4, ease: "power3.out" }
      );
      if (itemsRef.current) {
        gsap.fromTo(
          itemsRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.3,
            stagger: 0.05,
            delay: 0.2,
            ease: "power2.out",
          }
        );
      }
    } else {
      document.body.style.overflow = "";
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.2,
        display: "none",
      });
      gsap.to(menuRef.current, {
        x: "100%",
        duration: 0.3,
        ease: "power3.in",
      });
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm hidden opacity-0"
        onClick={onClose}
      />
      <div
        ref={menuRef}
        className={cn(
          "fixed top-0 right-0 bottom-0 z-[70] w-[85%] max-w-[380px]",
          "glass-elevated translate-x-full flex flex-col shadow-[0_0_60px_rgba(0,0,0,0.15)]"
        )}
      >
        <div className="flex items-center justify-between p-5 border-b border-black/[0.06]">
          <span className="text-lg font-bold text-text-primary">Menu</span>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-black/5 transition-colors"
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <div ref={itemsRef} className="flex-1 overflow-y-auto">
          <div className="p-5 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="flex items-center justify-between py-3 px-4 text-base font-medium text-text-primary hover:text-primary hover:bg-primary/[0.04] rounded-xl transition-all duration-200"
              >
                {link.label}
                <ChevronRight size={16} className="text-text-muted" />
              </Link>
            ))}
          </div>

          <div className="px-5 pb-5">
            <div className="border-t border-black/[0.06] pt-5">
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-3 px-4">
                Popular Categories
              </h3>
              <div className="space-y-0.5">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/products/${cat.id}`}
                    onClick={onClose}
                    className="block py-2.5 px-4 text-sm text-text-secondary hover:text-primary hover:bg-primary/[0.04] rounded-lg transition-all duration-200"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="px-5 pb-5 space-y-2">
            <GlassButton
              variant="primary"
              size="lg"
              href="/contact"
              className="w-full"
            >
              Request Quote
            </GlassButton>
            <a
              href={COMPANY.catalogueUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 text-sm font-medium text-text-secondary hover:text-primary transition-colors"
            >
              <Download size={15} />
              Download Catalogue
            </a>
          </div>

          <div className="px-5 pb-8">
            <div className="glass-panel rounded-2xl p-4 space-y-3">
              <a
                href={`tel:${COMPANY.phone}`}
                className="flex items-center gap-3 text-sm text-text-secondary hover:text-primary transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/[0.06] flex items-center justify-center flex-shrink-0">
                  <Phone size={14} className="text-primary" />
                </div>
                {COMPANY.phone}
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-3 text-sm text-text-secondary hover:text-primary transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/[0.06] flex items-center justify-center flex-shrink-0">
                  <Mail size={14} className="text-primary" />
                </div>
                {COMPANY.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
