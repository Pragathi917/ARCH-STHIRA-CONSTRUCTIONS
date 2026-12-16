"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "@/sections/home/HeroVisual";
import { siteConfig } from "@/data/site";

let scrollTriggerRegistered = false;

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
  const invalidateRef = useRef<(() => void) | null>(null);
  const introTweenRef = useRef<gsap.core.Tween | null>(null);

  const [is3DActive, setIs3DActive] = useState(false);

  const syncProgress = useCallback(() => {
    const next = Math.max(
      introProgressRef.current,
      scrollProgressRef.current
    );
    progressRef.current = next;
    invalidateRef.current?.();

    if (scrollCueRef.current) {
      scrollCueRef.current.style.opacity = next > 0.05 ? "0" : "1";
    }
  }, []);

  const handleFirstFrame = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    introTweenRef.current?.kill();
    introTweenRef.current = gsap.to(introProgressRef, {
      current: 0.12,
      duration: 1.2,
      ease: "power2.out",
      onUpdate: syncProgress,
    });
  }, [syncProgress]);

  const handleInvalidateReady = useCallback((invalidate: () => void) => {
    invalidateRef.current = invalidate;
  }, []);

  useEffect(() => {
    if (!is3DActive || !trackRef.current) return;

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
          scrollProgressRef.current = self.progress;
          syncProgress();
        },
      });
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
        is3DActive ? "min-h-[160svh] md:min-h-[220svh]" : "min-h-[100svh]"
      }`}
    >
      <section
        className={`${
          is3DActive ? "sticky top-0 h-[100svh]" : "relative min-h-[100svh]"
        } bg-forest-dark blueprint-grid text-ivory flex flex-col justify-between pt-24 pb-10 sm:pt-28 sm:pb-12 border-b border-gold/25`}
      >
        <Container className="flex-1 flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center py-6 sm:py-10">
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
            </div>
          </div>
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
