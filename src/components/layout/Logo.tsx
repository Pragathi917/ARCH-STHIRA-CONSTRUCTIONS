import Link from "next/link";

interface LogoProps {
  className?: string;
}

/**
 * Geometric V-monogram placeholder logo paired with the Vastuva Constructions serif wordmark.
 */
export function Logo({ className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${className}`}
      aria-label="Vastuva Constructions home"
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          stroke="#C9A96E"
          strokeWidth="1.25"
        />
        <path
          d="M8.5 9L16 23.5L23.5 9"
          stroke="#C9A96E"
          strokeWidth="1.75"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
      <span className="font-serif text-base sm:text-lg font-semibold tracking-[0.14em] uppercase leading-none">
        Vastuva Constructions
      </span>
    </Link>
  );
}
