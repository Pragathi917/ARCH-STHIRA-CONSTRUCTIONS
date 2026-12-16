import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { services } from "@/data/services";

/**
 * Compact 5-service overview row/grid on the Home page linking to /services.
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
            className="text-xs uppercase tracking-[0.2em] text-gold hover:text-gold-light transition-colors self-start sm:self-auto"
          >
            All Services →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {services.map((service) => (
            <Link
              key={service.id}
              href="/services"
              className="group border border-gold/30 bg-forest/40 hover:bg-forest/70 hover:border-gold p-5 flex flex-col gap-2.5 rounded-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <h3 className="font-serif text-xl font-semibold text-ivory group-hover:text-gold transition-colors">
                {service.title}
              </h3>
              <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed line-clamp-2">
                {service.summary}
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
