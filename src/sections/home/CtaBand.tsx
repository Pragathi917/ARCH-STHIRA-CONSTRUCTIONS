import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";

/**
 * Closing CTA band for the Home page with consultation and call actions.
 */
export function CtaBand() {
  return (
    <section className="bg-forest-dark text-ivory py-14 sm:py-16 border-t border-gold/25">
      <Container className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium">
            Site Consultation
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
            Planning a build or interior fit-out in Mysore?
          </h2>
        </div>
        <div className="flex flex-col sm:flex-row gap-3.5 shrink-0">
          <Button href="/contact" variant="gold">
            Request Site Consultation
          </Button>
          <Button
            href={siteConfig.contact.phoneHref}
            variant="outlined"
            className="text-ivory"
          >
            Call
          </Button>
        </div>
      </Container>
    </section>
  );
}
