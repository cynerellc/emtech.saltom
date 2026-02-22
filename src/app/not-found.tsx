import Link from "next/link";
import { Home, Package, Phone } from "lucide-react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { GlassButton } from "@/components/ui/GlassButton";

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center section-mesh-light relative overflow-hidden px-6 py-20">
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(197,39,37,0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="relative z-10 w-full max-w-lg">
        <AnimateIn variant="scaleUp">
          <div className="glass-elevated rounded-3xl p-6 sm:p-8 md:p-10 text-center">
            <AnimateIn variant="blurUp">
              <p className="text-[100px] sm:text-[120px] md:text-[160px] font-extrabold leading-none tracking-tight gradient-text-primary mb-2 select-none">
                404
              </p>
            </AnimateIn>

            <AnimateIn variant="fadeUp" delay={0.1}>
              <h1 className="text-[28px] md:text-[36px] font-bold text-text-primary mb-3">
                Page{" "}
                <span className="gradient-text-primary">Not Found</span>
              </h1>
            </AnimateIn>

            <AnimateIn variant="fadeUp" delay={0.15}>
              <p className="text-[15px] text-text-muted max-w-sm mx-auto mb-10 leading-relaxed">
                The page you are looking for might have been moved, renamed, or is
                temporarily unavailable.
              </p>
            </AnimateIn>

            <AnimateIn variant="fadeUp" delay={0.2}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
                <GlassButton
                  variant="primary"
                  size="lg"
                  href="/"
                  icon={<Home size={18} />}
                >
                  Go Home
                </GlassButton>
                <GlassButton
                  variant="secondary"
                  size="lg"
                  href="/products"
                  icon={<Package size={18} />}
                >
                  Browse Products
                </GlassButton>
              </div>
            </AnimateIn>

            <AnimateIn variant="fadeUp" delay={0.25}>
              <div className="border-t border-[rgba(0,0,0,0.06)] pt-6">
                <p className="text-xs text-text-muted mb-4 uppercase tracking-wider">
                  Quick Links
                </p>
                <nav className="flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href="/"
                    className="text-sm text-text-secondary hover:text-primary transition-colors flex items-center gap-1.5"
                  >
                    <Home size={14} />
                    Home
                  </Link>
                  <Link
                    href="/about"
                    className="text-sm text-text-secondary hover:text-primary transition-colors"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/products"
                    className="text-sm text-text-secondary hover:text-primary transition-colors"
                  >
                    Products
                  </Link>
                  <Link
                    href="/contact"
                    className="text-sm text-text-secondary hover:text-primary transition-colors flex items-center gap-1.5"
                  >
                    <Phone size={14} />
                    Contact
                  </Link>
                </nav>
              </div>
            </AnimateIn>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
