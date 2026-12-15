import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";
import { ContactForm } from "@/sections/contact/ContactForm";

/**
 * Home page inquiry section pairing direct contact details with the reusable ContactForm.
 */
export function InquirySection() {
  return (
    <section className="bg-ivory-dark/60 border-t border-gold/25 py-16 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.25em] text-gold-dark font-medium">
                Site Consultation
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-forest leading-tight">
                Plan your build with us
              </h2>
              <div className="h-px w-16 bg-gold" />
              <p className="text-charcoal-muted text-base leading-relaxed">
                Share your plot location, approximate area, and timeline. Or
                reach out directly during office hours.
              </p>
            </div>

            <div className="border-t border-gold/30 pt-6 space-y-4 text-sm">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-gold-dark font-medium mb-1">
                  Phone
                </p>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="text-base font-medium text-forest hover:text-gold-dark transition-colors"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-gold-dark font-medium mb-1">
                  Email
                </p>
                <a
                  href={siteConfig.contact.emailHref}
                  className="text-base font-medium text-forest hover:text-gold-dark transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-gold-dark font-medium mb-1">
                  Hours
                </p>
                <p className="text-charcoal-muted">{siteConfig.contact.hours}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm idPrefix="home-inquiry" />
          </div>
        </div>
      </Container>
    </section>
  );
}
