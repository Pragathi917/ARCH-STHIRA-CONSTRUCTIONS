"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import {
  PROJECT_CATEGORIES,
  projects,
  type ProjectCategory,
} from "@/data/projects";

type FilterValue = "All" | ProjectCategory;

const FILTER_OPTIONS: FilterValue[] = ["All", ...PROJECT_CATEGORIES];

/**
 * Interactive category filter and responsive project card grid.
 */
export function ProjectFilterGrid() {
  const [selected, setSelected] = useState<FilterValue>("All");

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((project) => project.category === selected);

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-gold/25">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2.5"
          >
            {FILTER_OPTIONS.map((category) => {
              const active = selected === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelected(category)}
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

          <p
            aria-live="polite"
            className="text-sm text-charcoal-muted"
          >
            Showing {filtered.length}{" "}
            {filtered.length === 1 ? "project" : "projects"}
            {selected !== "All" ? ` in ${selected}` : ""}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filtered.map((project) => (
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

                <h2 className="font-serif text-2xl font-semibold text-forest">
                  {project.title}
                </h2>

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
