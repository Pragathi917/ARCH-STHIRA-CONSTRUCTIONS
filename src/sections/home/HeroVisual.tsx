"use client";

import type { RefObject } from "react";
import { HeroCanvas } from "@/3d/HeroCanvas";

interface HeroVisualProps {
  progressRef: RefObject<number>;
  onFirstFrame?: () => void;
  onActiveChange?: (active: boolean) => void;
  onInvalidateReady?: (invalidate: () => void) => void;
}

/**
 * Hero visual slot rendering HeroCanvas (with HeroPoster fallback).
 */
export function HeroVisual({
  progressRef,
  onFirstFrame,
  onActiveChange,
  onInvalidateReady,
}: HeroVisualProps) {
  return (
    <div className="w-full min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] flex items-center justify-center">
      <HeroCanvas
        progressRef={progressRef}
        onFirstFrame={onFirstFrame}
        onActiveChange={onActiveChange}
        onInvalidateReady={onInvalidateReady}
      />
    </div>
  );
}
