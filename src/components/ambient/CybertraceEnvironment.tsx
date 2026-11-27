import React from 'react';

/**
 * CYBERTRACE — Minimal Digital Architecture
 * Clean editorial structural design system: thin architectural grid lines,
 * calibrated geometric framing, restrained stepped connection paths with
 * sparse pinpoint nodes, soft Slate / Midnight washes, and subtle
 * Terracotta / Muted Teal accents. Zero matrix code, neon, or HUD clutter.
 */
export function CybertraceEnvironment() {
  return (
    <div className="relative h-full w-full">
      {/* Subtle Layered Slate & Soft Blue Grey Lighting Fields */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(54rem 38rem at 80% 24%, rgba(41, 58, 67, 0.16), transparent 66%)',
            'radial-gradient(48rem 34rem at 18% 72%, rgba(158, 173, 177, 0.24), transparent 66%)',
            'radial-gradient(42rem 30rem at 24% 18%, rgba(232, 214, 185, 0.64), transparent 68%)',
            'radial-gradient(36rem 28rem at 82% 84%, rgba(120, 155, 154, 0.16), transparent 66%)',
          ].join(', '),
        }}
      />

      {/* Almost-Imperceptible Fluid Depth Form (GPU-only, omitted on small screens) */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        className="ambient-motion ambient-breathe hidden md:block absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)]"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M 880 120 C 1095 95, 1300 225, 1295 430 C 1290 630, 1110 755, 905 715 C 725 680, 645 505, 700 325 C 745 180, 775 135, 880 120 Z"
          fill="#9EADB1"
          fillOpacity="0.13"
        />
      </svg>

      {/* Mostly Static Architectural Grid & Precision Structural Outlines */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Architectural Column & Baseline Grid */}
        <g stroke="#18252D" strokeOpacity="0.065" strokeWidth="1">
          <line x1="140" y1="0" x2="140" y2="900" />
          <line x1="480" y1="0" x2="480" y2="900" />
          <line x1="960" y1="0" x2="960" y2="900" />
          <line x1="1300" y1="0" x2="1300" y2="900" />
          <line x1="0" y1="150" x2="1440" y2="150" />
          <line x1="0" y1="540" x2="1440" y2="540" />
          <line x1="0" y1="780" x2="1440" y2="780" />
        </g>

        {/* Structured Geometric Planes (cross cleanly behind Liquid Glass rims) */}
        <g className="hidden sm:block" stroke="#293A43" strokeOpacity="0.14" strokeWidth="1">
          <rect x="860" y="95" width="440" height="685" rx="22" />
          <rect x="140" y="150" width="820" height="390" rx="16" strokeOpacity="0.09" />
        </g>

        {/* Calibrated Corner Registration Brackets */}
        <g stroke="#293A43" strokeOpacity="0.28" strokeWidth="1.4">
          <path d="M 140 176 V 150 H 166" />
          <path d="M 1274 95 H 1300 V 121" />
          <path d="M 140 754 V 780 H 166" />
          <path d="M 1274 780 H 1300 V 754" />
        </g>

        {/* Restrained Orthogonal Connection Paths & Sparse Anchors */}
        <g className="hidden sm:block">
          <path
            d="M 140 540 H 480 V 150 H 960"
            stroke="#789B9A"
            strokeOpacity="0.34"
            strokeWidth="1.25"
          />
          <path
            d="M 960 540 H 1300 V 780"
            stroke="#C46D4E"
            strokeOpacity="0.3"
            strokeWidth="1.25"
          />
          <circle cx="480" cy="150" r="4" fill="#789B9A" fillOpacity="0.6" />
          <circle cx="960" cy="150" r="4" fill="#293A43" fillOpacity="0.55" />
          <circle cx="960" cy="540" r="4.5" fill="#C46D4E" fillOpacity="0.62" />
          <circle cx="480" cy="540" r="3.5" fill="#9EADB1" fillOpacity="0.8" />
        </g>
      </svg>
    </div>
  );
}
