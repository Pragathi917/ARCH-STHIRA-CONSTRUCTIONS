import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a quote or site consultation with Vastuva Constructions in Mysore.",
};

export default function ContactPage() {
  return (
    <main className="flex-1 pt-28 pb-16">
      <Container className="space-y-4">
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-forest">
          Contact Us
        </h1>
        <p className="text-charcoal-muted max-w-2xl">
          Reach out to schedule a site consultation or request a project quote
          in Mysore.
        </p>
      </Container>
    </main>
  );
}
