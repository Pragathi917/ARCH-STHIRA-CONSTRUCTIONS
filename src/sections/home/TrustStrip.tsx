import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

const TRUST_ICONS: Record<string, ReactNode> = {
  "transparent-documentation": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <path d="M14 3v6h6" />
      <path d="M8 13h8M8 17h5" />
    </svg>
  ),
  "local-roots": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2" />
    </svg>
  ),
  "land-to-handover": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M3 10.5 12 4l9 6.5" />
      <path d="M5 9.5V20h14V9.5" />
      <path d="M10 20v-6h4v6" />
    </svg>
  ),
  "hands-on-leadership": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M9 11l3 3 6-6" />
      <rect x="4" y="4" width="16" height="16" />
    </svg>
  ),
};

/**
 * Four factual trust points from siteConfig separated by thin gold dividers.
 */
export function TrustStrip() {
  return (
    <section
      aria-label={`Why ${siteConfig.name}`}
      className="bg-ivory border-b border-gold/30 py-8 sm:py-10"
    >
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-gold/30">
          {siteConfig.trustPoints.map((point) => (
            <div
              key={point.id}
              className="py-5 sm:p-5 lg:px-6 first:pt-0 lg:first:pl-0 last:pb-0 lg:last:pr-0 flex flex-col gap-2.5"
            >
              <span className="text-gold-dark">
                {TRUST_ICONS[point.id]}
              </span>
              <h2 className="font-serif text-xl font-semibold text-forest">
                {point.title}
              </h2>
              <p className="text-sm text-charcoal-muted leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
