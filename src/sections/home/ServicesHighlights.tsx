import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { services } from "@/data/services";

const SERVICE_ICONS: Record<string, ReactNode> = {
  residential: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M3 11 12 4l9 7" />
      <path d="M5 10v10h14V10" />
    </svg>
  ),
  commercial: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" />
      <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" />
    </svg>
  ),
  interiors: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" />
      <path d="M9 5v14M3 12h6" />
    </svg>
  ),
  renovation: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M4 20h16" />
      <path d="M6 16l9-9 3 3-9 9H6v-3Z" />
    </svg>
  ),
  "real-estate": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <polygon points="3 7 9 4 15 7 21 4 21 17 15 20 9 17 3 20" />
      <path d="M9 4v13M15 7v13" />
    </svg>
  ),
  compound: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M2 20h20" />
      <rect x="4" y="7" width="3" height="13" />
      <rect x="17" y="7" width="3" height="13" />
      <path d="M7 10h10M7 14h10" />
    </svg>
  ),
};

/**
 * Compact 6-service overview on the Home page linking to /services#<id>.
 * Balanced grid: 1 column mobile, 2 columns sm, 3x2 grid from lg.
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => (
            <Link
              key={service.id}
              href={`/services#${service.id}`}
              className="group border border-gold/30 bg-forest/40 hover:bg-forest/70 hover:border-gold lg:hover:-translate-y-1 lg:hover:shadow-[0_12px_28px_-12px_rgba(201,169,110,0.35)] motion-reduce:hover:translate-y-0 p-5 sm:p-6 flex flex-col gap-3 rounded-xs transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span className="text-gold">{SERVICE_ICONS[service.id]}</span>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ivory group-hover:text-gold transition-colors">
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
