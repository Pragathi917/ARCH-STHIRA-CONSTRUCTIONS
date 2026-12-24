import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/sections/contact/ContactForm";
import { ContactDetails } from "@/sections/contact/ContactDetails";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a quote or site consultation with Arch Sthira in Mysore and Mandya. Call us or send your project details.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | ARCH STHIRA",
    description:
      "Request a quote or site consultation with Arch Sthira in Mysore and Mandya. Call us or send your project details.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | ARCH STHIRA",
    description:
      "Request a quote or site consultation with Arch Sthira in Mysore and Mandya. Call us or send your project details.",
  },
};

export default function ContactPage() {
  return (
    <main className="flex-1">
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact & Site Consultation"
        description="Share your plot location, approximate area, and requirement type to schedule a consultation in Mysore or Mandya."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-7">
              <ContactForm idPrefix="contact-page" />
            </div>
            <div className="lg:col-span-5">
              <ContactDetails />
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
