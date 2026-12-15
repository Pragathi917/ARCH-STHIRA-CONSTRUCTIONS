import { HeroPoster } from "@/sections/home/HeroPoster";

/**
 * Single visual slot wrapper for the hero.
 * Stage 4 renders the static wireframe HeroPoster; Stage 5 swaps in the
 * lazy-loaded 3D canvas while preserving HeroPoster as the fallback.
 */
export function HeroVisual() {
  return (
    <div className="w-full min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] flex items-center justify-center">
      <HeroPoster />
    </div>
  );
}
