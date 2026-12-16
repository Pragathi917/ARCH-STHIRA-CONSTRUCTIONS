import { Container } from "@/components/ui/Container";
import { PROCESS_STEPS } from "@/data/services";

interface ProcessStepsProps {
  id?: string;
  eyebrow?: string;
  heading?: string;
  intro?: string;
}

/**
 * Reusable 5-step "Land to Handover" process timeline.
 */
export function ProcessSteps({
  id,
  eyebrow = "Our Process",
  heading = "Land to Handover",
  intro = "A clear, single-point workflow from initial site evaluation to final key handover.",
}: ProcessStepsProps) {
  return (
    <section
      id={id}
      className="scroll-mt-20 sm:scroll-mt-24 py-16 sm:py-20 bg-ivory-dark/60 border-y border-gold/25"
    >
      <Container>
        <div className="max-w-2xl space-y-3 mb-10 sm:mb-12">
          <p className="text-xs uppercase tracking-[0.25em] text-gold-dark font-medium">
            {eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
            {heading}
          </h2>
          <div className="h-px w-16 bg-gold" />
          <p className="text-charcoal-muted text-sm sm:text-base">{intro}</p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {PROCESS_STEPS.map((item) => (
            <li
              key={item.step}
              className="bg-ivory border border-gold/30 p-6 flex flex-col gap-3 rounded-xs"
            >
              <span className="font-serif text-2xl font-semibold text-gold-dark">
                {item.step}
              </span>
              <div className="h-px w-full bg-gold/25" />
              <h3 className="font-serif text-xl font-semibold text-forest">
                {item.title}
              </h3>
              <p className="text-sm text-charcoal-muted leading-relaxed">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
