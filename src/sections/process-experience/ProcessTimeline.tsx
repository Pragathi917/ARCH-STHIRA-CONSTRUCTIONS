"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "@/components/ui/Container";
import { PROCESS_STEPS } from "@/data/services";
import { HeroCanvas } from "@/3d/HeroCanvas";
import {
  PROCESS_STEP_TARGETS,
  STORY_CAPTIONS,
  getProcessStepIndex,
  getStageIndex,
  interpolateProcessProgress,
} from "@/3d/stages";

let processScrollTriggerRegistered = false;

interface ProcessTimelineProps {
  id?: string;
}

/**
 * Interactive "Land to Handover" process section for /process-experience:
 * - Desktop (lg+): sticky 3D villa panel on the left + 5 stacked steps on the right
 * - Mobile (<lg): sticky 3D villa panel under the header (when 3D active) + steps below
 * - Fallback (reduced motion / no WebGL / low-end): static HeroPoster + filled progress line
 */
export function ProcessTimeline({ id = "process" }: ProcessTimelineProps) {
  const stepsContainerRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const progressRef = useRef<number>(PROCESS_STEP_TARGETS[0]);
  const invalidateRef = useRef<(() => void) | null>(null);
  const activeStepRef = useRef(0);
  const stageIndexRef = useRef(0);

  const [is3DActive, setIs3DActive] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);

  const handleInvalidateReady = useCallback((invalidate: () => void) => {
    invalidateRef.current = invalidate;
  }, []);

  const handleFirstFrame = useCallback(() => {
    progressRef.current = PROCESS_STEP_TARGETS[activeStepRef.current] ?? 0.06;
    invalidateRef.current?.();
  }, []);

  const scrollToStep = useCallback((index: number) => {
    const target = stepRefs.current[index];
    if (!target) return;

    const headerOffset = window.innerWidth >= 1024 ? 96 : 240;
    const top =
      target.getBoundingClientRect().top + window.scrollY - headerOffset;
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({
      top: Math.max(0, top),
      behavior: reduced ? "auto" : "smooth",
    });
  }, []);

  useEffect(() => {
    const container = stepsContainerRef.current;
    if (!container) return;

    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      if (progressLineRef.current) {
        progressLineRef.current.style.transform = "scaleY(1)";
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const idx = stepRefs.current.indexOf(
                entry.target as HTMLLIElement
              );
              if (idx !== -1 && idx !== activeStepRef.current) {
                activeStepRef.current = idx;
                setActiveStep(idx);
              }
            }
          }
        },
        { rootMargin: "-40% 0px -40% 0px" }
      );

      stepRefs.current.forEach((el) => {
        if (el) observer.observe(el);
      });

      return () => observer.disconnect();
    }

    if (!processScrollTriggerRegistered) {
      gsap.registerPlugin(ScrollTrigger);
      processScrollTriggerRegistered = true;
    }

    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: "top center",
        end: "bottom center",
        scrub: 0.5,
        onUpdate: (self) => {
          if (progressLineRef.current) {
            progressLineRef.current.style.transform = `scaleY(${
              is3DActive ? self.progress : 1
            })`;
          }

          const nextStep = getProcessStepIndex(self.progress);
          if (nextStep !== activeStepRef.current) {
            activeStepRef.current = nextStep;
            setActiveStep(nextStep);
          }

          if (is3DActive) {
            const p = interpolateProcessProgress(self.progress);
            progressRef.current = p;
            invalidateRef.current?.();

            const nextStage = getStageIndex(p);
            if (nextStage !== stageIndexRef.current) {
              stageIndexRef.current = nextStage;
              setStageIndex(nextStage);
            }
          }
        },
      });
      ScrollTrigger.refresh();
    }, stepsContainerRef);

    return () => {
      ctx.revert();
    };
  }, [is3DActive]);

  return (
    <section
      id={id}
      className="scroll-mt-20 sm:scroll-mt-24 py-14 sm:py-20 bg-ivory-dark/60 border-y border-gold/25"
    >
      <Container>
        <div className="max-w-2xl space-y-3 mb-10 lg:mb-12">
          <p className="text-xs uppercase tracking-[0.25em] text-gold-dark font-medium">
            Our Process
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
            Land to Handover
          </h2>
          <div className="h-px w-16 bg-gold" />
          <p className="text-charcoal-muted text-base">
            A clear, single-point workflow from initial site evaluation to final
            key handover.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Sticky 3D / Poster panel (left on desktop, sticky under header on mobile when 3D active) */}
          <div
            aria-hidden="true"
            className={`lg:col-span-5 lg:sticky lg:top-24 ${
              is3DActive
                ? "sticky top-16 sm:top-20 z-20"
                : "relative"
            }`}
          >
            <div
              className={`rounded-xs bg-forest-dark blueprint-grid border border-gold/30 overflow-hidden p-4 sm:p-5 flex flex-col justify-between shadow-sm ${
                is3DActive
                  ? "h-[28svh] sm:h-[32svh] lg:h-[70svh]"
                  : "h-[26svh] sm:h-[30svh] lg:h-[70svh]"
              }`}
            >
              <div className="flex items-center justify-between gap-3 shrink-0">
                <span className="text-[11px] uppercase tracking-[0.2em] text-gold/90">
                  {is3DActive
                    ? STORY_CAPTIONS[stageIndex]
                    : `${PROCESS_STEPS[activeStep].step} ${PROCESS_STEPS[activeStep].title}`}
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-ivory/60">
                  {PROCESS_STEPS[activeStep].step} / 05
                </span>
              </div>

              <div className="relative flex-1 min-h-0 flex items-center gap-3">
                <HeroCanvas
                  progressRef={progressRef}
                  onFirstFrame={handleFirstFrame}
                  onActiveChange={setIs3DActive}
                  onInvalidateReady={handleInvalidateReady}
                  className="relative flex-1 h-full min-h-0"
                />

                {/* Small vertical progress rail with 5 step ticks */}
                <div className="flex flex-col items-center gap-2 shrink-0 py-1">
                  {PROCESS_STEPS.map((step, idx) => (
                    <button
                      key={step.step}
                      type="button"
                      tabIndex={-1}
                      onClick={() => scrollToStep(idx)}
                      aria-label={`Jump to ${step.title}`}
                      className={`w-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeStep
                          ? "h-6 bg-gold"
                          : idx < activeStep
                            ? "h-2.5 bg-gold/65"
                            : "h-2.5 bg-gold/25 hover:bg-gold/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right column: 5 stacked steps + scroll-linked vertical gold progress line */}
          <div ref={stepsContainerRef} className="lg:col-span-7 relative">
            {/* Vertical gold track + GPU-animated scaleY fill */}
            <div
              aria-hidden="true"
              className="absolute left-2 top-4 bottom-4 w-px bg-gold/25"
            >
              <div
                ref={progressLineRef}
                style={{ transform: "scaleY(1)", transformOrigin: "top" }}
                className="w-0.5 -ml-[0.5px] h-full bg-gold will-change-transform"
              />
            </div>

            <ol className="pl-8 sm:pl-10 space-y-6 lg:space-y-0">
              {PROCESS_STEPS.map((item, index) => {
                const isActive = index === activeStep;
                return (
                  <li
                    key={item.step}
                    id={`process-step-${index + 1}`}
                    ref={(el) => {
                      stepRefs.current[index] = el;
                    }}
                    className={`relative py-6 lg:py-0 lg:min-h-[70svh] flex flex-col justify-center transition-opacity duration-300 motion-reduce:transition-none ${
                      isActive ? "opacity-100" : "opacity-45 hover:opacity-80"
                    }`}
                  >
                    <div
                      className={`border-l-2 pl-5 sm:pl-6 py-2 transition-colors duration-300 motion-reduce:transition-none ${
                        isActive ? "border-gold" : "border-transparent"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => scrollToStep(index)}
                        className="min-h-11 min-w-11 inline-flex items-center font-serif text-3xl sm:text-4xl font-semibold text-gold-dark hover:text-forest transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                      >
                        {item.step}
                      </button>
                      <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-forest">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-base text-charcoal-muted leading-relaxed max-w-xl">
                        {item.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
