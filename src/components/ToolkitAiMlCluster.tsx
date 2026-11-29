'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';
import { useLiquidGlass } from '@/components/LiquidGlassSurface';
import { ToolkitShaderEnvironment } from '@/components/ToolkitShaderEnvironment';

type ClusterItem = (typeof PORTFOLIO_CONFIG)['toolkit']['aiMlCluster']['items'][number];
type TechId = ClusterItem['id'];

function TechnologyIdentityMark({ id, isActive }: { id: TechId; isActive: boolean }) {
  const accent = isActive ? '#C46D4E' : '#493326';
  const ink = '#302119';

  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="h-10 w-10 shrink-0" aria-hidden="true">
          <path
            d="M17.8 5C12.9 5 13.2 7.1 13.2 7.1V10.4H18V11.6H10.5C10.5 11.6 7 11.2 7 16.2C7 21.2 10.1 21 10.1 21H12.2V18.3C12.2 18.3 12 15.2 15.2 15.2H20.8C20.8 15.2 23.6 15.2 23.6 12.5V7.9C23.6 7.9 24.1 5 17.8 5Z"
            stroke={ink}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="15.5" cy="8.2" r="1.05" fill={accent} />
          <path
            d="M18.2 31C23.1 31 22.8 28.9 22.8 28.9V25.6H18V24.4H25.5C25.5 24.4 29 24.8 29 19.8C29 14.8 25.9 15 25.9 15H23.8V17.7C23.8 17.7 24 20.8 20.8 20.8H15.2C15.2 20.8 12.4 20.8 12.4 23.5V28.1C12.4 28.1 11.9 31 18.2 31Z"
            stroke={accent}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="20.5" cy="27.8" r="1.05" fill={ink} />
        </svg>
      );
    case 'numpy':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path
            d="M16 4.5L26 10.2V21.8L16 27.5L6 21.8V10.2L16 4.5Z"
            stroke={ink}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M16 16V27.5M16 16L26 10.2M16 16L6 10.2" stroke={ink} strokeOpacity="0.4" strokeWidth="1.2" />
          <path d="M11 7.4L21 13.1V18.9" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'pandas':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7 shrink-0" aria-hidden="true">
          <rect x="8.5" y="6" width="2.6" height="8" rx="1.3" fill={ink} />
          <rect x="8.5" y="16.5" width="2.6" height="2.6" rx="1.3" fill={accent} />
          <rect x="8.5" y="21.5" width="2.6" height="4.5" rx="1.3" fill={ink} fillOpacity="0.7" />
          <rect x="14.7" y="4.5" width="2.6" height="17" rx="1.3" fill={ink} fillOpacity="0.85" />
          <rect x="14.7" y="23.8" width="2.6" height="2.6" rx="1.3" fill={accent} />
          <rect x="20.9" y="10" width="2.6" height="16" rx="1.3" fill={ink} fillOpacity="0.65" />
        </svg>
      );
    case 'scikit-learn':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7 shrink-0" aria-hidden="true">
          <circle cx="10.5" cy="11.5" r="3.4" stroke={ink} strokeWidth="1.4" />
          <circle cx="21.5" cy="20.5" r="3.4" stroke={accent} strokeWidth="1.5" />
          <path d="M7 22.5C11.5 17 20.5 15 25 9.5" stroke={ink} strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'machine-learning':
      return (
        <span className="font-editorial text-xl font-medium italic tracking-tight text-[#C46D4E]" aria-hidden="true">
          ML
        </span>
      );
    case 'artificial-intelligence':
      return (
        <span className="font-editorial text-lg font-medium italic tracking-tight text-[#4E7372]" aria-hidden="true">
          AI
        </span>
      );
  }
}

interface StillLifeGlassObjectProps {
  item: ClusterItem;
  borderRadius: string;
  haloSize?: number;
  isActive: boolean;
  hasOtherActive: boolean;
  enterIndex: number;
  entered: boolean;
  onSelect: (id: TechId) => void;
  onArrowNav: (id: TechId, dir: 1 | -1) => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
  className?: string;
  children: React.ReactNode;
}

/**
 * Individual sculptural object using the exact site-wide `.liquid-glass-card.liquid-glass-halo`
 * material + `useLiquidGlass` Chromium SVG displacement pipeline used in Work & About cards.
 */
