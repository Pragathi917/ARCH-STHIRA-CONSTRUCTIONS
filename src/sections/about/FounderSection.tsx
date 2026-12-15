import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

/**
 * Reusable founder story section highlighting Aditya and Vastuva's
 * founder-led boutique approach in Mysore.
 */
export function FounderSection() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] bg-forest-dark blueprint-grid text-ivory p-6 sm:p-8 flex flex-col justify-between border border-gold/30 rounded-xs">
              <span className="self-start text-[11px] uppercase tracking-[0.2em] text-gold border border-gold/35 px-2.5 py-1">
                Placeholder photo
              </span>
              <div className="space-y-1">
                <p className="font-serif text-2xl font-semibold text-ivory">
                  {siteConfig.founder.name}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-gold">
                  {siteConfig.founder.role}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs uppercase tracking-[0.25em] text-gold-dark font-medium">
              {siteConfig.founder.descriptor}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest leading-tight">
              Founder-led execution, from the first site visit to handover.
            </h2>
            <div className="h-px w-16 bg-gold" />
            <p className="text-charcoal-muted text-base leading-relaxed">
              Vastuva Constructions is led by{" "}
              <span className="text-charcoal font-medium">
                {siteConfig.founder.name}
              </span>
              , {siteConfig.founder.role}. As a boutique firm rooted in{" "}
              {siteConfig.location.city}, every residential build, commercial
              space, and interior fit-out receives direct oversight rather than
              being handed off across disconnected contractors.
            </p>
            <p className="text-charcoal-muted text-base leading-relaxed">
              Working across {siteConfig.location.serviceAreas.join(", ")}, we
              keep communication straightforward—helping homeowners, plot
              owners, and commercial investors move from land evaluation through
              construction and interiors with a single accountable team.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
