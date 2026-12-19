"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { Project, ProjectImage } from "@/lib/projects";
import { Button } from "@/components/ui/Button";

interface ProjectLightboxProps {
  project: Project;
  returnFocusTo: HTMLElement | null;
  onClose: () => void;
}

/**
 * Accessible project detail & gallery lightbox modal.
 * Supports keyboard navigation (Escape, Left/Right arrows, Tab focus trap),
 * touch swipe, adjacent image preloading, and placeholder fallback.
 */
export function ProjectLightbox({
  project,
  returnFocusTo,
  onClose,
}: ProjectLightboxProps) {
  const slides = useMemo<ProjectImage[]>(() => {
    const list: ProjectImage[] = [];
    if (project.coverImage) list.push(project.coverImage);
    if (project.gallery?.length) list.push(...project.gallery);
    return list;
  }, [project]);

  const [activeIndex, setActiveIndex] = useState(0);
  const portalWrapperRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  const hasMultiple = slides.length > 1;
  const activeSlide = slides[activeIndex];

  const handleClose = useCallback(() => {
    onClose();
    requestAnimationFrame(() => {
      returnFocusTo?.focus();
    });
  }, [onClose, returnFocusTo]);

  const goPrev = useCallback(() => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [hasMultiple, slides.length]);

  const goNext = useCallback(() => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [hasMultiple, slides.length]);

  // Preload adjacent images
  useEffect(() => {
    if (!hasMultiple || typeof window === "undefined") return;
    const nextIdx = (activeIndex + 1) % slides.length;
    const prevIdx = (activeIndex - 1 + slides.length) % slides.length;
    for (const idx of [nextIdx, prevIdx]) {
      const src = slides[idx]?.src;
      if (src) {
        const img = new window.Image();
        img.src = src;
      }
    }
  }, [activeIndex, hasMultiple, slides]);

  // Body scroll lock, inert background, focus trap, and keyboard shortcuts
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const previousInertStates = new Map<HTMLElement, boolean>();
    for (const child of Array.from(document.body.children)) {
      if (child instanceof HTMLElement && child !== portalWrapperRef.current) {
        previousInertStates.set(child, child.inert);
        child.inert = true;
      }
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      previousInertStates.forEach((wasInert, el) => {
        el.inert = wasInert;
      });
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [goNext, goPrev, handleClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div ref={portalWrapperRef}>
      <div
        className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        onClick={(event) => {
          if (event.target === event.currentTarget) handleClose();
        }}
      >
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-project-title"
          className="relative w-full max-w-5xl max-h-[92dvh] overflow-y-auto bg-ivory text-charcoal border border-gold/40 rounded-xs shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Close button */}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleClose}
            aria-label="Close project lightbox"
            className="absolute top-3 right-3 z-20 min-h-11 min-w-11 inline-flex items-center justify-center bg-forest-dark/90 text-ivory hover:text-gold border border-gold/40 rounded-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            ✕
          </button>

          {/* Left: media stage */}
          <div className="lg:col-span-8 bg-forest-dark text-ivory flex flex-col justify-between">
            <div
              className="relative aspect-[4/3] w-full overflow-hidden flex items-center justify-center"
              onTouchStart={(e) => {
                touchStartXRef.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartXRef.current === null || !hasMultiple) return;
                const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
                const dx = endX - touchStartXRef.current;
                touchStartXRef.current = null;
                if (dx > 40) goPrev();
                else if (dx < -40) goNext();
              }}
            >
              {activeSlide ? (
                <Image
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  width={activeSlide.width}
                  height={activeSlide.height}
                  sizes="(max-width: 768px) 95vw, 70vw"
                  placeholder={activeSlide.blurDataURL ? "blur" : undefined}
                  blurDataURL={activeSlide.blurDataURL}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="w-full h-full blueprint-grid p-8 flex flex-col justify-between">
                  <span className="self-start text-xs uppercase tracking-[0.2em] text-gold border border-gold/40 px-3 py-1">
                    Placeholder image
                  </span>
                  <div className="space-y-2">
                    <p className="font-serif text-3xl font-semibold text-ivory">
                      {project.title}
                    </p>
                    <p className="text-xs uppercase tracking-[0.18em] text-ivory/70">
                      Placeholder details — project photography pending
                    </p>
                  </div>
                </div>
              )}

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 min-h-11 min-w-11 inline-flex items-center justify-center bg-forest-dark/85 text-ivory hover:text-gold border border-gold/40 rounded-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 min-h-11 min-w-11 inline-flex items-center justify-center bg-forest-dark/85 text-ivory hover:text-gold border border-gold/40 rounded-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    →
                  </button>
                </>
              )}
            </div>

            {/* Caption / counter + thumbnail strip */}
            {(activeSlide || hasMultiple) && (
              <div className="border-t border-gold/25 px-4 py-3 space-y-3">
                {activeSlide && (
                  <div className="flex items-center justify-between gap-4 text-xs text-ivory/80">
                    <p className="truncate">
                      {activeSlide.caption || activeSlide.alt}
                    </p>
                    {hasMultiple && (
                      <span className="shrink-0 text-gold">
                        {activeIndex + 1} / {slides.length}
                      </span>
                    )}
                  </div>
                )}

                {hasMultiple && (
                  <div
                    className="flex gap-2 overflow-x-auto pb-1"
                    role="group"
                    aria-label="Project photo thumbnails"
                  >
                    {slides.map((slide, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={`${slide.src}-${idx}`}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`View photo ${idx + 1}: ${slide.alt}`}
                          aria-current={active ? "true" : undefined}
                          className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-xs border-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                            active ? "border-gold" : "border-transparent opacity-65 hover:opacity-100"
                          }`}
                        >
                          <Image
                            src={slide.src}
                            alt=""
                            width={160}
                            height={112}
                            sizes="80px"
                            className="h-full w-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: project details */}
          <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs pr-10">
              <span className="uppercase tracking-[0.18em] text-gold-dark font-medium">
                {project.category}
              </span>
              <span className="text-charcoal-muted border border-gold/35 px-2 py-0.5">
                {project.status === "Placeholder" || !project.status
                  ? "Placeholder details"
                  : project.status}
              </span>
            </div>

            <h2
              id="lightbox-project-title"
              className="font-serif text-3xl font-semibold text-forest leading-tight"
            >
              {project.title}
            </h2>

            <p className="text-xs uppercase tracking-[0.15em] text-charcoal-muted">
              {project.location}
              {project.year ? ` · ${project.year}` : ""}
            </p>

            <div className="h-px w-14 bg-gold/60" />

            <p className="text-sm text-charcoal-muted leading-relaxed">
              {project.summary}
            </p>

            <div className="mt-auto pt-4 border-t border-gold/25">
              <Button href="/contact" variant="gold" className="w-full">
                Discuss a similar project
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
