import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy (Draft)",
  description:
    "Draft privacy notice explaining what information the Arch Sthira enquiry form collects and how to contact us.",
  openGraph: {
    title: `Privacy Policy (Draft) | ${siteConfig.nameUpper}`,
    description:
      "Draft privacy notice explaining what information the Arch Sthira enquiry form collects and how to contact us.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Privacy Policy (Draft) | ${siteConfig.nameUpper}`,
    description:
      "Draft privacy notice explaining what information the Arch Sthira enquiry form collects and how to contact us.",
  },
};

export default function PrivacyPage() {
  return (
    <main className="flex-1">
      <PageHeader
        eyebrow="Draft for Review"
        title="Privacy Policy (Draft)"
        description="Plain-language summary of how enquiry details submitted on this website are handled. Marked as a draft for client review before launch."
      />

      <section className="py-14 sm:py-20">
        <Container className="max-w-3xl space-y-8 text-base text-charcoal-muted leading-relaxed">
          <div className="border border-gold/40 bg-ivory-dark/50 p-4 rounded-xs text-sm text-forest font-medium">
            DRAFT NOTICE: This page is a draft prepared for client review and
            final approval prior to launch.
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
              1. Information We Collect
            </h2>
            <p>
              When you submit the enquiry form on our Contact page, we collect
              only the details you enter:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Name</li>
              <li>Phone number</li>
              <li>Requirement type</li>
              <li>Plot or site location</li>
              <li>Approximate area</li>
              <li>Expected timeline</li>
              <li>Optional message</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
              2. How Your Details Are Used
            </h2>
            <p>
              Your enquiry is sent directly by email to{" "}
              <span className="font-medium text-charcoal">
                {siteConfig.nameUpper}
              </span>{" "}
              using an email delivery service so our team can respond to your
              request for a site consultation or quote.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
              3. How to Contact Us
            </h2>
            <p>
              If you have questions about an enquiry you submitted or would like
              your details updated or removed, please email us at{" "}
              <a
                href={siteConfig.contact.emailHref}
                className="min-h-11 inline-flex items-center text-forest underline underline-offset-4 hover:text-gold-dark"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>
        </Container>
      </section>
    </main>
  );
}
