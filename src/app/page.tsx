import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { HeroSection } from "@/sections/home/HeroSection";
import { TrustStrip } from "@/sections/home/TrustStrip";
import { FeaturedServices } from "@/sections/home/FeaturedServices";
import { ProcessSteps } from "@/sections/shared/ProcessSteps";
import { FeaturedProjects } from "@/sections/home/FeaturedProjects";
import { FounderSection } from "@/sections/about/FounderSection";
import { TestimonialsSection } from "@/sections/home/TestimonialsSection";
import { InquirySection } from "@/sections/home/InquirySection";

export const metadata: Metadata = {
  title: `${siteConfig.nameUpper} | Real Estate, Construction & Interiors in Mysore`,
  description: siteConfig.description,
};

export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />
      <TrustStrip />
      <FeaturedServices />
      <ProcessSteps />
      <FeaturedProjects />
      <FounderSection compact surface="forest" />
      <TestimonialsSection />
      <InquirySection />
    </main>
  );
}
