"use client";

import type { ImageLoaderProps } from "next/image";

/**
 * Custom Next.js image loader for static export.
 * Rewrites Sanity CDN URLs with responsive width, auto=format, and quality,
 * and returns local public/ paths unchanged.
 */
export default function imageLoader({
  src,
  width,
  quality,
}: ImageLoaderProps): string {
  if (src.startsWith("https://cdn.sanity.io/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("auto", "format");
    url.searchParams.set("q", String(quality ?? 75));
    return url.toString();
  }
  return src;
}
