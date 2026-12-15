import { Container } from "@/components/ui/Container";

const VALUES = [
  {
    title: "Direct Founder Oversight",
    description:
      "Every project stays close to leadership from early feasibility through final walkthrough.",
  },
  {
    title: "Local Roots in Mysore",
    description:
      "Grounded knowledge of Mysore neighbourhoods, plot conditions, and local execution.",
  },
  {
    title: "Single-Point Accountability",
    description:
      "Land advisory, civil construction, and interiors coordinated under one roof.",
  },
  {
    title: "Built for Enduring Value",
    description:
      "Architectural minimalism paired with practical detailing meant to age well.",
  },
];

/**
 * Core operating principles of Vastuva Constructions.
 */
export function ValuesGrid() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="max-w-2xl space-y-3 mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-gold-dark font-medium">
            How We Work
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
            Grounded Principles
          </h2>
          <div className="h-px w-16 bg-gold" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((value) => (
            <div
              key={value.title}
              className="border border-gold/30 bg-ivory p-6 space-y-3 rounded-xs"
            >
              <h3 className="font-serif text-xl font-semibold text-forest">
                {value.title}
              </h3>
              <div className="h-px w-10 bg-gold/60" />
              <p className="text-sm text-charcoal-muted leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
