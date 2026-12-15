import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "@/sections/home/HeroVisual";

/**
 * Full-bleed dark forest-green hero sitting beneath the transparent fixed header.
 */
export function HeroSection() {
  return (
    <section className="relative bg-forest-dark blueprint-grid text-ivory min-h-[100svh] flex flex-col justify-between pt-24 pb-10 sm:pt-28 sm:pb-12 border-b border-gold/25">
      <Container className="flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center py-6 sm:py-10">
          <div className="lg:col-span-6 space-y-6 animate-fade-up">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium">
              Mysore, Karnataka
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold leading-[1.08]">
              From Land to Handover.
            </h1>
            <div className="h-px w-20 bg-gold/75" />
            <p className="text-ivory/80 text-base sm:text-lg max-w-xl leading-relaxed">
              Turnkey homes, commercial spaces and interiors, built in Mysore
              with direct founder oversight.
            </p>
            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <Button href="/contact" variant="gold">
                Request Site Consultation
              </Button>
              <Button
                href="/projects"
                variant="outlined"
                className="text-ivory"
              >
                View Projects
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 animate-fade-up">
            <HeroVisual />
          </div>
        </div>
      </Container>

      <Container className="hidden lg:flex items-center justify-between pt-4 text-xs uppercase tracking-[0.25em] text-gold/80">
        <span>Scroll</span>
        <span className="h-px flex-1 mx-6 bg-gold/25" aria-hidden="true" />
        <span>Vastuva Constructions</span>
      </Container>
    </section>
  );
}
