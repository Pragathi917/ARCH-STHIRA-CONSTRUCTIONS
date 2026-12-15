import { Container } from "@/components/ui/Container";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

/**
 * Editorial dark forest-green page header banner for inner routes.
 */
export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="bg-forest-dark blueprint-grid text-ivory pt-28 pb-14 sm:pt-32 sm:pb-16 border-b border-gold/25">
      <Container>
        <div className="max-w-3xl space-y-4">
          <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium">
            {eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
            {title}
          </h1>
          <div className="h-px w-20 bg-gold/70" />
          <p className="text-ivory/80 text-base sm:text-lg leading-relaxed">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
}
