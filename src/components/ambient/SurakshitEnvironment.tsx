import React from 'react';

/**
 * SURAKSHIT — Geospatial Atmosphere
 * Delicate topographic contours, subtle coordinate graticule, sparse
 * radar-inspired arcs, and slow Muted Teal / Slate Blue organic fluid shapes.
 */
export function SurakshitEnvironment() {
  return (
    <div className="relative h-full w-full">
      {/* Structured Geospatial Tonal Fields */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(58rem 40rem at 82% 20%, rgba(120, 155, 154, 0.28), transparent 66%)',
            'radial-gradient(48rem 36rem at 14% 24%, rgba(232, 214, 185, 0.72), transparent 68%)',
            'radial-gradient(52rem 38rem at 78% 82%, rgba(41, 58, 67, 0.16), transparent 66%)',
            'radial-gradient(40rem 30rem at 18% 84%, rgba(217, 154, 145, 0.2), transparent 68%)',
          ].join(', '),
        }}
      />

      {/* Slowly Drifting Organic Fluid Silhouettes (GPU transform/opacity only; simplified on mobile) */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        className="ambient-motion ambient-drift-a hidden sm:block absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)]"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M 960 60 C 1170 25, 1360 155, 1345 360 C 1330 555, 1140 665, 935 615 C 740 568, 665 395, 735 235 C 795 105, 835 82, 960 60 Z"
          fill="#789B9A"
          fillOpacity="0.14"
        />
      </svg>

      <svg
        viewBox="0 0 1440 900"
        fill="none"
        className="ambient-motion ambient-drift-b hidden md:block absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)]"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M 190 520 C 340 465, 515 515, 575 655 C 635 795, 500 910, 315 885 C 145 862, 35 745, 75 615 C 98 545, 125 544, 190 520 Z"
          fill="#293A43"
          fillOpacity="0.05"
        />
      </svg>

      {/* Mostly Static Scientific Coordinate Graticule, Topographic Contours & Sparse Radar Arcs */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Subtle Longitude / Latitude Grid */}
        <g stroke="#293A43" strokeOpacity="0.07" strokeWidth="1">
          <line x1="220" y1="0" x2="220" y2="900" />
          <line x1="800" y1="0" x2="800" y2="900" />
          <line x1="1090" y1="0" x2="1090" y2="900" />
          <line x1="1320" y1="0" x2="1320" y2="900" />
          <line x1="0" y1="180" x2="1440" y2="180" />
          <line x1="0" y1="720" x2="1440" y2="720" />
        </g>

        {/* Primary Topographic Elevation Contours (visible through glass edges & navbar) */}
        <g stroke="#293A43" strokeOpacity="0.11" strokeWidth="1.15">
          <path d="M -40 265 C 210 215, 360 85, 640 92 C 885 98, 1020 260, 1280 230 C 1375 218, 1435 190, 1480 165" />
          <path d="M -40 650 C 190 590, 420 715, 690 665 C 945 618, 1130 480, 1480 545" strokeOpacity="0.08" />
        </g>

        {/* Secondary Topographic Contour Lines (softened behind content-heavy lower zone) */}
        <g className="hidden sm:block" stroke="#789B9A" strokeOpacity="0.14" strokeWidth="1.1">
          <path d="M -40 315 C 230 265, 395 140, 655 146 C 885 152, 1025 305, 1295 275 C 1385 265, 1440 240, 1480 215" strokeDasharray="5 7" />
          <path d="M -40 705 C 215 645, 440 765, 710 715 C 965 668, 1155 535, 1480 595" strokeDasharray="4 8" strokeOpacity="0.1" />
        </g>

        {/* Sparse Radar-Inspired Concentric Circles anchored behind right-side glass elements */}
        <g className="hidden sm:block">
          <circle cx="1140" cy="610" r="290" stroke="#293A43" strokeOpacity="0.1" strokeWidth="1" />
          <circle cx="1140" cy="610" r="210" stroke="#789B9A" strokeOpacity="0.22" strokeWidth="1.15" strokeDasharray="6 8" />
          <circle cx="1140" cy="610" r="130" stroke="#C46D4E" strokeOpacity="0.22" strokeWidth="1.15" />
          <circle cx="1140" cy="610" r="5.5" fill="#C46D4E" fillOpacity="0.45" />
        </g>

        {/* Fine Geospatial Coordinate Ticks (placed away from left overview text) */}
        <g stroke="#293A43" strokeOpacity="0.26" strokeWidth="1.2">
          <path d="M 1082 180 H 1098 M 1090 172 V 188" />
          <path d="M 1082 720 H 1098 M 1090 712 V 728" />
        </g>
      </svg>
    </div>
  );
}
