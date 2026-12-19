/**
 * Six decorative blueprint-style SVG line illustrations for the Services explorer.
 * Thin gold and ivory strokes on forest green, animated via .service-draw-line.
 */
export function ServiceIllustration({ serviceId }: { serviceId: string }) {
  return (
    <div
      aria-hidden="true"
      className="bg-forest-dark blueprint-grid border border-gold/25 rounded-xs p-4 sm:p-5 flex items-center justify-center overflow-hidden"
    >
      <svg
        key={serviceId}
        viewBox="0 0 360 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[340px] h-auto"
      >
        {/* Baseline */}
        <line
          x1="20"
          y1="172"
          x2="340"
          y2="172"
          stroke="#C9A96E"
          strokeOpacity="0.4"
          strokeWidth="1"
          className="service-draw-line"
        />

        {serviceId === "residential" && (
          <g strokeWidth="1.35">
            {/* Plinth */}
            <rect
              x="46"
              y="160"
              width="268"
              height="12"
              stroke="#C9A96E"
              className="service-draw-line"
            />
            {/* Ground floor */}
            <rect
              x="64"
              y="104"
              width="206"
              height="56"
              stroke="#F8F5EE"
              className="service-draw-line"
            />
            {/* Verandah columns */}
            <line x1="232" y1="104" x2="232" y2="160" stroke="#C9A96E" className="service-draw-line" />
            <line x1="260" y1="104" x2="260" y2="160" stroke="#C9A96E" className="service-draw-line" />
            {/* Glazing */}
            <rect x="86" y="114" width="66" height="46" stroke="#C9A96E" className="service-draw-line" />
            <line x1="119" y1="114" x2="119" y2="160" stroke="#C9A96E" strokeOpacity="0.7" className="service-draw-line" />
            {/* Cantilevered upper floor */}
            <rect
              x="104"
              y="52"
              width="196"
              height="52"
              stroke="#F8F5EE"
              className="service-draw-line"
            />
            {/* Flat overhanging roof */}
            <rect
              x="90"
              y="40"
              width="224"
              height="12"
              stroke="#C9A96E"
              className="service-draw-line"
            />
            {/* Louvre fins */}
            <line x1="126" y1="52" x2="126" y2="104" stroke="#C9A96E" className="service-draw-line" />
            <line x1="138" y1="52" x2="138" y2="104" stroke="#C9A96E" className="service-draw-line" />
            <line x1="150" y1="52" x2="150" y2="104" stroke="#C9A96E" className="service-draw-line" />
            <rect x="176" y="62" width="96" height="34" stroke="#C9A96E" className="service-draw-line" />
          </g>
        )}

        {serviceId === "commercial" && (
          <g strokeWidth="1.35">
            {/* Podium / retail arcade */}
            <rect x="44" y="128" width="272" height="44" stroke="#C9A96E" className="service-draw-line" />
            <line x1="104" y1="128" x2="104" y2="172" stroke="#F8F5EE" className="service-draw-line" />
            <line x1="164" y1="128" x2="164" y2="172" stroke="#F8F5EE" className="service-draw-line" />
            <line x1="224" y1="128" x2="224" y2="172" stroke="#F8F5EE" className="service-draw-line" />
            {/* Office tower */}
            <rect x="86" y="34" width="188" height="94" stroke="#F8F5EE" className="service-draw-line" />
            <line x1="76" y1="34" x2="284" y2="34" stroke="#C9A96E" className="service-draw-line" />
            {/* Horizontal floor bands & vertical mullions */}
            <line x1="86" y1="65" x2="274" y2="65" stroke="#C9A96E" strokeOpacity="0.8" className="service-draw-line" />
            <line x1="86" y1="96" x2="274" y2="96" stroke="#C9A96E" strokeOpacity="0.8" className="service-draw-line" />
            <line x1="148" y1="34" x2="148" y2="128" stroke="#C9A96E" strokeOpacity="0.65" className="service-draw-line" />
            <line x1="212" y1="34" x2="212" y2="128" stroke="#C9A96E" strokeOpacity="0.65" className="service-draw-line" />
          </g>
        )}

        {serviceId === "interiors" && (
          <g strokeWidth="1.35">
            {/* Room section frame */}
            <rect x="44" y="34" width="272" height="138" stroke="#F8F5EE" className="service-draw-line" />
            {/* Pendant lights */}
            <line x1="124" y1="34" x2="124" y2="68" stroke="#C9A96E" className="service-draw-line" />
            <polygon points="114,76 134,76 128,68 120,68" stroke="#C9A96E" className="service-draw-line" />
            <line x1="168" y1="34" x2="168" y2="62" stroke="#C9A96E" className="service-draw-line" />
            <polygon points="158,70 178,70 172,62 164,62" stroke="#C9A96E" className="service-draw-line" />
            {/* Kitchen counter & upper cabinets */}
            <rect x="64" y="124" width="124" height="48" stroke="#C9A96E" className="service-draw-line" />
            <line x1="60" y1="124" x2="192" y2="124" stroke="#F8F5EE" className="service-draw-line" />
            <rect x="64" y="54" width="42" height="42" stroke="#F8F5EE" strokeOpacity="0.8" className="service-draw-line" />
            {/* Wardrobe */}
            <rect x="218" y="56" width="80" height="116" stroke="#C9A96E" className="service-draw-line" />
            <line x1="258" y1="56" x2="258" y2="172" stroke="#F8F5EE" strokeOpacity="0.8" className="service-draw-line" />
            <line x1="250" y1="108" x2="250" y2="124" stroke="#C9A96E" className="service-draw-line" />
            <line x1="266" y1="108" x2="266" y2="124" stroke="#C9A96E" className="service-draw-line" />
          </g>
        )}

        {serviceId === "renovation" && (
          <g strokeWidth="1.35">
            {/* Existing building */}
            <rect x="52" y="74" width="146" height="98" stroke="#F8F5EE" className="service-draw-line" />
            <rect x="74" y="96" width="44" height="42" stroke="#F8F5EE" strokeOpacity="0.7" className="service-draw-line" />
            <rect x="136" y="114" width="38" height="58" stroke="#F8F5EE" strokeOpacity="0.7" className="service-draw-line" />
            {/* Dashed new side & upper extension */}
            <path
              d="M198 92 H304 V172 H198"
              stroke="#C9A96E"
              strokeDasharray="6 4"
              className="service-draw-line"
            />
            <path
              d="M84 74 V38 H236 V74"
              stroke="#C9A96E"
              strokeDasharray="6 4"
              className="service-draw-line"
            />
            <rect
              x="220"
              y="112"
              width="62"
              height="40"
              stroke="#C9A96E"
              strokeDasharray="4 3"
              className="service-draw-line"
            />
          </g>
        )}

        {serviceId === "real-estate" && (
          <g strokeWidth="1.35">
            {/* Plot boundary */}
            <polygon
              points="64,148 96,44 274,52 302,154"
              stroke="#C9A96E"
              className="service-draw-line"
            />
            {/* Inner setback */}
            <polygon
              points="92,134 114,64 256,70 276,140"
              stroke="#F8F5EE"
              strokeOpacity="0.65"
              strokeDasharray="4 4"
              className="service-draw-line"
            />
            {/* Survey markers at corners */}
            <circle cx="64" cy="148" r="4" stroke="#C9A96E" className="service-draw-line" />
            <circle cx="96" cy="44" r="4" stroke="#C9A96E" className="service-draw-line" />
            <circle cx="274" cy="52" r="4" stroke="#C9A96E" className="service-draw-line" />
            <circle cx="302" cy="154" r="4" stroke="#C9A96E" className="service-draw-line" />
            {/* Feasibility arrow */}
            <line x1="128" y1="116" x2="232" y2="88" stroke="#F8F5EE" className="service-draw-line" />
            <polyline points="218,82 232,88 224,100" stroke="#C9A96E" className="service-draw-line" />
          </g>
        )}

        {serviceId === "compound" && (
          <g strokeWidth="1.35">
            {/* Repeating pillars */}
            <rect x="40" y="72" width="16" height="100" stroke="#F8F5EE" className="service-draw-line" />
            <rect x="116" y="72" width="16" height="100" stroke="#F8F5EE" className="service-draw-line" />
            <rect x="228" y="72" width="16" height="100" stroke="#F8F5EE" className="service-draw-line" />
            <rect x="304" y="72" width="16" height="100" stroke="#F8F5EE" className="service-draw-line" />
            {/* Pillar caps */}
            <line x1="36" y1="72" x2="60" y2="72" stroke="#C9A96E" className="service-draw-line" />
            <line x1="112" y1="72" x2="136" y2="72" stroke="#C9A96E" className="service-draw-line" />
            <line x1="224" y1="72" x2="248" y2="72" stroke="#C9A96E" className="service-draw-line" />
            <line x1="300" y1="72" x2="324" y2="72" stroke="#C9A96E" className="service-draw-line" />
            {/* Wall panels with coping on top */}
            <rect x="56" y="92" width="60" height="80" stroke="#C9A96E" className="service-draw-line" />
            <line x1="56" y1="86" x2="116" y2="86" stroke="#C9A96E" className="service-draw-line" />
            <rect x="244" y="92" width="60" height="80" stroke="#C9A96E" className="service-draw-line" />
            <line x1="244" y1="86" x2="304" y2="86" stroke="#C9A96E" className="service-draw-line" />
            {/* Precast panel infill lines */}
            <line x1="56" y1="118" x2="116" y2="118" stroke="#F8F5EE" strokeOpacity="0.65" className="service-draw-line" />
            <line x1="56" y1="145" x2="116" y2="145" stroke="#F8F5EE" strokeOpacity="0.65" className="service-draw-line" />
            <line x1="244" y1="118" x2="304" y2="118" stroke="#F8F5EE" strokeOpacity="0.65" className="service-draw-line" />
            <line x1="244" y1="145" x2="304" y2="145" stroke="#F8F5EE" strokeOpacity="0.65" className="service-draw-line" />
            {/* Center gate */}
            <rect x="136" y="88" width="88" height="84" stroke="#F8F5EE" className="service-draw-line" />
            <line x1="180" y1="88" x2="180" y2="172" stroke="#C9A96E" className="service-draw-line" />
            <line x1="158" y1="88" x2="158" y2="172" stroke="#C9A96E" strokeOpacity="0.65" className="service-draw-line" />
            <line x1="202" y1="88" x2="202" y2="172" stroke="#C9A96E" strokeOpacity="0.65" className="service-draw-line" />
          </g>
        )}
      </svg>
    </div>
  );
}
