"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import type { Project } from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
  headingLevel?: "h2" | "h3";
  featuredBento?: boolean;
  onSelect?: (project: Project, triggerEl: HTMLElement) => void;
}

/**
 * Reusable project card with 4:3 crop, lazy-loaded next/image + blur placeholder,
 * styled placeholder tile when no image exists, and subtle desktop-only 3D hover tilt.
 */
export function ProjectCard({
  project,
  headingLevel = "h3",
  featuredBento = false,
  onSelect,
}: ProjectCardProps) {
  const Heading = headingLevel;
  const canTiltRef = useRef(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    canTiltRef.current = fine && !reduced;
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!canTiltRef.current || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    // Subtle max 4deg tilt
    const ry = (nx - 0.5) * 8;
    const rx = (0.5 - ny) * 8;
    setTilt({ rx, ry, active: true });
  };

  const handlePointerLeave = () => {
    if (tilt.active) {
      setTilt({ rx: 0, ry: 0, active: false });
    }
  };

  const imageSizes = featuredBento
    ? "(max-width: 768px) 100vw, (max-width: 1280px) 100vw, 66vw"
    : "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw";

  const cardInner = (
    <>
      {project.coverImage ? (
        <div
          className={`bg-forest-dark overflow-hidden ${
            featuredBento ? "aspect-[4/3] xl:aspect-[16/9]" : "aspect-[4/3]"
          }`}
        >
          <Image
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            width={project.coverImage.width}
            height={project.coverImage.height}
            loading="lazy"
            sizes={imageSizes}
            placeholder={project.coverImage.blurDataURL ? "blur" : undefined}
            blurDataURL={project.coverImage.blurDataURL}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
      ) : (
        <div
          className={`bg-forest-dark blueprint-grid text-ivory p-6 flex flex-col justify-between border-b border-gold/25 ${
            featuredBento ? "aspect-[4/3] xl:aspect-[16/9]" : "aspect-[4/3]"
          }`}
        >
          <span className="self-start text-[11px] uppercase tracking-[0.2em] text-gold/90 border border-gold/35 px-2.5 py-1">
            Placeholder image
          </span>
          <p className="font-serif text-2xl font-semibold text-ivory leading-snug">
            {project.title}
          </p>
        </div>
      )}

      <div className="p-6 flex-1 flex flex-col gap-3 text-left">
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

        <Heading className="font-serif text-2xl font-semibold text-forest group-hover:text-gold-dark transition-colors">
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
    </>
  );

  const tiltStyle = {
    transform: `perspective(1000px) rotateX(${tilt.rx.toFixed(
      2
    )}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
    transition: tilt.active
      ? "transform 80ms ease-out"
      : "transform 300ms ease-out",
  };

  return (
    <article
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={tiltStyle}
      className={`group border border-gold/30 bg-ivory flex flex-col rounded-xs overflow-hidden hover:border-gold transition-colors ${
        featuredBento ? "md:col-span-2 xl:col-span-2" : ""
      }`}
    >
      {onSelect ? (
        <button
          type="button"
          onClick={(event) => onSelect(project, event.currentTarget)}
          aria-label={`View ${project.title} details and photos`}
          className="flex-1 flex flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {cardInner}
        </button>
      ) : (
        cardInner
      )}
    </article>
  );
}
