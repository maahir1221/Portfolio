'use client';

import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';
import { LiquidGlassSurface } from '@/components/LiquidGlassSurface';

interface WorkThresholdContentProps {
  /** Enable choreographed GSAP entrance inside SelectedWorkSection; keep static inside HeroSection portal */
  animated?: boolean;
}

export function WorkThresholdContent({ animated = false }: WorkThresholdContentProps) {
  const { selectedWork } = PORTFOLIO_CONFIG;
  const headingLines = ['Engineering intelligent', 'systems & crafted', 'interfaces.'];

  const scrollToTarget = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const attr = (name: string) => (animated ? { 'data-work-intro': name } : {});

  return (
    <div className="mx-auto grid w-full max-w-[1699px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
      {/* Left: Dominant Editorial Headline (line-by-line reveal) & Single Sentence */}
      <div className="lg:col-span-7">
        <p
          {...attr('eyebrow')}
          className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C46D4E]"
        >
          {selectedWork.eyebrow}
        </p>

        <h2 className="font-display mt-5 max-w-4xl text-[clamp(2.55rem,4.75vw,4.85rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#302119]">
          {headingLines.map((line) => (
            <span key={line} className="block overflow-hidden pb-1">
              <span {...attr('line')} className="block will-change-transform">
                {line}
              </span>
            </span>
          ))}
        </h2>

        <p
          {...attr('desc')}
          className="mt-5 max-w-xl text-base leading-[1.65] text-[#493326]/85 sm:text-[18px]"
        >
          {selectedWork.description}
        </p>

        <div {...attr('cta')} className="mt-9">
          <a
            href="#work-showcase"
            onClick={(e) => scrollToTarget(e, 'work-showcase')}
            className="group inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#302119]/80 transition-colors duration-200 hover:text-[#C46D4E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C46D4E]"
          >
            <ArrowDown
              size={15}
              className="text-[#C46D4E] transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
            <span>Explore Projects</span>
          </a>
        </div>
      </div>

      {/* Right: Interactive Liquid Glass Project Index Panel */}
      <div {...attr('index-wrap')} className="lg:col-span-5">
        <LiquidGlassSurface
          interactive
          haloSize={155}
          maxMapEdge={720}
          config={{ blurRadius: 1.5, edgeIntensity: 0.018, rimIntensity: 0.03 }}
          className="liquid-glass--light rounded-3xl p-4 sm:p-6"
        >
          <div className="flex items-center justify-between px-3 pb-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#493326]/65">
            <span>Index</span>
            <span>03 Projects</span>
          </div>
          <div className="divide-y divide-[#302119]/10">
            {selectedWork.projects.map((p) => (
              <a
                key={p.id}
                {...attr('index-item')}
                href={`#project-${p.id}`}
                onClick={(e) => scrollToTarget(e, `project-${p.id}`)}
                className="group flex items-center justify-between gap-4 rounded-xl px-3 py-4.5 transition-colors duration-200 hover:bg-[#FFFFFF]/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C46D4E]"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#C46D4E]">
                    {p.number}
                  </span>
                  <div>
                    <span className="font-display block text-xl font-extrabold tracking-[-0.02em] text-[#302119] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 sm:text-2xl">
                      {p.title}
                    </span>
                    <span className="mt-0.5 block text-xs font-medium text-[#493326]/70">
                      {p.category}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-[#493326]/55 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C46D4E]"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </LiquidGlassSurface>
      </div>
    </div>
  );
}
