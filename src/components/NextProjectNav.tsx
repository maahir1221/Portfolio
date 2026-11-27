'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ProjectShowcaseItem } from '@/data/portfolio';
import { useLiquidGlass } from '@/components/LiquidGlassSurface';

interface NextProjectNavProps {
  nextProject: ProjectShowcaseItem;
}

/**
 * Floating interactive Liquid Glass navigation surface at the bottom of
 * project detail pages. Clearly styled as an actionable control rather
 * than a static project information block, with a localized cursor halo.
 */
export function NextProjectNav({ nextProject }: NextProjectNavProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);

  useLiquidGlass(linkRef, {
    refract: true,
    interactive: true,
    haloSize: 160,
    maxMapEdge: 720,
    config: {
      blurRadius: 0.9,
      edgeIntensity: 0.02,
      rimIntensity: 0.036,
      cornerBoost: 0.068,
      rippleEffect: 0.14,
      warp: false,
    },
  });

  return (
    <nav aria-label="Next project navigation" className="mt-16 sm:mt-20">
      <Link
        ref={linkRef}
        href={nextProject.href}
        className="liquid-glass liquid-glass--light liquid-glass--hover liquid-glass-halo group flex w-full items-center justify-between gap-6 rounded-[26px] px-6 py-5 sm:px-9 sm:py-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C46D4E]"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em]">
            <span className="text-[#C46D4E]">Next Project</span>
            <span className="text-[#18252D]/35">·</span>
            <span className="text-[#293A43]/80">{nextProject.number}</span>
          </div>

          <p className="font-display mt-2 truncate text-2xl font-extrabold tracking-[-0.02em] text-[#18252D] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 sm:text-4xl">
            {nextProject.title}
          </p>

          <p className="mt-1 truncate text-sm font-medium text-[#293A43]/82 sm:text-base">
            {nextProject.subtitle}
          </p>
        </div>

        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#18252D]/16 bg-[#FFFFFF]/65 text-[#18252D] shadow-[0_4px_14px_rgba(24,37,45,0.08)] transition-all duration-300 group-hover:border-[#18252D] group-hover:bg-[#18252D] group-hover:text-[#F7F1E7] sm:h-14 sm:w-14">
          <ArrowRight
            size={20}
            strokeWidth={2}
            className="transition-transform duration-300 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </Link>
    </nav>
  );
}
