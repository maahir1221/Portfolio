import React from 'react';

/**
 * Continuous multi-chapter atmospheric canvas for #about.
 * Static gradient field stays free of expensive full-height scale transforms,
 * while lightweight viewport-sized radial aura washes drift & parallax per chapter
 * cleanly on the GPU using radial gradients (zero CSS filter: blur() cost).
 */
export function AboutAmbientEnvironment() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-clip"
    >
      {/* Progressive entry container: top vertical feather + scroll-linked opacity fade-in */}
      <div
        data-about-ambient-canvas
        className="absolute inset-0 will-change-[opacity]"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0px, rgba(0, 0, 0, 0.3) 130px, rgba(0, 0, 0, 0.85) 260px, black 400px)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0px, rgba(0, 0, 0, 0.3) 130px, rgba(0, 0, 0, 0.85) 260px, black 400px)',
        }}
      >
        {/* Static base colour-temperature field across all 5 narrative chapters */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: [
              'radial-gradient(64rem 46rem at 14% 7%, rgba(232, 214, 185, 0.72), transparent 68%)',
              'radial-gradient(50rem 38rem at 86% 20%, rgba(217, 154, 145, 0.25), transparent 66%)',
              'radial-gradient(68rem 52rem at 78% 46%, rgba(120, 155, 154, 0.24), transparent 68%)',
              'radial-gradient(56rem 42rem at 18% 54%, rgba(158, 173, 177, 0.28), transparent 68%)',
              'radial-gradient(54rem 40rem at 22% 72%, rgba(232, 214, 185, 0.54), transparent 68%)',
              'radial-gradient(62rem 48rem at 74% 92%, rgba(232, 214, 185, 0.72), transparent 66%)',
            ].join(', '),
          }}
        />

        {/* Reactive Chapter-Scoped Ambient Depth Auras (scroll parallax + subtle scale; closest-side eliminates edge seams) */}
        <div
          data-ambient-orb="warm-curiosity"
          className="about-gpu-layer pointer-events-none absolute -left-36 top-6 h-[48rem] w-[48rem] opacity-75"
        style={{
          contain: 'layout style',
          background:
            'radial-gradient(closest-side, rgba(232, 214, 185, 0.72) 0%, rgba(217, 154, 145, 0.2) 52%, transparent 100%)',
        }}
      />

      <div
        data-ambient-orb="rose-inspiration"
        className="about-gpu-layer pointer-events-none absolute -right-32 top-[19%] h-[46rem] w-[46rem] opacity-70"
        style={{
          contain: 'layout style',
          background:
            'radial-gradient(closest-side, rgba(217, 154, 145, 0.32) 0%, rgba(232, 214, 185, 0.38) 48%, transparent 100%)',
        }}
      />

      {/* Strong Muted Teal + Blue Grey shift peaking through Chapter 03 Discovery */}
      <div
        data-ambient-orb="teal-discovery"
        className="about-gpu-layer pointer-events-none absolute left-[4%] top-[39%] h-[48rem] w-[90%] opacity-85"
        style={{
          contain: 'layout style',
          background:
            'radial-gradient(closest-side, rgba(120, 155, 154, 0.34) 0%, rgba(158, 173, 177, 0.24) 48%, transparent 100%)',
        }}
      />

      {/* Warm Champagne + Terracotta aura anchoring Chapter 05 Aspiration */}
      <div
        data-ambient-orb="champagne-aspiration"
        className="about-gpu-layer pointer-events-none absolute -bottom-16 -right-16 h-[50rem] w-[54rem] opacity-85"
        style={{
          contain: 'layout style',
          background:
            'radial-gradient(closest-side, rgba(232, 214, 185, 0.78) 0%, rgba(217, 154, 145, 0.24) 48%, transparent 100%)',
        }}
      />

      {/* Continuous Vertical Architectural Hairlines & Editorial Spine */}
      <svg
        viewBox="0 0 1440 4200"
        fill="none"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <g stroke="#18252D" strokeOpacity="0.055" strokeWidth="1" vectorEffect="non-scaling-stroke">
          <line x1="112" y1="0" x2="112" y2="4200" />
          <line x1="540" y1="0" x2="540" y2="4200" />
          <line x1="1020" y1="0" x2="1020" y2="4200" />
          <line x1="1328" y1="0" x2="1328" y2="4200" />
        </g>

        <path
          data-parallax-curve
          className="about-gpu-layer hidden sm:block"
          d="M 112 220 C 460 320, 980 420, 1180 760 C 1340 1030, 320 1320, 340 1780 C 360 2220, 1180 2380, 1080 2840 C 990 3250, 260 3420, 480 3980"
          stroke="#789B9A"
          strokeOpacity="0.28"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Subtle static paper micro-sheen matching Selected Work */}
      <div className="work-grain-overlay absolute inset-0" />
      </div>
    </div>
  );
}
