import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ServiceExplorer } from "@/sections/services/ServiceExplorer";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Residential construction, commercial development, interiors, renovation & civil contracting, and real estate & land advisory in Mysore and Mandya.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services | ARCH STHIRA",
    description:
      "Residential construction, commercial development, interiors, renovation & civil contracting, and real estate & land advisory in Mysore and Mandya.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | ARCH STHIRA",
    description:
      "Residential construction, commercial development, interiors, renovation & civil contracting, and real estate & land advisory in Mysore and Mandya.",
  },
};

export default function ServicesPage() {
  return (
    <main className="flex-1">
      <PageHeader
        eyebrow="What We Build"
        title="Services"
        description="Turnkey residential, commercial, interiors, renovation, and land advisory services delivered across Mysore and Mandya."
      />

      <ServiceExplorer />

      <section className="py-16 sm:py-20 bg-forest-dark text-ivory">
        <Container className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs uppercase tracking-[0.25em] text-gold">
              Start Your Project
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
              Planning a build or interior fit-out in Mysore or Mandya?
            </h2>
            <p className="text-sm sm:text-base text-ivory/75">
              Share your plot location, approximate area, and timeline for a
              site consultation.
            </p>
          </div>
          <Button href="/contact" variant="gold" className="shrink-0">
            Request a Quote
          </Button>
        </Container>
      </section>
    </main>
  );
}
