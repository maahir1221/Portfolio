'use client';

import React from 'react';

/**
 * Static multi-tone atmospheric canvas for Selected Work:
 * - Warm Ivory (#F7F1E7) + Champagne (#E8D6B9) + Dusty Rose (#D99A91)
 *   + Muted Teal (#789B9A) + Soft Blue Grey (#9EADB1) tonal variation so
 *   translucent Liquid Glass cards visibly refract rich warmth & cool depth
 * - Zero cursor tracking, zero scroll listeners, zero continuous animation loops
 */
export function InteractiveWorkBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-clip"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#F7F1E7]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: [
              'radial-gradient(62rem 44rem at 14% 16%, rgba(232, 214, 185, 0.78), transparent 68%)',
              'radial-gradient(42rem 34rem at 82% 24%, rgba(217, 154, 145, 0.34), transparent 64%)',
              'radial-gradient(46rem 36rem at 20% 78%, rgba(120, 155, 154, 0.24), transparent 66%)',
              'radial-gradient(38rem 30rem at 84% 82%, rgba(158, 173, 177, 0.28), transparent 66%)',
              'radial-gradient(52rem 36rem at 52% 48%, rgba(245, 235, 221, 0.7), transparent 72%)',
            ].join(', '),
          }}
        />
        <div className="work-grain-overlay absolute inset-0" />
        {/* Soft lower cream blend melts Work's cool teal/slate washes smoothly into #about */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%]"
          style={{
            background:
              'linear-gradient(to bottom, rgba(247, 241, 231, 0) 0%, rgba(247, 241, 231, 0.72) 58%, #F7F1E7 100%)',
          }}
        />
      </div>
    </div>
  );
}
