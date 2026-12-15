import { HeroCanvas } from "@/3d/HeroCanvas";

/**
 * Hero visual slot rendering HeroCanvas (with HeroPoster fallback).
 */
export function HeroVisual() {
  return (
    <div className="w-full min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] flex items-center justify-center">
      <HeroCanvas />
    </div>
  );
}
