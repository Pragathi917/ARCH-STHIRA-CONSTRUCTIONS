/**
 * Architectural wireframe SVG line drawing of a modern villa.
 * Doubles as the Stage 4 hero visual and Stage 5 low-end / reduced-motion fallback.
 */
export function HeroPoster() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg
        viewBox="0 0 560 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Architectural wireframe illustration of a modern villa"
        className="w-full max-w-[520px] h-auto"
      >
        {/* Subtle blueprint dimension baselines */}
        <line
          x1="36"
          y1="336"
          x2="524"
          y2="336"
          stroke="#C9A96E"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <line
          x1="52"
          y1="324"
          x2="508"
          y2="324"
          stroke="#F8F5EE"
          strokeOpacity="0.25"
          strokeWidth="1"
        />

        {/* Ground plinth */}
        <polygon
          points="70,324 280,356 490,324 490,310 280,342 70,310"
          stroke="#C9A96E"
          strokeWidth="1.25"
        />
        <polygon
          points="70,310 280,342 490,310 280,278"
          stroke="#C9A96E"
          strokeOpacity="0.45"
          strokeWidth="1"
        />

        {/* Lower floor main volume */}
        <polygon
          points="104,296 280,324 280,224 104,196"
          stroke="#F8F5EE"
          strokeWidth="1.25"
        />
        <polygon
          points="280,324 446,296 446,196 280,224"
          stroke="#F8F5EE"
          strokeOpacity="0.8"
          strokeWidth="1.25"
        />

        {/* Ground floor glazing & entrance mullions */}
        <polygon
          points="132,298 250,317 250,234 132,215"
          stroke="#C9A96E"
          strokeWidth="1"
        />
        <line
          x1="191"
          y1="224"
          x2="191"
          y2="307"
          stroke="#C9A96E"
          strokeOpacity="0.7"
          strokeWidth="1"
        />
        <polygon
          points="306,317 416,299 416,222 306,240"
          stroke="#C9A96E"
          strokeOpacity="0.85"
          strokeWidth="1"
        />

        {/* Upper cantilevered villa volume */}
        <polygon
          points="136,198 310,226 310,132 136,104"
          stroke="#F8F5EE"
          strokeWidth="1.4"
        />
        <polygon
          points="310,226 468,200 468,106 310,132"
          stroke="#F8F5EE"
          strokeOpacity="0.85"
          strokeWidth="1.4"
        />

        {/* Cantilevered flat roof slab */}
        <polygon
          points="116,96 310,128 486,98 292,68"
          stroke="#C9A96E"
          strokeWidth="1.5"
        />
        <polygon
          points="116,96 310,128 310,140 116,108"
          stroke="#C9A96E"
          strokeWidth="1.25"
        />
        <polygon
          points="310,128 486,98 486,110 310,140"
          stroke="#C9A96E"
          strokeOpacity="0.8"
          strokeWidth="1.25"
        />

        {/* Upper terrace & corner column */}
        <line
          x1="446"
          y1="196"
          x2="446"
          y2="115"
          stroke="#C9A96E"
          strokeWidth="1.25"
        />
        <polygon
          points="162,188 286,208 286,144 162,124"
          stroke="#C9A96E"
          strokeWidth="1"
        />
        <line
          x1="224"
          y1="134"
          x2="224"
          y2="198"
          stroke="#C9A96E"
          strokeOpacity="0.65"
          strokeWidth="1"
        />

        {/* Architectural elevation tick marks */}
        <line
          x1="70"
          y1="96"
          x2="70"
          y2="324"
          stroke="#C9A96E"
          strokeOpacity="0.3"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <circle cx="70" cy="96" r="2.5" stroke="#C9A96E" strokeWidth="1" />
        <circle cx="70" cy="324" r="2.5" stroke="#C9A96E" strokeWidth="1" />
      </svg>
    </div>
  );
}
