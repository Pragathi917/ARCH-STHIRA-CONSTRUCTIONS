"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectLightbox } from "@/components/ui/ProjectLightbox";
import type { Project, ProjectCategory } from "@/lib/projects";

type FilterValue = "All" | ProjectCategory;

const INITIAL_PAGE_SIZE = 9;

interface ProjectFilterGridProps {
  id?: string;
  projects: Project[];
  categories: readonly ProjectCategory[];
}

/**
 * Interactive category filter, responsive bento/card grid (1 col mobile, 2 md, 3 xl),
 * client-side "Show more" pagination, and accessible project lightbox.
 */
export function ProjectFilterGrid({
  id,
  projects,
  categories,
}: ProjectFilterGridProps) {
  const [selected, setSelected] = useState<FilterValue>("All");
  const [visibleCount, setVisibleCount] = useState(INITIAL_PAGE_SIZE);
  const [lightboxState, setLightboxState] = useState<{
    project: Project;
    triggerEl: HTMLElement | null;
  } | null>(null);

  const filterOptions: FilterValue[] = ["All", ...categories];

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((project) => project.category === selected);

  const visibleProjects = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;
  const hasBentoFeature =
    visibleProjects.length >= 3 && Boolean(visibleProjects[0]?.featured);

  return (
    <section id={id} className="scroll-mt-20 sm:scroll-mt-24 py-16 sm:py-20">
      <Container>
        <div className="max-w-2xl space-y-3 mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-gold-dark font-medium">
            Selected Work
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
            Our Experience
          </h2>
          <div className="h-px w-16 bg-gold" />
          <p className="text-charcoal-muted text-sm sm:text-base">
            Representative residential, commercial, interior, and renovation
            work across Mysore and Mandya. Click any project to inspect photos
            and details.
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="border border-gold/30 bg-ivory-dark/40 p-8 sm:p-10 rounded-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-charcoal-muted text-sm sm:text-base">
              New projects are being added. Contact us to see our work
            </p>
            <Button href="/contact" variant="gold" className="self-start shrink-0">
              Contact Us
            </Button>
          </div>
        ) : (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-gold/25">
              <div
                role="group"
                aria-label="Filter projects by category"
                className="flex flex-wrap gap-2.5"
              >
                {filterOptions.map((category) => {
                  const active = selected === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setSelected(category);
                        setVisibleCount(INITIAL_PAGE_SIZE);
                      }}
                      aria-pressed={active}
                      className={`min-h-11 px-4 py-2 text-sm tracking-wide rounded-xs border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                        active
                          ? "bg-forest text-ivory border-forest font-medium"
                          : "bg-ivory text-charcoal border-gold/40 hover:border-forest hover:text-forest"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <p aria-live="polite" className="text-sm text-charcoal-muted">
                Showing {visibleProjects.length} of {filtered.length}{" "}
                {filtered.length === 1 ? "project" : "projects"}
                {selected !== "All" ? ` in ${selected}` : ""}
              </p>
            </div>

            {filtered.length === 0 ? (
              <div className="mt-10 border border-gold/30 bg-ivory-dark/40 p-8 sm:p-10 rounded-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-charcoal-muted text-sm sm:text-base">
                  New projects are being added. Contact us to see our work
                </p>
                <Button href="/contact" variant="gold" className="self-start shrink-0">
                  Contact Us
                </Button>
              </div>
            ) : (
              <>
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
                  {visibleProjects.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      headingLevel="h3"
                      featuredBento={hasBentoFeature && index === 0}
                      onSelect={(selectedProject, triggerEl) =>
                        setLightboxState({ project: selectedProject, triggerEl })
                      }
                    />
                  ))}
                </div>

                {hasMore && (
                  <div className="mt-10 flex justify-center">
                    <Button
                      type="button"
                      variant="outlined"
                      onClick={() =>
                        setVisibleCount((prev) => prev + INITIAL_PAGE_SIZE)
                      }
                      className="text-forest"
                    >
                      Show more
                    </Button>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </Container>

      {lightboxState && (
        <ProjectLightbox
          project={lightboxState.project}
          returnFocusTo={lightboxState.triggerEl}
          onClose={() => setLightboxState(null)}
        />
      )}
    </section>
  );
}
