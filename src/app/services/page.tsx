import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Residential construction, commercial development, interiors, renovation, and real estate advisory in Mysore.",
};

export default function ServicesPage() {
  return (
    <main className="flex-1 pt-28 pb-16">
      <Container className="space-y-4">
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-forest">
          Services
        </h1>
        <p className="text-charcoal-muted max-w-2xl">
          Land-to-handover residential, commercial, interiors, renovation, and
          real estate advisory services in Mysore.
        </p>
      </Container>
    </main>
  );
}
