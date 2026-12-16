import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { getFeaturedProjects } from "@/lib/projects";

/**
 * Displays three featured projects on the Home page via the project data access layer.
 */
export async function ExperienceHighlights() {
  const featured = await getFeaturedProjects(3);

  return (
    <section className="bg-ivory py-12 sm:py-16">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs uppercase tracking-[0.25em] text-gold-dark font-medium">
              Selected Work
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
              Featured Experience
            </h2>
            <div className="h-px w-16 bg-gold" />
          </div>
          <Button
            href="/process-experience#experience"
            variant="outlined"
            className="text-forest self-start"
          >
            See our experience
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} headingLevel="h3" />
          ))}
        </div>
      </Container>
    </section>
  );
}
