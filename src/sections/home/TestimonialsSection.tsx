import { Container } from "@/components/ui/Container";
import { testimonials } from "@/data/testimonials";

// TODO: Remove this section or replace placeholder data in src/data/testimonials.ts before launch.

/**
 * Displays the three placeholder testimonial slots from src/data/testimonials.ts.
 */
export function TestimonialsSection() {
  return (
    <section className="bg-ivory py-16 sm:py-24">
      <Container>
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-xs uppercase tracking-[0.25em] text-gold-dark font-medium">
            Client Feedback
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
            Testimonials
          </h2>
          <div className="h-px w-16 bg-gold" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((item) => (
            <figure
              key={item.id}
              className="border border-gold/30 bg-ivory p-6 sm:p-7 flex flex-col justify-between gap-6 rounded-xs"
            >
              <blockquote className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="border-t border-gold/25 pt-4 space-y-0.5">
                <p className="font-serif text-lg font-semibold text-forest">
                  {item.author}
                </p>
                <p className="text-xs uppercase tracking-[0.15em] text-charcoal-muted">
                  {item.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
