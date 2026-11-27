import React from 'react';

/**
 * CAMPUSBUS — Transportation Atmosphere
 * Connected, approachable, contemporary: graceful flowing route paths,
 * subtle waypoint intersections, soft structural framing, and gentle
 * Champagne / Muted Teal / Dusty Rose organic forms.
 */
export function CampusBusEnvironment() {
  return (
    <div className="relative h-full w-full">
      {/* Warm Champagne, Muted Teal & Dusty Rose Ambient Fields (softened so foreground content leads) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(56rem 40rem at 20% 22%, rgba(232, 214, 185, 0.54), transparent 66%)',
            'radial-gradient(46rem 36rem at 82% 26%, rgba(120, 155, 154, 0.16), transparent 66%)',
            'radial-gradient(48rem 34rem at 76% 80%, rgba(217, 154, 145, 0.18), transparent 66%)',
            'radial-gradient(40rem 30rem at 16% 82%, rgba(120, 155, 154, 0.11), transparent 68%)',
          ].join(', '),
        }}
      />

      {/* Large Gentle Organic Fluid Shapes Complementing Route Arcs */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        className="ambient-motion ambient-drift-a hidden sm:block absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)]"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M 1030 90 C 1220 55, 1390 190, 1365 375 C 1340 555, 1145 645, 965 595 C 795 548, 745 380, 815 235 C 865 130, 910 112, 1030 90 Z"
          fill="#E8D6B9"
          fillOpacity="0.28"
        />
      </svg>

      <svg
        viewBox="0 0 1440 900"
        fill="none"
        className="ambient-motion ambient-drift-b hidden md:block absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)]"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M 240 480 C 405 430, 565 505, 600 655 C 635 805, 480 900, 300 870 C 135 842, 45 710, 95 580 C 122 510, 165 504, 240 480 Z"
          fill="#D99A91"
          fillOpacity="0.1"
        />
      </svg>

      {/* Flowing Route Curves, Subtle Structural Framing & Waypoint Markers */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Soft Geometric Grid */}
        <g stroke="#18252D" strokeOpacity="0.05" strokeWidth="1">
          <line x1="240" y1="0" x2="240" y2="900" />
          <line x1="720" y1="0" x2="720" y2="900" />
          <line x1="1200" y1="0" x2="1200" y2="900" />
          <line x1="0" y1="225" x2="1440" y2="225" />
          <line x1="0" y1="675" x2="1440" y2="675" />
        </g>

        {/* Primary Flowing Route Line */}
        <path
          d="M -40 720 C 260 720, 355 245, 710 245 C 1020 245, 1110 585, 1480 410"
          stroke="#789B9A"
          strokeOpacity="0.34"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M -40 720 C 260 720, 355 245, 710 245 C 1020 245, 1110 585, 1480 410"
          stroke="#18252D"
          strokeOpacity="0.1"
          strokeWidth="1.2"
          strokeDasharray="10 18"
          strokeLinecap="round"
        />

        {/* Secondary Intersecting Route Arc (desktop/tablet) */}
        <path
          className="hidden sm:block"
          d="M 120 120 C 440 120, 560 660, 960 660 C 1205 660, 1340 530, 1480 510"
          stroke="#D99A91"
          strokeOpacity="0.38"
          strokeWidth="1.75"
          strokeLinecap="round"
        />

        {/* Subtle Location & Intersection Markers */}
        <g>
          <circle cx="710" cy="245" r="14" stroke="#789B9A" strokeOpacity="0.45" strokeWidth="1.25" />
          <circle cx="710" cy="245" r="5" fill="#789B9A" fillOpacity="0.72" />

          <circle cx="1125" cy="492" r="16" stroke="#D99A91" strokeOpacity="0.55" strokeWidth="1.4" />
          <circle cx="1125" cy="492" r="5.5" fill="#C46D4E" fillOpacity="0.7" />

          <circle className="hidden sm:block" cx="355" cy="455" r="11" stroke="#18252D" strokeOpacity="0.24" strokeWidth="1.2" />
          <circle className="hidden sm:block" cx="355" cy="455" r="4" fill="#18252D" fillOpacity="0.5" />

          <circle className="hidden sm:block" cx="960" cy="660" r="12" stroke="#789B9A" strokeOpacity="0.4" strokeWidth="1.2" />
          <circle className="hidden sm:block" cx="960" cy="660" r="4.5" fill="#789B9A" fillOpacity="0.65" />
        </g>
      </svg>
    </div>
  );
}
