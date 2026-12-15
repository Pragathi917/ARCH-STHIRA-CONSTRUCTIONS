import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "About",
  description:
    "Founder-led boutique real estate and construction firm rooted in Mysore.",
};

export default function AboutPage() {
  return (
    <main className="flex-1 pt-28 pb-16">
      <Container className="space-y-4">
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-forest">
          About Vastuva Constructions
        </h1>
        <p className="text-charcoal-muted max-w-2xl">
          Founder-led by Aditya with local roots in Mysore, delivering
          end-to-end real estate and construction.
        </p>
      </Container>
    </main>
  );
}
