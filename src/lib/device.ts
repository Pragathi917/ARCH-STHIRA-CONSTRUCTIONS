interface NavigatorExtended extends Navigator {
  connection?: {
    saveData?: boolean;
  };
  deviceMemory?: number;
}

/**
 * Determines whether the current browser/device should render the 3D hero scene.
 * Must only be called in the browser (returns false during SSR).
 */
export function canRender3D(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return false;
  }

  // Respect user reduced-motion preference
  if (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return false;
  }

  const nav = navigator as NavigatorExtended;

  // Respect Data Saver mode
  if (nav.connection?.saveData === true) {
    return false;
  }

  // Skip 3D on low-core or low-memory devices
  if (
    typeof nav.hardwareConcurrency === "number" &&
    nav.hardwareConcurrency <= 2
  ) {
    return false;
  }

  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) {
    return false;
  }

  // Verify WebGL support
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}
