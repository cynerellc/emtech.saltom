import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { TrustIndicators } from "@/components/sections/home/TrustIndicators";
import { AboutPreview } from "@/components/sections/home/AboutPreview";
import { ProductCategories } from "@/components/sections/home/ProductCategories";
import { FeaturedProducts } from "@/components/sections/home/FeaturedProducts";
import { BrandPartners } from "@/components/sections/home/BrandPartners";
import { WhyChooseUs } from "@/components/sections/home/WhyChooseUs";
import { ClienteleReach } from "@/components/sections/home/ClienteleReach";
import { CtaBanner } from "@/components/sections/home/CtaBanner";
import { ScrollThemeCascade } from "@/components/ui/ScrollThemeCascade";
import { PageFaq } from "@/components/ui/PageFaq";
import { HOME_FAQ } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Saltom Medical Equipment Trading LLC | Premium Medical Supplies UAE",
  description:
    "Leading distributor of premium medical disposables, surgical instruments, and hospital equipment in the UAE and Middle East. Over 2,500 products from FDA-registered manufacturers. Established 1998.",
  openGraph: {
    title: "Saltom Medical Equipment Trading LLC",
    description:
      "Precision Healthcare Solutions for the Middle East. Over 25 years of excellence in medical equipment distribution.",
    images: ["/images/og/home-og.jpg"],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ScrollThemeCascade>
        <TrustIndicators />
        <AboutPreview />
        <ProductCategories />
        <FeaturedProducts />
        <BrandPartners />
        <WhyChooseUs />
        <ClienteleReach />
      </ScrollThemeCascade>
      <CtaBanner />
      <PageFaq
        items={HOME_FAQ}
        title="Questions About Our Services"
        highlightWord="Services"
        subtitle="Find answers to common questions about our medical equipment and distribution services"
      />
    </>
  );
}