function StillLifeGlassObject({
  item,
  borderRadius,
  haloSize = 155,
  isActive,
  hasOtherActive,
  enterIndex,
  entered,
  onSelect,
  onArrowNav,
  buttonRef,
  className = '',
  children,
}: StillLifeGlassObjectProps) {
  const localRef = useRef<HTMLButtonElement | null>(null);

  useLiquidGlass(localRef, {
    refract: true,
    interactive: true,
    haloSize,
    maxMapEdge: 720,
    config: {
      blurRadius: 0.55,
      edgeIntensity: 0.038,
      edgeDistance: 0.2,
      rimIntensity: 0.048,
      rimDistance: 0.85,
      baseIntensity: 0.026,
      baseDistance: 0.14,
      cornerBoost: 0.055,
      rippleEffect: 0.14,
      warp: true,
    },
  });

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      onArrowNav(item.id, 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      onArrowNav(item.id, -1);
    }
  };

  return (
    <button
      ref={(el) => {
        localRef.current = el;
        buttonRef(el);
      }}
      type="button"
      onMouseEnter={() => onSelect(item.id)}
      onClick={() => onSelect(item.id)}
      onFocus={() => onSelect(item.id)}
      onKeyDown={handleKeyDown}
      aria-pressed={isActive}
      style={{
        borderRadius,
        transitionDelay: entered ? `${enterIndex * 45}ms` : '0ms',
      }}
      className={`about-glass-interactive liquid-glass-card liquid-glass-halo group block cursor-pointer text-left transition-[transform,opacity,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:scale-[1.016] hover:opacity-100 motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C46D4E] ${
        isActive
          ? 'opacity-100 -translate-y-0.5 scale-[1.012] ring-1 ring-[#C46D4E]/45'
          : hasOtherActive
            ? 'opacity-[0.88]'
            : 'opacity-100'
      } ${entered ? 'translate-y-0' : 'translate-y-3'} ${className}`}
    >
      {/* Curving specular hover sheen matching Chapter 04 Liquid Glass showcase */}
      <span aria-hidden="true" className="about-glass-sheen" />
      <div className="relative z-10 h-full w-full">{children}</div>
    </button>
  );
}

/**
 * Phase 1: Full-width editorial technology still-life for `01 — AI & Machine Learning`.
 * Eliminates sidebar-and-cards composition in favor of a curated asymmetrical arrangement
 * built directly on the portfolio's crystal Liquid Glass card system.
 */
