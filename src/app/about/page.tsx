import type { Metadata } from "next";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { CompanyStory } from "@/components/sections/about/CompanyStory";
import { MissionVision } from "@/components/sections/about/MissionVision";
import { Timeline } from "@/components/sections/about/Timeline";
import { Infrastructure } from "@/components/sections/about/Infrastructure";
import { Partners } from "@/components/sections/about/Partners";
import { Team } from "@/components/sections/about/Team";
import { Certifications } from "@/components/sections/about/Certifications";
import { AboutCTA } from "@/components/sections/about/AboutCTA";
import { PageFaq } from "@/components/ui/PageFaq";
import { ABOUT_FAQ } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Saltom Medical Equipment Trading LLC — founded in 1998, we are a trusted medical equipment distributor serving hospitals, clinics, and healthcare institutions across the UAE and Middle East.",
  openGraph: {
    title: "About Us | Saltom Medical",
    description:
      "Building healthcare excellence since 1998. Discover our story, partners, infrastructure, and commitment to quality.",
    images: [{ url: "/images/hero/about-hero.jpg", width: 1200, height: 630 }],
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <CompanyStory />
      <MissionVision />
      <Timeline />
      <Infrastructure />
      <Partners />
      <Team />
      <Certifications />
      <PageFaq
        items={ABOUT_FAQ}
        title="Questions About Saltom Medical"
        highlightWord="Saltom Medical"
        subtitle="Learn more about our company, partners, and quality standards"
      />
      <AboutCTA />
    </>
  );
}
