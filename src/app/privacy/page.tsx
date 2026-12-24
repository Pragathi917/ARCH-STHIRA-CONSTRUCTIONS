import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for ARCH STHIRA explaining how enquiry details submitted through our website are collected and used.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: `Privacy Policy | ${siteConfig.nameUpper}`,
    description:
      "Privacy Policy for ARCH STHIRA explaining how enquiry details submitted through our website are collected and used.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Privacy Policy | ${siteConfig.nameUpper}`,
    description:
      "Privacy Policy for ARCH STHIRA explaining how enquiry details submitted through our website are collected and used.",
  },
};

export default function PrivacyPage() {
  return (
    <main className="flex-1">
      <PageHeader
        eyebrow={siteConfig.nameUpper}
        title="Privacy Policy"
        description="Last Updated: 19 December 2026"
      />

      <section className="py-14 sm:py-20">
        <Container>
          <div className="max-w-[70ch] space-y-8 text-base text-charcoal-muted leading-relaxed">
            <p>
              At ARCH STHIRA, we respect your privacy and are committed to
              protecting the personal information you share with us through our
              website.
            </p>

            <div className="space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
                1. Information We Collect
              </h2>
              <p>
                When you submit an enquiry through the Contact page of our
                website, we may collect the following information:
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
              <p>
                We collect only the information you voluntarily provide through
                the enquiry form.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
                2. How We Use Your Information
              </h2>
              <p>The information you provide is used solely to:</p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Understand your construction or development requirements.</li>
                <li>Respond to your enquiry.</li>
                <li>Arrange a site consultation, where applicable.</li>
                <li>Provide project-related information or quotations.</li>
                <li>Communicate with you regarding your request.</li>
              </ul>
              <p>
                Your enquiry details are sent to ARCH STHIRA through an email
                delivery service to help our team receive and respond to your
                request.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
                3. Sharing of Information
              </h2>
              <p>
                ARCH STHIRA does not sell or rent your personal information to
                third parties.
              </p>
              <p>
                Your information may be processed by service providers involved
                in operating our website and delivering enquiry emails, strictly
                for the purpose of providing these services.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
                4. Data Security and Retention
              </h2>
              <p>
                We take reasonable measures to protect the information submitted
                through our website against unauthorized access, misuse, or
                disclosure.
              </p>
              <p>
                We retain enquiry information only for as long as reasonably
                necessary to respond to your request, maintain relevant business
                records, or meet applicable legal obligations.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
                5. Your Privacy Rights
              </h2>
              <p>You may contact us to:</p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>
                  Request details about the personal information you have
                  shared.
                </li>
                <li>Request correction of inaccurate information.</li>
                <li>
                  Request deletion of your enquiry details, subject to
                  applicable legal requirements.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
                6. Third-Party Services
              </h2>
              <p>
                Our website may use third-party services to support its
                operation, including website hosting and email delivery. These
                providers may process limited information as necessary to
                perform their services and are subject to their respective
                privacy policies.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
                7. Changes to This Privacy Policy
              </h2>
              <p>
                ARCH STHIRA may update this Privacy Policy from time to time to
                reflect changes in our website, services, or applicable legal
                requirements. Any updates will be published on this page with a
                revised date.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
                8. Contact Us
              </h2>
              <p>
                If you have questions about this Privacy Policy, or wish to
                access, update, or request deletion of information you have
                submitted, please contact us:
              </p>
              <p className="text-charcoal">
                ARCH STHIRA
                <br />
                Email:{" "}
                <a
                  href={siteConfig.contact.emailHref}
                  className="min-h-11 inline-flex items-center text-forest underline underline-offset-4 hover:text-gold-dark"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
