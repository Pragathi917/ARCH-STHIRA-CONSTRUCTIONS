import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { HeroSection } from "@/sections/home/HeroSection";
import { TrustStrip } from "@/sections/home/TrustStrip";
import { ServicesHighlights } from "@/sections/home/ServicesHighlights";
import { ExperienceHighlights } from "@/sections/home/ExperienceHighlights";
import { CtaBand } from "@/sections/home/CtaBand";

export const metadata: Metadata = {
  title: `${siteConfig.nameUpper} | Real Estate & Construction in Mysore & Mandya`,
  description: siteConfig.description,
  alternates: {
    canonical: `${siteConfig.siteUrl}/`,
  },
  openGraph: {
    title: `${siteConfig.nameUpper} | Real Estate & Construction in Mysore & Mandya`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.nameUpper} | Real Estate & Construction in Mysore & Mandya`,
    description: siteConfig.description,
  },
};

export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />
      <TrustStrip />
      <ServicesHighlights />
      <ExperienceHighlights />
      <CtaBand />
    </main>
  );
}
