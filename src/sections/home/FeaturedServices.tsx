import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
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
};

/**
 * Five core services from src/data/services.ts on a dark forest-green band.
 */
export function FeaturedServices() {
  return (
    <section className="bg-forest-dark text-ivory py-16 sm:py-24 border-b border-gold/25">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium">
              Capabilities
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold">
              Services Built for Enduring Value
            </h2>
            <div className="h-px w-16 bg-gold" />
          </div>
          <Button href="/services" variant="outlined" className="text-ivory self-start">
            Explore All Services
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.id}
              href="/services"
              className="group border border-gold/30 bg-forest/40 hover:bg-forest/70 hover:border-gold p-6 sm:p-7 flex flex-col gap-4 rounded-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span className="text-gold">{SERVICE_ICONS[service.id]}</span>
              <h3 className="font-serif text-2xl font-semibold text-ivory group-hover:text-gold transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-ivory/75 leading-relaxed">
                {service.summary}
              </p>
              <span className="mt-auto pt-3 border-t border-gold/20 text-xs uppercase tracking-[0.18em] text-gold">
                View Scope →
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
