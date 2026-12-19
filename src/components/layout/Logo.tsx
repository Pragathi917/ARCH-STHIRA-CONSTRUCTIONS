import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * ARCH STHIRA brand mark (raster emblem cut-out + live uppercase wordmark).
 * Note: Raster emblem cut-outs in public/brand/ should be replaced by SVG when provided.
 */
export function Logo({ variant = "light", className = "" }: LogoProps) {
  const isLight = variant === "light";
  const src = isLight
    ? "/brand/arch-sthira-emblem-light.png"
    : "/brand/arch-sthira-emblem-dark.png";

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.nameUpper} home`}
      className={`inline-flex items-center min-h-11 gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
        isLight ? "text-ivory" : "text-forest"
      } ${className}`}
    >
      <Image
        src={src}
        alt=""
        width={61}
        height={44}
        priority
        className="h-9 md:h-11 w-auto shrink-0"
      />
      <span
        aria-hidden="true"
        className="h-6 w-px bg-gold/50 shrink-0"
      />
      <span className="font-sans text-sm sm:text-base font-semibold tracking-[0.24em] uppercase leading-none">
        {siteConfig.nameUpper}
      </span>
    </Link>
  );
}
