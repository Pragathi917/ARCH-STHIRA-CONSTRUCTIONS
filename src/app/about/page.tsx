import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { FounderSection } from "@/sections/about/FounderSection";
import { ProcessSteps } from "@/sections/shared/ProcessSteps";
import { ValuesGrid } from "@/sections/about/ValuesGrid";

export const metadata: Metadata = {
  title: "About",
  description:
    "Founder-led boutique real estate and construction firm in Mysore, led by Aditya with a Land to Handover turnkey approach.",
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <PageHeader
        eyebrow="Who We Are"
        title="About Vastuva Constructions"
        description="A founder-led boutique real estate and construction firm with local roots in Mysore."
      />

      <FounderSection />

      <ProcessSteps />

      <ValuesGrid />
    </main>
  );
}