export function ToolkitAiMlCluster() {
  const { aiMlCluster } = PORTFOLIO_CONFIG.toolkit;
  const items = aiMlCluster.items;
  const [activeId, setActiveId] = useState<TechId>('python');
  const [entered, setEntered] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Partial<Record<TechId, HTMLButtonElement | null>>>({});
  const readoutTitleId = useId();

  const byId = Object.fromEntries(items.map((item) => [item.id, item])) as Record<
    TechId,
    ClusterItem
  >;
  const activeItem = byId[activeId];

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      setEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleArrowNav = (currentId: TechId, dir: 1 | -1) => {
    const idx = items.findIndex((item) => item.id === currentId);
    if (idx === -1) return;
    const next = items[(idx + dir + items.length) % items.length];
    setActiveId(next.id);
    buttonRefs.current[next.id]?.focus();
  };

  return (
    <div ref={rootRef} data-toolkit-reveal="card" data-ai-ml-cluster className="relative w-full">
      {/* Compact Top Editorial Header + Integrated Active Caption Strip (zero permanent sidebar) */}
      <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C46D4E]">
            {aiMlCluster.eyebrow}
          </p>
          <h3 className="font-editorial mt-2.5 text-3xl font-medium tracking-[-0.02em] text-[#302119] sm:text-[2.35rem]">
            {aiMlCluster.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#493326]/80 sm:text-[15px]">
            {aiMlCluster.subtitle}
          </p>
        </div>

        {/* Fixed-height editorial caption (non-hover-only readout, 0px layout shift on selection) */}
        <div
          aria-live="polite"
          aria-labelledby={readoutTitleId}
          data-active-tech-readout={activeItem.id}
          className="min-h-[82px] border-l border-[#C46D4E]/45 pl-4 lg:col-span-6"
        >
          <div className="flex items-baseline gap-2.5">
            <span
              id={readoutTitleId}
              className="font-editorial text-xl font-medium tracking-[-0.015em] text-[#302119]"
            >
              {activeItem.name}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C46D4E]">
              · {activeItem.role}
            </span>
          </div>
          <p className="mt-1.5 max-w-[54ch] text-sm leading-[1.65] text-[#493326]/88">
            {activeItem.description}
          </p>
        </div>
      </div>

      {/* Full-Width Editorial Still-Life Stage with Warm Ambient ShaderGradient Behind Glass */}
      <div className="relative mt-9 sm:mt-11">
        <ToolkitShaderEnvironment />

        <div
          role="group"
          aria-label="AI and Machine Learning technologies"
          className="mx-auto grid w-full grid-cols-1 items-start gap-4 sm:grid-cols-2 sm:gap-5 lg:w-fit lg:grid-cols-[325px_216px_248px] lg:gap-5"
        >
          {/* 1. Primary Anchor: Python (tall upright vessel anchored left of cluster center) */}
          <StillLifeGlassObject
            item={byId.python}
            borderRadius="36px"
            haloSize={195}
            isActive={activeId === 'python'}
            hasOtherActive={activeId !== 'python'}
            enterIndex={0}
            entered={entered}
            onSelect={setActiveId}
            onArrowNav={handleArrowNav}
            buttonRef={(el) => {
              buttonRefs.current.python = el;
            }}
            className="relative z-10 min-h-[240px] sm:col-span-2 lg:col-start-1 lg:col-span-1 lg:row-start-1 lg:row-span-2 lg:mt-7 lg:min-h-[276px]"
          >
            <div className="flex h-full flex-col justify-between p-7">
              <div className="flex items-start justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#302119]/10 bg-[#F7F1E7]/50">
                  <TechnologyIdentityMark id="python" isActive={activeId === 'python'} />
                </span>
                <span
                  className={`font-sans text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors duration-200 ${
                    activeId === 'python' ? 'text-[#C46D4E]' : 'text-[#493326]/60'
                  }`}
                >
                  01 · Py
                </span>
              </div>

              <div className="mt-14">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#493326]/70">
                  {byId.python.role}
                </span>
                <span className="font-editorial mt-1 block text-4xl font-medium tracking-[-0.025em] text-[#302119] sm:text-[2.55rem]">
                  {byId.python.name}
                </span>
              </div>
            </div>
          </StillLifeGlassObject>

          {/* 2. Upper Secondary Capsule: NumPy (refined controlled horizontal proportion upper-right of Python) */}
          <StillLifeGlassObject
            item={byId.numpy}
            borderRadius="9999px"
            haloSize={165}
            isActive={activeId === 'numpy'}
            hasOtherActive={activeId !== 'numpy'}
            enterIndex={1}
            entered={entered}
            onSelect={setActiveId}
            onArrowNav={handleArrowNav}
            buttonRef={(el) => {
              buttonRefs.current.numpy = el;
            }}
            className="relative z-10 lg:col-start-2 lg:col-span-2 lg:row-start-1 lg:w-[308px] lg:justify-self-start"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#302119]/10 bg-[#F7F1E7]/45">
                  <TechnologyIdentityMark id="numpy" isActive={activeId === 'numpy'} />
                </span>
                <div>
                  <span className="block whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.16em] text-[#493326]/70">
                    {byId.numpy.role}
                  </span>
                  <span className="font-editorial block text-2xl font-medium leading-tight tracking-[-0.02em] text-[#302119]">
                    {byId.numpy.name}
                  </span>
                </div>
              </div>
              <span
                className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                  activeId === 'numpy' ? 'text-[#C46D4E]' : 'text-[#493326]/55'
                }`}
              >
                Np
              </span>
            </div>
          </StillLifeGlassObject>

          {/* 3. Secondary Data Vessel: Pandas (compact proportion nested diagonally below NumPy) */}
          <StillLifeGlassObject
            item={byId.pandas}
            borderRadius="28px"
            haloSize={150}
            isActive={activeId === 'pandas'}
            hasOtherActive={activeId !== 'pandas'}
            enterIndex={2}
            entered={entered}
            onSelect={setActiveId}
            onArrowNav={handleArrowNav}
            buttonRef={(el) => {
              buttonRefs.current.pandas = el;
            }}
            className="relative z-10 lg:col-start-2 lg:row-start-2 lg:min-h-[170px]"
          >
            <div className="flex h-full flex-col justify-between p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#302119]/10 bg-[#F7F1E7]/45">
                  <TechnologyIdentityMark id="pandas" isActive={activeId === 'pandas'} />
                </span>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                    activeId === 'pandas' ? 'text-[#C46D4E]' : 'text-[#493326]/55'
                  }`}
                >
                  Pd
                </span>
              </div>
              <div className="mt-7">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#493326]/70">
                  {byId.pandas.role}
                </span>
                <span className="font-editorial mt-0.5 block text-2xl font-medium tracking-[-0.02em] text-[#302119]">
                  {byId.pandas.name}
                </span>
              </div>
            </div>
          </StillLifeGlassObject>

          {/* 4. Balanced Right Counterweight: Scikit-learn (vertically balanced along right edge of cluster) */}
          <StillLifeGlassObject
            item={byId['scikit-learn']}
            borderRadius="32px"
            haloSize={155}
            isActive={activeId === 'scikit-learn'}
            hasOtherActive={activeId !== 'scikit-learn'}
            enterIndex={3}
            entered={entered}
            onSelect={setActiveId}
            onArrowNav={handleArrowNav}
            buttonRef={(el) => {
              buttonRefs.current['scikit-learn'] = el;
            }}
            className="relative z-10 lg:col-start-3 lg:row-start-2 lg:mt-3 lg:min-h-[192px]"
          >
            <div className="flex h-full flex-col justify-between p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#302119]/10 bg-[#F7F1E7]/45">
                  <TechnologyIdentityMark
                    id="scikit-learn"
                    isActive={activeId === 'scikit-learn'}
                  />
                </span>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                    activeId === 'scikit-learn' ? 'text-[#C46D4E]' : 'text-[#493326]/55'
                  }`}
                >
                  Sk
                </span>
              </div>
              <div className="mt-9">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#493326]/70">
                  {byId['scikit-learn'].role}
                </span>
                <span className="font-editorial mt-0.5 block text-2xl font-medium tracking-[-0.02em] text-[#302119]">
                  {byId['scikit-learn'].name}
                </span>
              </div>
            </div>
          </StillLifeGlassObject>

          {/* 5. Conceptual Object: Machine Learning (integrated directly beneath Python within lower cluster core) */}
          <StillLifeGlassObject
            item={byId['machine-learning']}
            borderRadius="9999px"
            haloSize={130}
            isActive={activeId === 'machine-learning'}
            hasOtherActive={activeId !== 'machine-learning'}
            enterIndex={4}
            entered={entered}
            onSelect={setActiveId}
            onArrowNav={handleArrowNav}
            buttonRef={(el) => {
              buttonRefs.current['machine-learning'] = el;
            }}
            className="relative z-10 w-fit lg:col-start-1 lg:row-start-3 lg:mt-3 lg:justify-self-end"
          >
            <div className="flex items-center gap-3.5 px-5 py-3 pr-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#302119]/12 bg-[#F7F1E7]/50">
                <TechnologyIdentityMark
                  id="machine-learning"
                  isActive={activeId === 'machine-learning'}
                />
              </span>
              <div>
                <span className="font-display block whitespace-nowrap text-[13px] font-bold tracking-[-0.01em] text-[#302119]">
                  {byId['machine-learning'].name}
                </span>
                <span className="block text-[9.5px] font-medium uppercase tracking-[0.14em] text-[#493326]/70">
                  {byId['machine-learning'].role}
                </span>
              </div>
            </div>
          </StillLifeGlassObject>

          {/* 6. Conceptual Object: Artificial Intelligence (integrated lower counterweight completing dialogue with ML) */}
          <StillLifeGlassObject
            item={byId['artificial-intelligence']}
            borderRadius="20px"
            haloSize={135}
            isActive={activeId === 'artificial-intelligence'}
            hasOtherActive={activeId !== 'artificial-intelligence'}
            enterIndex={5}
            entered={entered}
            onSelect={setActiveId}
            onArrowNav={handleArrowNav}
            buttonRef={(el) => {
              buttonRefs.current['artificial-intelligence'] = el;
            }}
            className="relative z-10 w-fit lg:col-start-2 lg:col-span-2 lg:row-start-3 lg:justify-self-start"
          >
            <div className="flex items-center gap-4 px-5 py-3.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#302119]/12 bg-[#F7F1E7]/50">
                <TechnologyIdentityMark
                  id="artificial-intelligence"
                  isActive={activeId === 'artificial-intelligence'}
                />
              </span>
              <div>
                <span className="font-editorial block whitespace-nowrap text-xl font-medium leading-none tracking-[-0.015em] text-[#302119]">
                  {byId['artificial-intelligence'].name}
                </span>
                <span className="mt-1 block text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#4E7372]">
                  {byId['artificial-intelligence'].role}
                </span>
              </div>
            </div>
          </StillLifeGlassObject>
        </div>
      </div>
    </div>
  );
}
