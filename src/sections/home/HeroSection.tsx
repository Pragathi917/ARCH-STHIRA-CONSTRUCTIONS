"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "@/sections/home/HeroVisual";
import { siteConfig } from "@/data/site";
import {
  STORY_CAPTIONS,
  clamp01,
  getStageIndex,
  mapScrollToProgress,
} from "@/3d/stages";

let scrollTriggerRegistered = false;

function getDevFrozenProgress(): number | null {
  if (process.env.NODE_ENV !== "development" || typeof window === "undefined") {
    return null;
  }
  const raw = new URLSearchParams(window.location.search).get("p");
  if (raw === null) return null;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return null;
  return clamp01(parsed);
}

/**
 * Full-bleed dark forest-green hero sitting beneath the transparent fixed header.
 * Uses CSS sticky inside a tall scroll track when 3D is active, and collapses
 * to a normal 100svh section when falling back to HeroPoster.
 */
export function HeroSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const introProgressRef = useRef(0);
  const scrollProgressRef = useRef(0);
  const progressRef = useRef(0);
  const stageIndexRef = useRef(0);
  const invalidateRef = useRef<(() => void) | null>(null);
  const introTweenRef = useRef<gsap.core.Tween | null>(null);

  const [is3DActive, setIs3DActive] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);

  const syncProgress = useCallback(() => {
    const devFrozen = getDevFrozenProgress();
    const next =
      devFrozen !== null
        ? devFrozen
        : Math.max(introProgressRef.current, scrollProgressRef.current);

    progressRef.current = next;
    invalidateRef.current?.();

    const nextStage = getStageIndex(next);
    if (nextStage !== stageIndexRef.current) {
      stageIndexRef.current = nextStage;
      setStageIndex(nextStage);
    }

    if (scrollCueRef.current) {
      scrollCueRef.current.style.opacity = next > 0.05 ? "0" : "1";
    }
  }, []);

  const handleFirstFrame = useCallback(() => {
    const devFrozen = getDevFrozenProgress();
    if (devFrozen !== null) {
      syncProgress();
      return;
    }

    if (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    introTweenRef.current?.kill();
    introTweenRef.current = gsap.to(introProgressRef, {
      current: 0.08,
      duration: 1.1,
      ease: "power2.out",
      onUpdate: syncProgress,
    });
  }, [syncProgress]);

  const handleInvalidateReady = useCallback((invalidate: () => void) => {
    invalidateRef.current = invalidate;
  }, []);

  useEffect(() => {
    if (!is3DActive || !trackRef.current) return;

    const devFrozen = getDevFrozenProgress();
    if (devFrozen !== null) {
      syncProgress();
      return;
    }

    if (!scrollTriggerRegistered) {
      gsap.registerPlugin(ScrollTrigger);
      scrollTriggerRegistered = true;
    }

    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: trackRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.4,
        onUpdate: (self) => {
          scrollProgressRef.current = mapScrollToProgress(self.progress);
          syncProgress();
        },
      });
      ScrollTrigger.refresh();
    }, trackRef);

    const handleOrientationChange = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener("orientationchange", handleOrientationChange);

    return () => {
      window.removeEventListener("orientationchange", handleOrientationChange);
      introTweenRef.current?.kill();
      ctx.revert();
    };
  }, [is3DActive, syncProgress]);

  return (
    <div
      ref={trackRef}
      className={`bg-forest-dark ${
        is3DActive ? "min-h-[200svh] md:min-h-[260svh]" : "min-h-[100svh]"
      }`}
    >
      <section
        className={`${
          is3DActive ? "sticky top-0 h-[100svh]" : "relative min-h-[100svh]"
        } bg-forest-dark blueprint-grid text-ivory flex flex-col justify-between pt-24 pb-8 sm:pt-28 sm:pb-10 border-b border-gold/25`}
      >
        <Container className="relative flex-1 flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center py-4 sm:py-8">
            <div className="lg:col-span-6 space-y-6 animate-fade-up">
              <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium">
                Mysore, Karnataka
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold leading-[1.08]">
                From Land to Handover.
              </h1>
              <div className="h-px w-20 bg-gold/75" />
              <p className="text-ivory/80 text-base sm:text-lg max-w-xl leading-relaxed">
                Turnkey homes, commercial spaces and interiors, built in Mysore
                with hands-on leadership.
              </p>
              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <Button href="/contact" variant="gold">
                  Request Site Consultation
                </Button>
                <Button
                  href="/process-experience#experience"
                  variant="outlined"
                  className="text-ivory"
                >
                  View Projects
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 animate-fade-up">
              <HeroVisual
                progressRef={progressRef}
                onFirstFrame={handleFirstFrame}
                onActiveChange={setIs3DActive}
                onInvalidateReady={handleInvalidateReady}
              />

              {/* Mobile story caption + 6-tick progress rail under the villa */}
              {is3DActive && (
                <div className="lg:hidden mt-3 flex flex-col items-center gap-2">
                  <p
                    aria-live="polite"
                    className="text-[11px] uppercase tracking-[0.2em] text-gold/90"
                  >
                    {STORY_CAPTIONS[stageIndex]}
                  </p>
                  <div
                    aria-hidden="true"
                    className="flex items-center gap-2"
                  >
                    {STORY_CAPTIONS.map((label, idx) => (
                      <span
                        key={label}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          idx === stageIndex
                            ? "w-5 bg-gold"
                            : idx < stageIndex
                              ? "w-2 bg-gold/60"
                              : "w-2 bg-gold/25"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Desktop vertical progress rail + stage caption on the right edge */}
          {is3DActive && (
            <div className="hidden lg:flex flex-col items-end gap-3 absolute right-4 xl:right-6 top-1/2 -translate-y-1/2">
              <div
                aria-hidden="true"
                className="flex flex-col items-center gap-2.5 py-2"
              >
                {STORY_CAPTIONS.map((label, idx) => (
                  <span
                    key={label}
                    className={`w-1 rounded-full transition-all duration-300 ${
                      idx === stageIndex
                        ? "h-6 bg-gold"
                        : idx < stageIndex
                          ? "h-2.5 bg-gold/60"
                          : "h-2.5 bg-gold/25"
                    }`}
                  />
                ))}
              </div>
              <p
                aria-live="polite"
                className="text-[11px] uppercase tracking-[0.2em] text-gold/90 text-right max-w-[140px]"
              >
                {STORY_CAPTIONS[stageIndex]}
              </p>
            </div>
          )}
        </Container>

        <Container className="hidden lg:flex items-center justify-between pt-4 text-xs uppercase tracking-[0.25em] text-gold/80">
          <div
            ref={scrollCueRef}
            className="flex-1 flex items-center justify-between transition-opacity duration-300"
          >
            <span>Scroll to build</span>
            <span className="h-px flex-1 mx-6 bg-gold/25" aria-hidden="true" />
            <span>{siteConfig.nameUpper}</span>
          </div>
        </Container>
      </section>
    </div>
  );
}
