"use client";

import { useEffect, useState, type RefObject } from "react";
import dynamic from "next/dynamic";
import { canRender3D } from "@/lib/device";
import { HeroPoster } from "@/sections/home/HeroPoster";

const VillaScene = dynamic(
  () => import("@/3d/VillaScene").then((mod) => mod.VillaScene),
  { ssr: false }
);

interface HeroCanvasProps {
  progressRef: RefObject<number>;
  onFirstFrame?: () => void;
  onActiveChange?: (active: boolean) => void;
  onInvalidateReady?: (invalidate: () => void) => void;
  className?: string;
}

/**
 * Client wrapper for the hero visual.
 * Always renders HeroPoster first with reserved height, checks device capability
 * after mount, lazy-loads VillaScene, and crossfades once the first frame renders.
 */
export function HeroCanvas({
  progressRef,
  onFirstFrame,
  onActiveChange,
  onInvalidateReady,
  className = "relative w-full h-[280px] sm:h-[360px] lg:h-[440px]",
}: HeroCanvasProps) {
  const [shouldMount3D, setShouldMount3D] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      if (canRender3D()) {
        setShouldMount3D(true);
      } else {
        onActiveChange?.(false);
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [onActiveChange]);

  const showCanvas = shouldMount3D && !contextLost;

  return (
    <div className={className}>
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
            progressRef={progressRef}
            onInvalidateReady={onInvalidateReady}
            onReady={() => {
              setCanvasReady(true);
              onActiveChange?.(true);
              onFirstFrame?.();
            }}
            onContextLost={() => {
              setContextLost(true);
              setCanvasReady(false);
              onActiveChange?.(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
