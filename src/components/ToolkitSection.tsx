'use client';

import React from 'react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';
import { ToolkitAiMlCluster } from '@/components/ToolkitAiMlCluster';
import { ToolkitSoftwareCluster } from '@/components/ToolkitSoftwareCluster';
import { ToolkitStudioCluster } from '@/components/ToolkitStudioCluster';
import { CredentialAtelier } from '@/components/CredentialAtelier';

/**
 * Restrained Toolkit section (#toolkit) placeholder aligned seamlessly at the
 * exit of EditorialAboutToToolkitTransition. Continues the warm ivory editorial
 * language, subtle champagne/terracotta ambient lighting, and fine vertical
 * architectural hairlines.
 */
export function ToolkitSection() {
  const { toolkit } = PORTFOLIO_CONFIG;

  return (
    <section
      id="toolkit"
      aria-label="Toolkit"
      className="relative z-10 -mt-[100svh] min-h-[100svh] w-full overflow-x-clip bg-[#F7F1E7] text-[#302119]"
    >
      <div data-toolkit-stage className="relative min-h-[100svh] w-full">
        {/* Continuous Warm Ivory canvas (fades smoothly 0 -> 1 without rectangular clip seam) */}
        <div
          aria-hidden="true"
          data-toolkit-reveal="base"
          className="pointer-events-none absolute inset-0 z-0 bg-[#F7F1E7]"
        />

        {/* Atmospheric Champagne/Terracotta lighting & architectural hairlines (unfold centre-outward) */}
        <div
          aria-hidden="true"
          data-toolkit-reveal="backdrop"
          className="pointer-events-none absolute inset-0 z-0 origin-center"
          style={{
            backgroundImage: [
              'radial-gradient(56rem 40rem at 30% 28%, rgba(232, 214, 185, 0.72), transparent 64%)',
              'radial-gradient(46rem 34rem at 74% 30%, rgba(196, 109, 78, 0.14), transparent 60%)',
              'radial-gradient(50rem 36rem at 52% 72%, rgba(120, 155, 154, 0.14), transparent 64%)',
            ].join(', '),
          }}
        >
          <svg
            viewBox="0 0 1440 900"
            fill="none"
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <g stroke="#18252D" strokeOpacity="0.05" strokeWidth="1" vectorEffect="non-scaling-stroke">
              <line x1="112" y1="0" x2="112" y2="900" />
              <line x1="540" y1="0" x2="540" y2="900" />
              <line x1="1020" y1="0" x2="1020" y2="900" />
              <line x1="1328" y1="0" x2="1328" y2="900" />
            </g>
          </svg>
          <div className="work-grain-overlay absolute inset-0" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-start px-5 pb-20 pt-24 sm:px-8 sm:pb-24 sm:pt-28 lg:px-14">
          <div className="max-w-3xl">
            <p
              data-toolkit-reveal="eyebrow"
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C46D4E]"
            >
              {toolkit.eyebrow}
            </p>

            <h2
              data-toolkit-reveal="heading"
              className="mt-6 origin-center text-[clamp(2.65rem,5.8vw,5.65rem)] leading-[0.98] tracking-[-0.03em] text-[#302119]"
            >
              <span className="font-display block font-extrabold">
                {toolkit.headlineLeading}
              </span>
              <span className="mt-1 block">
                <span className="font-editorial font-normal text-[#493326]/90">
                  {toolkit.headlineMiddle}{' '}
                </span>
                <em className="font-editorial font-medium italic text-[#C46D4E]">
                  {toolkit.headlineAccent}
                </em>
              </span>
            </h2>

            <p
              data-toolkit-reveal="description"
              className="mt-7 max-w-lg text-base leading-[1.75] text-[#493326]/85 sm:text-lg"
            >
              {toolkit.description}
            </p>
          </div>

          {/* Category 01: AI & ML Cluster, Category 02: Software & Architecture, Category 03: Creative Studio */}
          <div
            data-toolkit-reveal="categories"
            className="mt-12 space-y-14 border-t border-[#302119]/12 pt-9 sm:space-y-16"
          >
            <ToolkitAiMlCluster />

            <div className="border-t border-[#302119]/10 pt-12 sm:pt-14">
              <ToolkitSoftwareCluster />
            </div>

            <div className="border-t border-[#302119]/10 pt-12 sm:pt-14">
              <ToolkitStudioCluster />
            </div>

            <div className="border-t border-[#302119]/10 pt-12 sm:pt-14">
              <CredentialAtelier />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
