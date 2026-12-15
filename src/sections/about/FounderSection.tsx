import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";

interface FounderSectionProps {
  compact?: boolean;
  surface?: "ivory" | "forest";
}

/**
 * Reusable founder story section highlighting Aditya and Vastuva's
 * founder-led boutique approach in Mysore.
 */
export function FounderSection({
  compact = false,
  surface = "ivory",
}: FounderSectionProps) {
  const isForest = surface === "forest";

  return (
    <section
      className={`py-16 sm:py-20 ${
        isForest
          ? "bg-forest-dark text-ivory border-y border-gold/25"
          : "bg-ivory text-charcoal"
      }`}
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className={compact ? "lg:col-span-4" : "lg:col-span-5"}>
            <div className="aspect-[4/5] bg-forest-dark blueprint-grid text-ivory p-6 sm:p-8 flex flex-col justify-between border border-gold/35 rounded-xs">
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

          <div className={`${compact ? "lg:col-span-8" : "lg:col-span-7"} space-y-5`}>
            <p
              className={`text-xs uppercase tracking-[0.25em] font-medium ${
                isForest ? "text-gold" : "text-gold-dark"
              }`}
            >
              {siteConfig.founder.descriptor}
            </p>
            <h2
              className={`font-serif text-3xl sm:text-4xl font-semibold leading-tight ${
                isForest ? "text-ivory" : "text-forest"
              }`}
            >
              Founder-led execution, from the first site visit to handover.
            </h2>
            <div className="h-px w-16 bg-gold" />
            <p
              className={`text-base leading-relaxed ${
                isForest ? "text-ivory/80" : "text-charcoal-muted"
              }`}
            >
              Vastuva Constructions is led by{" "}
              <span className={`font-medium ${isForest ? "text-ivory" : "text-charcoal"}`}>
                {siteConfig.founder.name}
              </span>
              , {siteConfig.founder.role}. As a boutique firm rooted in{" "}
              {siteConfig.location.city}, every residential build, commercial
              space, and interior fit-out receives direct oversight rather than
              being handed off across disconnected contractors.
            </p>

            {compact ? (
              <div className="pt-2">
                <Button href="/about" variant="outlined" className={isForest ? "text-ivory" : "text-forest"}>
                  About Vastuva Constructions
                </Button>
              </div>
            ) : (
              <p
                className={`text-base leading-relaxed ${
                  isForest ? "text-ivory/80" : "text-charcoal-muted"
                }`}
              >
                Working across {siteConfig.location.serviceAreas.join(", ")}, we
                keep communication straightforward—helping homeowners, plot
                owners, and commercial investors move from land evaluation
                through construction and interiors with a single accountable
                team.
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
