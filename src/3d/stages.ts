/**
 * Construction story stages and progress mapping for the 3D hero villa.
 * Scroll progress (0..0.85) maps linearly to animation progress (0..1),
 * holding the finished villa at 1.0 for the final 15% of the scroll track.
 */

export const SCROLL_HOLD_THRESHOLD = 0.85;

export const STAGE_RANGES = {
  site: [0.0, 0.1],
  foundation: [0.1, 0.25],
  structure: [0.25, 0.45],
  walls: [0.45, 0.65],
  finishing: [0.65, 0.8],
  landscape: [0.8, 0.92],
  dusk: [0.92, 1.0],
} as const;

export const STORY_CAPTIONS = [
  "01 Site evaluation",
  "02 Foundation",
  "03 Structure",
  "04 Walls and volumes",
  "05 Finishing",
  "06 Handover",
] as const;

export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Maps raw scroll progress (0..1) to villa build progress (0..1),
 * holding at 1.0 for the last 15% of the track.
 */
export function mapScrollToProgress(scrollProgress: number): number {
  return clamp01(scrollProgress / SCROLL_HOLD_THRESHOLD);
}

/**
 * Returns the active story caption index (0..5) for a given build progress (0..1).
 */
export function getStageIndex(progress: number): number {
  const p = clamp01(progress);
  if (p < STAGE_RANGES.foundation[0]) return 0;
  if (p < STAGE_RANGES.structure[0]) return 1;
  if (p < STAGE_RANGES.walls[0]) return 2;
  if (p < STAGE_RANGES.finishing[0]) return 3;
  if (p < STAGE_RANGES.dusk[0]) return 4;
  return 5;
}

/**
 * Villa build progress targets corresponding to the 5 process steps in src/data/services.ts:
 * 01 Land Evaluation -> 0.06
 * 02 Design & Approvals -> 0.20
 * 03 Construction -> 0.55
 * 04 Interiors -> 0.82
 * 05 Handover -> 1.00
 */
export const PROCESS_STEP_TARGETS = [0.06, 0.2, 0.55, 0.82, 1.0] as const;

export function interpolateProcessProgress(scrollProgress: number): number {
  const p = clamp01(scrollProgress);
  const last = PROCESS_STEP_TARGETS.length - 1;
  const scaled = p * last;
  const index = Math.min(last - 1, Math.floor(scaled));
  const frac = scaled - index;
  const start = PROCESS_STEP_TARGETS[index];
  const end = PROCESS_STEP_TARGETS[index + 1];
  return start + (end - start) * frac;
}

export function getProcessStepIndex(scrollProgress: number): number {
  const p = clamp01(scrollProgress);
  return Math.round(p * (PROCESS_STEP_TARGETS.length - 1));
}
