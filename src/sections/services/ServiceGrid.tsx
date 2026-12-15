import { Container } from "@/components/ui/Container";
import { services } from "@/data/services";

/**
 * Responsive grid of the five core Vastuva Constructions services.
 */
export function ServiceGrid() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="border border-gold/30 bg-ivory p-6 sm:p-8 flex flex-col gap-5 rounded-xs"
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-gold/25 pb-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
                  {service.title}
                </h2>
                <span className="font-serif text-lg text-gold-dark shrink-0">
                  0{index + 1}
                </span>
              </div>

              <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
                {service.summary}
              </p>

              <div className="mt-auto pt-2">
                <h3 className="text-xs uppercase tracking-[0.2em] text-forest font-medium mb-3">
                  Scope &amp; Deliverables
                </h3>
                <ul className="space-y-2 text-sm text-charcoal">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold-dark"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
