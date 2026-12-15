import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { projects } from "@/data/projects";

/**
 * Displays the first three featured projects on the Home page with
 * the same card styling used on /projects.
 */
export function FeaturedProjects() {
  const featured = projects.slice(0, 3);

  return (
    <section className="bg-ivory py-16 sm:py-24">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-[0.25em] text-gold-dark font-medium">
              Selected Work
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-forest">
              Featured Projects
            </h2>
            <div className="h-px w-16 bg-gold" />
          </div>
          <Button href="/projects" variant="outlined" className="text-forest self-start">
            View all projects
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featured.map((project) => (
            <article
              key={project.id}
              className="border border-gold/30 bg-ivory flex flex-col rounded-xs overflow-hidden"
            >
              {project.image ? (
                <div className="aspect-[16/10] bg-forest-dark overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="aspect-[16/10] bg-forest-dark blueprint-grid text-ivory p-6 flex flex-col justify-between border-b border-gold/25">
                  <span className="self-start text-[11px] uppercase tracking-[0.2em] text-gold/90 border border-gold/35 px-2.5 py-1">
                    Placeholder image
                  </span>
                  <p className="font-serif text-2xl font-semibold text-ivory leading-snug">
                    {project.title}
                  </p>
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="uppercase tracking-[0.18em] text-gold-dark font-medium">
                    {project.category}
                  </span>
                  <span className="text-charcoal-muted border border-gold/30 px-2 py-0.5">
                    Placeholder details
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-forest">
                  {project.title}
                </h3>

                <p className="text-xs uppercase tracking-[0.15em] text-charcoal-muted">
                  {project.location}
                </p>

                <p className="text-sm text-charcoal-muted leading-relaxed mt-auto pt-2 border-t border-gold/20">
                  {project.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
