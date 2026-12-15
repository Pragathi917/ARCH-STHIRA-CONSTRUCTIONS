"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { canRender3D } from "@/lib/device";
import { HeroPoster } from "@/sections/home/HeroPoster";

const VillaScene = dynamic(
  () => import("@/3d/VillaScene").then((mod) => mod.VillaScene),
  { ssr: false }
);

/**
 * Client wrapper for the hero visual.
 * Always renders HeroPoster first with reserved height, checks device capability
 * after mount, lazy-loads VillaScene, and crossfades once the first frame renders.
 */
export function HeroCanvas() {
  const [shouldMount3D, setShouldMount3D] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      if (canRender3D()) {
        setShouldMount3D(true);
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  const showCanvas = shouldMount3D && !contextLost;

  return (
    <div className="relative w-full h-[280px] sm:h-[360px] lg:h-[440px]">
      {/* Static poster always rendered first; stays visible as fallback */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
          canvasReady && showCanvas ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <HeroPoster />
      </div>

      {/* Decorative 3D canvas (lazy-loaded client-side only) */}
      {showCanvas && (
        <div
          aria-hidden="true"
          tabIndex={-1}
          className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
            canvasReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <VillaScene
            progress={progress}
            onReady={() => setCanvasReady(true)}
            onContextLost={() => {
              setContextLost(true);
              setCanvasReady(false);
            }}
          />
        </div>
      )}

      {/* TODO: Remove temporary dev progress slider in Stage 5B when GSAP ScrollTrigger is wired */}
      {process.env.NODE_ENV !== "production" && (
        <div className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50 bg-forest-dark/95 border border-gold/50 px-3 py-2 rounded-xs text-xs text-ivory shadow-lg flex items-center gap-3">
          <label htmlFor="dev-villa-progress" className="uppercase tracking-wider text-gold">
            3D ({Math.round(progress * 100)}%)
          </label>
          <input
            id="dev-villa-progress"
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={progress}
            onChange={(e) => setProgress(Number(e.target.value))}
            className="w-28 accent-gold cursor-pointer"
          />
        </div>
      )}
    </div>
  );
}
