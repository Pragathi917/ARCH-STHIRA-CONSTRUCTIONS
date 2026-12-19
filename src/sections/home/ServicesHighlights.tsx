import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { services } from "@/data/services";

/**
 * Compact 5-service overview on the Home page linking to /services#<id>.
 * Five in a row from xl, centered wrapping below xl with no empty cells.
 */
export function ServicesHighlights() {
  return (
    <section className="bg-forest-dark text-ivory py-12 sm:py-16 border-b border-gold/25">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium">
              Capabilities
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
              Services Built for Enduring Value
            </h2>
          </div>
          <Link
            href="/services"
            className="min-h-11 inline-flex items-center text-xs uppercase tracking-[0.2em] text-gold hover:text-gold-light transition-colors self-start sm:self-auto"
          >
            All Services →
          </Link>
        </div>

        <div className="flex flex-wrap justify-center gap-4 xl:grid xl:grid-cols-5">
          {services.map((service) => (
            <Link
              key={service.id}
              href={`/services#${service.id}`}
              className="group w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)] xl:w-auto border border-gold/30 bg-forest/40 hover:bg-forest/70 hover:border-gold lg:hover:-translate-y-1 lg:hover:shadow-[0_12px_28px_-12px_rgba(201,169,110,0.35)] motion-reduce:hover:translate-y-0 p-5 flex flex-col gap-2.5 rounded-xs transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <h3 className="font-serif text-xl font-semibold text-ivory group-hover:text-gold transition-colors">
                {service.title}
              </h3>
              <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
                {service.shortSummary}
              </p>
              <span className="mt-auto pt-2 text-[11px] uppercase tracking-[0.18em] text-gold">
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
