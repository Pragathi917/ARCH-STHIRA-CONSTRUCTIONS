/**
 * Architectural wireframe SVG illustration of the contemporary L-shaped villa,
 * compound, verandah, cantilevered upper volume, louvre fins, and pool.
 * Doubles as the initial poster and low-end / reduced-motion fallback.
 */
export function HeroPoster() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg
        viewBox="0 0 560 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Architectural illustration of a contemporary L-shaped villa with compound, verandah, and cantilevered roof"
        className="w-full max-w-[540px] h-auto"
      >
        {/* Compound boundary & survey baseline */}
        <polygon
          points="38,312 280,368 522,312 280,256"
          stroke="#C9A96E"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <polyline
          points="56,308 242,350"
          stroke="#C9A96E"
          strokeOpacity="0.65"
          strokeWidth="1.25"
        />
        <polyline
          points="318,350 504,308 504,284"
          stroke="#C9A96E"
          strokeOpacity="0.65"
          strokeWidth="1.25"
        />
        {/* Gate & stepped entrance path */}
        <line x1="242" y1="350" x2="242" y2="334" stroke="#C9A96E" strokeWidth="1.5" />
        <line x1="318" y1="350" x2="318" y2="334" stroke="#C9A96E" strokeWidth="1.5" />
        <polygon
          points="254,344 306,344 298,320 262,320"
          stroke="#F8F5EE"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <line x1="264" y1="336" x2="296" y2="336" stroke="#C9A96E" strokeOpacity="0.55" strokeWidth="1" />
        <line x1="266" y1="328" x2="294" y2="328" stroke="#C9A96E" strokeOpacity="0.55" strokeWidth="1" />

        {/* Shallow pool outline (right courtyard) */}
        <polygon
          points="344,322 444,300 416,280 318,302"
          fill="#1B4D4E"
          fillOpacity="0.35"
          stroke="#C9A96E"
          strokeOpacity="0.55"
          strokeWidth="1"
        />

        {/* Minimal low-poly trees on left compound */}
        <polygon points="74,286 92,240 110,286" stroke="#2D553D" strokeWidth="1.25" fill="#1F3D2B" fillOpacity="0.55" />
        <line x1="92" y1="286" x2="92" y2="298" stroke="#C9A96E" strokeOpacity="0.5" strokeWidth="1.25" />
        <polygon points="104,274 118,238 132,274" stroke="#2D553D" strokeWidth="1.1" fill="#1F3D2B" fillOpacity="0.45" />

        {/* Ground plinth */}
        <polygon
          points="102,296 284,332 458,294 458,282 284,320 102,284"
          stroke="#C9A96E"
          strokeWidth="1.25"
        />

        {/* Staircase core (rear left) */}
        <polygon
          points="116,280 158,288 158,142 116,134"
          stroke="#F8F5EE"
          strokeOpacity="0.7"
          strokeWidth="1.2"
        />

        {/* Ground floor L-shaped volume & deep verandah */}
        <polygon
          points="158,288 308,318 308,218 158,188"
          fill="#14281C"
          fillOpacity="0.55"
          stroke="#F8F5EE"
          strokeWidth="1.25"
        />
        <polygon
          points="308,318 442,288 442,190 308,218"
          stroke="#F8F5EE"
          strokeOpacity="0.85"
          strokeWidth="1.25"
        />

        {/* Slim verandah columns */}
        <line x1="172" y1="288" x2="172" y2="200" stroke="#C9A96E" strokeWidth="1.35" />
        <line x1="238" y1="302" x2="238" y2="212" stroke="#C9A96E" strokeWidth="1.35" />
        <line x1="308" y1="316" x2="308" y2="220" stroke="#C9A96E" strokeWidth="1.35" />
        <line x1="428" y1="290" x2="428" y2="194" stroke="#C9A96E" strokeWidth="1.35" />

        {/* Ground floor glazing & mullions */}
        <polygon
          points="184,284 294,306 294,226 184,204"
          fill="#102117"
          fillOpacity="0.7"
          stroke="#C9A96E"
          strokeWidth="1"
        />
        <line x1="238" y1="215" x2="238" y2="295" stroke="#C9A96E" strokeOpacity="0.75" strokeWidth="1" />

        {/* Terrace glass railing (left upper) */}
        <polygon
          points="126,184 180,195 180,172 126,161"
          stroke="#C9A96E"
          strokeOpacity="0.8"
          strokeWidth="1"
        />

        {/* Cantilevered first-floor volume */}
        <polygon
          points="178,196 340,228 340,126 178,94"
          fill="#14281C"
          fillOpacity="0.5"
          stroke="#F8F5EE"
          strokeWidth="1.4"
        />
        <polygon
          points="340,228 470,198 470,98 340,126"
          stroke="#F8F5EE"
          strokeOpacity="0.85"
          strokeWidth="1.4"
        />

        {/* Champagne gold vertical louvre fins on upper facade */}
        <line x1="194" y1="104" x2="194" y2="192" stroke="#C9A96E" strokeWidth="1.25" />
        <line x1="206" y1="106" x2="206" y2="194" stroke="#C9A96E" strokeWidth="1.25" />
        <line x1="218" y1="109" x2="218" y2="197" stroke="#C9A96E" strokeWidth="1.25" />
        <line x1="230" y1="111" x2="230" y2="199" stroke="#C9A96E" strokeWidth="1.25" />
        <line x1="242" y1="114" x2="242" y2="202" stroke="#C9A96E" strokeWidth="1.25" />

        {/* Upper floor-to-ceiling glazing */}
        <polygon
          points="258,204 330,218 330,134 258,120"
          fill="#102117"
          fillOpacity="0.75"
          stroke="#C9A96E"
          strokeWidth="1"
        />
        <line x1="294" y1="127" x2="294" y2="211" stroke="#C9A96E" strokeOpacity="0.75" strokeWidth="1" />

        {/* Thin cantilevered flat roof slab + overhang + parapet */}
        <polygon
          points="158,86 344,122 488,90 302,56"
          stroke="#C9A96E"
          strokeWidth="1.5"
        />
        <polygon
          points="158,86 344,122 344,133 158,97"
          stroke="#C9A96E"
          strokeWidth="1.25"
        />
        <polygon
          points="344,122 488,90 488,101 344,133"
          stroke="#C9A96E"
          strokeOpacity="0.85"
          strokeWidth="1.25"
        />
      </svg>
    </div>
  );
}
