import Image from "next/image";
import type { Project } from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
  headingLevel?: "h2" | "h3";
}

/**
 * Reusable project card rendering next/image when coverImage is provided,
 * or the styled placeholder tile otherwise.
 */
export function ProjectCard({ project, headingLevel = "h3" }: ProjectCardProps) {
  const Heading = headingLevel;

  return (
    <article className="border border-gold/30 bg-ivory flex flex-col rounded-xs overflow-hidden">
      {project.coverImage ? (
        <div className="aspect-[16/10] bg-forest-dark overflow-hidden">
          <Image
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            width={project.coverImage.width}
            height={project.coverImage.height}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            placeholder={project.coverImage.blurDataURL ? "blur" : undefined}
            blurDataURL={project.coverImage.blurDataURL}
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
            {project.status === "Placeholder" || !project.status
              ? "Placeholder details"
              : project.status}
          </span>
        </div>

        <Heading className="font-serif text-2xl font-semibold text-forest">
          {project.title}
        </Heading>

        <p className="text-xs uppercase tracking-[0.15em] text-charcoal-muted">
          {project.location}
          {project.year ? ` · ${project.year}` : ""}
        </p>

        <p className="text-sm text-charcoal-muted leading-relaxed mt-auto pt-2 border-t border-gold/20">
          {project.summary}
        </p>
      </div>
    </article>
  );
}
