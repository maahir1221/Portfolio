'use client';

import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';
import { useLiquidGlass } from '@/components/LiquidGlassSurface';
import { ToolkitShaderEnvironment } from '@/components/ToolkitShaderEnvironment';

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

type SoftwareItem = (typeof PORTFOLIO_CONFIG)['toolkit']['softwareCluster']['items'][number];
type SoftwareTechId = SoftwareItem['id'];

function SoftwareIdentityMark({ id, isActive }: { id: SoftwareTechId; isActive: boolean }) {
  const accent = isActive ? '#5A7E7D' : '#493326';
  const warmAccent = isActive ? '#C46D4E' : '#493326';
  const ink = '#302119';

  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="h-9 w-9 shrink-0" aria-hidden="true">
          <circle cx="18" cy="18" r="2.3" fill={accent} />
          <ellipse
            cx="18"
            cy="18"
            rx="12.5"
            ry="4.8"
            stroke={ink}
            strokeWidth="1.35"
          />
          <ellipse
            cx="18"
            cy="18"
            rx="12.5"
            ry="4.8"
            transform="rotate(60 18 18)"
            stroke={ink}
            strokeOpacity="0.82"
            strokeWidth="1.35"
          />
          <ellipse
            cx="18"
            cy="18"
            rx="12.5"
            ry="4.8"
            transform="rotate(120 18 18)"
            stroke={accent}
            strokeWidth="1.35"
          />
        </svg>
      );
    case 'typescript':
      return (
        <span
          className={`font-display text-xs font-bold tracking-tight transition-colors duration-200 ${
            isActive ? 'text-[#5A7E7D]' : 'text-[#302119]'
          }`}
          aria-hidden="true"
        >
          TS
        </span>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6 shrink-0" aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" stroke={ink} strokeWidth="1.35" />
          <path
            d="M12.2 21V11.2L22 23.6M19.8 11.2V16.8"
            stroke={accent}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <span
          className={`font-display text-xs font-bold tracking-tight transition-colors duration-200 ${
            isActive ? 'text-[#C46D4E]' : 'text-[#302119]'
          }`}
          aria-hidden="true"
        >
          JS
        </span>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6 shrink-0" aria-hidden="true">
          <path
            d="M16 10.5C13.2 10.5 11.4 11.9 10.7 14.7C11.8 13.3 13 12.8 14.4 13.2C15.2 13.4 15.8 14 16.5 14.7C17.6 15.8 18.8 17 21.5 17C24.3 17 26.1 15.6 26.8 12.8C25.7 14.2 24.5 14.7 23.1 14.3C22.3 14.1 21.7 13.5 21 12.8C19.9 11.7 18.7 10.5 16 10.5ZM10.5 17C7.7 17 5.9 18.4 5.2 21.2C6.3 19.8 7.5 19.3 8.9 19.7C9.7 19.9 10.3 20.5 11 21.2C12.1 22.3 13.3 23.5 16 23.5C18.8 23.5 20.6 22.1 21.3 19.3C20.2 20.7 19 21.2 17.6 20.8C16.8 20.6 16.2 20 15.5 19.3C14.4 18.2 13.2 17 10.5 17Z"
            stroke={accent}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7 shrink-0" aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" stroke={ink} strokeOpacity="0.85" strokeWidth="1.35" />
          <path
            d="M17.2 9.5L11.8 17.2H15.8L14.8 22.5L20.2 14.8H16.2L17.2 9.5Z"
            stroke={warmAccent}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'git-github':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6 shrink-0" aria-hidden="true">
          <circle cx="10.5" cy="9.5" r="2.2" stroke={ink} strokeWidth="1.35" />
          <circle cx="10.5" cy="22.5" r="2.2" stroke={ink} strokeWidth="1.35" />
          <circle cx="21.5" cy="13.5" r="2.2" stroke={accent} strokeWidth="1.45" />
          <path
            d="M10.5 11.7V20.3M10.5 19C10.5 15.8 14.2 13.5 19.3 13.5"
            stroke={ink}
            strokeOpacity="0.75"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

interface ArchitecturalGlassObjectProps {
  item: SoftwareItem;
  borderRadius: string;
  haloSize?: number;
  isActive: boolean;
  hasOtherActive: boolean;
  onSelect: (id: SoftwareTechId) => void;
  onArrowNav: (id: SoftwareTechId, dir: 1 | -1) => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
  className?: string;
  children: React.ReactNode;
}

/**
 * Interactive Liquid Glass architectural object reusing the verified Collection 01
 * convex-dome + widened bevel SVG displacement filter configuration so underlying
 * ShaderGradient contours bend visibly across both interiors and curved borders.
 */
function ArchitecturalGlassObject({
  item,
  borderRadius,
  haloSize = 155,
  isActive,
  hasOtherActive,
  onSelect,
  onArrowNav,
  buttonRef,
  className = '',
  children,
}: ArchitecturalGlassObjectProps) {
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
      style={{ borderRadius }}
      className={`about-glass-interactive liquid-glass-card liquid-glass-halo group block cursor-pointer text-left transition-[transform,opacity,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:scale-[1.014] hover:opacity-100 motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#789B9A] ${
        isActive
          ? 'opacity-100 -translate-y-0.5 scale-[1.01] ring-1 ring-[#789B9A]/65'
          : hasOtherActive
            ? 'opacity-[0.88]'
            : 'opacity-100'
      } ${className}`}
    >
      <span aria-hidden="true" className="about-glass-sheen" />
      <div className="relative z-10 h-full w-full">{children}</div>
    </button>
  );
}

/**
 * Collection 02 (`02 / SOFTWARE & ARCHITECTURE`):
 * Architectural two-wing composition (React frontend stack on the left/center,
 * separated FastAPI backend pillar on the right, and Git & GitHub infrastructure
 * beam along the lower foundation) set above a Muted Teal ShaderGradient field.
 * Scroll-driven architectural assembly unfolds progressively on outer stage wrappers.
 */
export function ToolkitSoftwareCluster() {
  const { softwareCluster } = PORTFOLIO_CONFIG.toolkit;
  const items = softwareCluster.items;
  const [activeId, setActiveId] = useState<SoftwareTechId>('react');
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Partial<Record<SoftwareTechId, HTMLButtonElement | null>>>({});
  const readoutTitleId = useId();

  const byId = Object.fromEntries(items.map((item) => [item.id, item])) as Record<
    SoftwareTechId,
    SoftwareItem
  >;
  const activeItem = byId[activeId];

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(prefers-reduced-motion: no-preference) and (min-width: 1024px)',
        isCompact: '(prefers-reduced-motion: no-preference) and (max-width: 1023px)',
      },
      (matchCtx) => {
        const isDesktop = Boolean(matchCtx.conditions?.isDesktop);
        const header = root.querySelector<HTMLElement>('[data-sw-stage="header"]');
        const reactStage = root.querySelector<HTMLElement>('[data-sw-stage="react"]');
        const tsStage = root.querySelector<HTMLElement>('[data-sw-stage="typescript"]');
        const jsStage = root.querySelector<HTMLElement>('[data-sw-stage="javascript"]');
        const nextStage = root.querySelector<HTMLElement>('[data-sw-stage="nextjs"]');
        const tailwindStage = root.querySelector<HTMLElement>('[data-sw-stage="tailwind"]');
        const fastapiStage = root.querySelector<HTMLElement>('[data-sw-stage="fastapi"]');
        const gitStage = root.querySelector<HTMLElement>('[data-sw-stage="git"]');

        const animatedNodes = [
          header,
          reactStage,
          tsStage,
          jsStage,
          nextStage,
          tailwindStage,
          fastapiStage,
          gitStage,
        ].filter((el): el is HTMLElement => Boolean(el));

        const toggleWillChange = (active: boolean) => {
          for (const el of animatedNodes) {
            el.style.willChange = active ? 'transform, opacity' : 'auto';
          }
        };

        const ctx = gsap.context(() => {
          const stages: Array<{
            el: HTMLElement | null;
            from: gsap.TweenVars;
            at: number;
            duration: number;
          }> = [
            { el: header, from: { opacity: 0, y: 16 }, at: 0.0, duration: 0.22 },
            // Stage 1: Foundation anchor (React architectural centerpiece)
            { el: reactStage, from: { opacity: 0, y: 26, scale: 0.955 }, at: 0.06, duration: 0.28 },
            // Stage 2: Type & Language layer (TypeScript crown + JavaScript left wing)
            {
              el: tsStage,
              from: { opacity: 0, y: -18, x: -10, scale: 0.97 },
              at: 0.2,
              duration: 0.26,
            },
            {
              el: jsStage,
              from: { opacity: 0, x: -24, y: 12, scale: 0.97 },
              at: 0.26,
              duration: 0.26,
            },
            // Stage 3: Interface architecture & design system (Next.js + Tailwind)
            {
              el: nextStage,
              from: { opacity: 0, y: 22, x: 10, scale: 0.97 },
              at: 0.4,
              duration: 0.26,
            },
            {
              el: tailwindStage,
              from: { opacity: 0, x: -20, scale: 0.96 },
              at: 0.45,
              duration: 0.25,
            },
            // Stage 4: Separated right backend wing (FastAPI)
            {
              el: fastapiStage,
              from: { opacity: 0, x: 28, y: 18, scale: 0.965 },
              at: 0.58,
              duration: 0.27,
            },
            // Stage 5: Lower workflow foundation beam (Git & GitHub)
            { el: gitStage, from: { opacity: 0, y: 20, scale: 0.97 }, at: 0.72, duration: 0.28 },
          ];

          const tl = gsap.timeline({
            defaults: { ease: 'power2.out', force3D: true },
            scrollTrigger: {
              trigger: root,
              start: isDesktop ? 'top 90%' : 'top 92%',
              end: isDesktop ? 'top 14%' : 'bottom 88%',
              scrub: 0.45,
              refreshPriority: -1,
              invalidateOnRefresh: true,
              onToggle: ({ isActive }) => toggleWillChange(isActive),
              onLeave: () => toggleWillChange(false),
              onLeaveBack: () => toggleWillChange(false),
            },
          });

          for (const stage of stages) {
            if (!stage.el) continue;
            tl.fromTo(
              stage.el,
              stage.from,
              {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                duration: stage.duration,
              },
              stage.at,
            );
          }

          // Ensure full normalized [0..1] duration even if any optional stage is absent
          tl.to({}, { duration: 0.001 }, 1);
        }, root);

        return () => {
          toggleWillChange(false);
          ctx.revert();
        };
      },
    );

    return () => mm.revert();
  }, []);

  const handleArrowNav = (currentId: SoftwareTechId, dir: 1 | -1) => {
    const idx = items.findIndex((item) => item.id === currentId);
    if (idx === -1) return;
    const next = items[(idx + dir + items.length) % items.length];
    setActiveId(next.id);
    buttonRefs.current[next.id]?.focus();
  };

  return (
    <div ref={rootRef} data-toolkit-reveal="card" data-software-cluster className="relative w-full">
      {/* Compact Editorial Header + Fixed-Height Active Readout */}
      <div
        data-sw-stage="header"
        className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10"
      >
        <div className="lg:col-span-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5A7E7D]">
            {softwareCluster.eyebrow}
          </p>
          <h3 className="font-editorial mt-2.5 text-3xl font-medium tracking-[-0.02em] text-[#302119] sm:text-[2.35rem]">
            {softwareCluster.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#493326]/80 sm:text-[15px]">
            {softwareCluster.subtitle}
          </p>
        </div>

        <div
          aria-live="polite"
          aria-labelledby={readoutTitleId}
          data-active-software-readout={activeItem.id}
          className="min-h-[82px] border-l border-[#789B9A]/55 pl-4 lg:col-span-6"
        >
          <div className="flex items-baseline gap-2.5">
            <span
              id={readoutTitleId}
              className="font-editorial text-xl font-medium tracking-[-0.015em] text-[#302119]"
            >
              {activeItem.name}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5A7E7D]">
              · {activeItem.category}
            </span>
          </div>
          <p className="mt-1.5 max-w-[54ch] text-sm leading-[1.65] text-[#493326]/88">
            {activeItem.description}
          </p>
        </div>
      </div>

      {/* Architectural Composition Stage over Muted Teal / Warm Ivory / Beige ShaderGradient */}
      <div className="relative mt-10 sm:mt-12">
        <ToolkitShaderEnvironment variant="software" />

        <div
          role="group"
          aria-label="Software and Architecture technologies"
          className="mx-auto flex w-full max-w-[948px] flex-col gap-5"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-14">
            {/* LEFT & CENTER ARCHITECTURAL FRONTEND WING */}
            <div className="flex w-full flex-col gap-4 sm:gap-5 lg:w-[624px] lg:shrink-0">
              {/* Upper Crown: TypeScript docked directly over React's left-center shoulder */}
              <div
                data-sw-stage="typescript"
                className="sm:flex sm:items-center sm:justify-start lg:pl-[156px]"
              >
                <ArchitecturalGlassObject
                  item={byId.typescript}
                  borderRadius="24px"
                  haloSize={145}
                  isActive={activeId === 'typescript'}
                  hasOtherActive={activeId !== 'typescript'}
                  onSelect={setActiveId}
                  onArrowNav={handleArrowNav}
                  buttonRef={(el) => {
                    buttonRefs.current.typescript = el;
                  }}
                  className="w-full sm:w-[238px]"
                >
                  <div className="flex items-center justify-between gap-4 px-5 py-4.5">
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#302119]/10 bg-[#F7F1E7]/50">
                        <SoftwareIdentityMark id="typescript" isActive={activeId === 'typescript'} />
                      </span>
                      <div>
                        <span className="block whitespace-nowrap text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#493326]/70">
                          {byId.typescript.category}
                        </span>
                        <span className="font-editorial block text-2xl font-medium leading-tight tracking-[-0.02em] text-[#302119]">
                          {byId.typescript.name}
                        </span>
                      </div>
                    </div>
                  </div>
                </ArchitecturalGlassObject>
              </div>

              {/* Core Mid-Tier: Secondary JavaScript flanked beside prominent React slab */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-start sm:gap-5 lg:flex lg:items-start lg:gap-5">
                <div
                  data-sw-stage="javascript"
                  className="sm:col-span-5 lg:mt-8 lg:w-[186px] lg:shrink-0"
                >
                  <ArchitecturalGlassObject
                    item={byId.javascript}
                    borderRadius="24px"
                    haloSize={135}
                    isActive={activeId === 'javascript'}
                    hasOtherActive={activeId !== 'javascript'}
                    onSelect={setActiveId}
                    onArrowNav={handleArrowNav}
                    buttonRef={(el) => {
                      buttonRefs.current.javascript = el;
                    }}
                    className="w-full"
                  >
                  <div className="flex flex-col justify-between p-5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#302119]/10 bg-[#F7F1E7]/50">
                        <SoftwareIdentityMark id="javascript" isActive={activeId === 'javascript'} />
                      </span>
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                          activeId === 'javascript' ? 'text-[#C46D4E]' : 'text-[#493326]/55'
                        }`}
                      >
                        Js
                      </span>
                    </div>
                    <div className="mt-6">
                      <span className="block text-[9.5px] font-semibold uppercase tracking-[0.15em] text-[#493326]/70">
                        {byId.javascript.category}
                      </span>
                      <span className="font-editorial mt-0.5 block text-[1.45rem] font-medium leading-tight tracking-[-0.02em] text-[#302119]">
                        {byId.javascript.name}
                      </span>
                    </div>
                  </div>
                </ArchitecturalGlassObject>
                </div>

                <div data-sw-stage="react" className="sm:col-span-7 lg:flex-1">
                  <ArchitecturalGlassObject
                    item={byId.react}
                    borderRadius="34px"
                    haloSize={205}
                    isActive={activeId === 'react'}
                    hasOtherActive={activeId !== 'react'}
                    onSelect={setActiveId}
                    onArrowNav={handleArrowNav}
                    buttonRef={(el) => {
                      buttonRefs.current.react = el;
                    }}
                    className="w-full min-h-[198px] lg:min-h-[214px]"
                  >
                  <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                    <div className="flex items-start justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#302119]/10 bg-[#F7F1E7]/50">
                        <SoftwareIdentityMark id="react" isActive={activeId === 'react'} />
                      </span>
                      <span
                        className={`font-sans text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors duration-200 ${
                          activeId === 'react' ? 'text-[#5A7E7D]' : 'text-[#493326]/60'
                        }`}
                      >
                        02 · Re
                      </span>
                    </div>

                    <div className="mt-10">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#493326]/72">
                        {byId.react.category}
                      </span>
                      <span className="font-editorial mt-1 block text-4xl font-medium tracking-[-0.025em] text-[#302119] sm:text-[2.6rem]">
                        {byId.react.name}
                      </span>
                    </div>
                  </div>
                </ArchitecturalGlassObject>
                </div>
              </div>

              {/* Lower Frontend Tier: Styling capsule (Tailwind CSS) + coupled Next.js module */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-start sm:gap-5 lg:flex lg:items-start lg:gap-5 lg:pl-[186px]">
                <div
                  data-sw-stage="tailwind"
                  className="sm:col-span-6 lg:mt-2 lg:w-[222px] lg:shrink-0"
                >
                  <ArchitecturalGlassObject
                    item={byId.tailwind}
                    borderRadius="9999px"
                    haloSize={135}
                    isActive={activeId === 'tailwind'}
                    hasOtherActive={activeId !== 'tailwind'}
                    onSelect={setActiveId}
                    onArrowNav={handleArrowNav}
                    buttonRef={(el) => {
                      buttonRefs.current.tailwind = el;
                    }}
                    className="w-full"
                  >
                  <div className="flex items-center gap-3.5 px-5 py-3.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#302119]/10 bg-[#F7F1E7]/50">
                      <SoftwareIdentityMark id="tailwind" isActive={activeId === 'tailwind'} />
                    </span>
                    <div>
                      <span className="block whitespace-nowrap text-[9.5px] font-semibold uppercase tracking-[0.15em] text-[#493326]/70">
                        {byId.tailwind.category}
                      </span>
                      <span className="font-editorial block whitespace-nowrap text-xl font-medium leading-tight tracking-[-0.015em] text-[#302119]">
                        {byId.tailwind.name}
                      </span>
                    </div>
                  </div>
                </ArchitecturalGlassObject>
                </div>

                <div data-sw-stage="nextjs" className="sm:col-span-6 lg:flex-1">
                  <ArchitecturalGlassObject
                    item={byId.nextjs}
                    borderRadius="26px"
                    haloSize={150}
                    isActive={activeId === 'nextjs'}
                    hasOtherActive={activeId !== 'nextjs'}
                    onSelect={setActiveId}
                    onArrowNav={handleArrowNav}
                    buttonRef={(el) => {
                      buttonRefs.current.nextjs = el;
                    }}
                    className="w-full lg:min-h-[116px]"
                  >
                  <div className="flex h-full flex-col justify-between p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#302119]/10 bg-[#F7F1E7]/50">
                        <SoftwareIdentityMark id="nextjs" isActive={activeId === 'nextjs'} />
                      </span>
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                          activeId === 'nextjs' ? 'text-[#5A7E7D]' : 'text-[#493326]/55'
                        }`}
                      >
                        Nx
                      </span>
                    </div>
                    <div className="mt-4">
                      <span className="block text-[9.5px] font-semibold uppercase tracking-[0.15em] text-[#493326]/70">
                        {byId.nextjs.category}
                      </span>
                      <span className="font-editorial mt-0.5 block text-2xl font-medium leading-tight tracking-[-0.02em] text-[#302119]">
                        {byId.nextjs.name}
                      </span>
                    </div>
                  </div>
                </ArchitecturalGlassObject>
                </div>
              </div>
            </div>

            {/* SEPARATED RIGHT BACKEND WING: FastAPI isolated cleanly across architectural gap */}
            <div
              data-sw-stage="fastapi"
              className="border-t border-[#302119]/10 pt-5 lg:mt-16 lg:w-[254px] lg:shrink-0 lg:border-t-0 lg:pt-0"
            >
              <ArchitecturalGlassObject
                item={byId.fastapi}
                borderRadius="30px"
                haloSize={170}
                isActive={activeId === 'fastapi'}
                hasOtherActive={activeId !== 'fastapi'}
                onSelect={setActiveId}
                onArrowNav={handleArrowNav}
                buttonRef={(el) => {
                  buttonRefs.current.fastapi = el;
                }}
                className="w-full min-h-[180px] sm:max-w-[300px] lg:max-w-none lg:min-h-[228px]"
              >
                <div className="flex h-full flex-col justify-between p-6">
                  <div className="flex items-start justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#302119]/10 bg-[#F7F1E7]/50">
                      <SoftwareIdentityMark id="fastapi" isActive={activeId === 'fastapi'} />
                    </span>
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
                        activeId === 'fastapi' ? 'text-[#C46D4E]' : 'text-[#493326]/60'
                      }`}
                    >
                      API · Fa
                    </span>
                  </div>

                  <div className="mt-10">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5A7E7D]">
                      {byId.fastapi.category}
                    </span>
                    <span className="font-editorial mt-1 block text-3xl font-medium tracking-[-0.02em] text-[#302119]">
                      {byId.fastapi.name}
                    </span>
                  </div>
                </div>
              </ArchitecturalGlassObject>
            </div>
          </div>

          {/* LOWER FOUNDATION INFRASTRUCTURE ELEMENT: Git & GitHub spanning quietly below */}
          <div
            data-sw-stage="git"
            className="pt-1 sm:flex sm:justify-start lg:justify-center lg:pl-24"
          >
            <ArchitecturalGlassObject
              item={byId['git-github']}
              borderRadius="9999px"
              haloSize={155}
              isActive={activeId === 'git-github'}
              hasOtherActive={activeId !== 'git-github'}
              onSelect={setActiveId}
              onArrowNav={handleArrowNav}
              buttonRef={(el) => {
                buttonRefs.current['git-github'] = el;
              }}
              className="w-full sm:w-fit sm:min-w-[356px]"
            >
              <div className="flex items-center justify-between gap-6 px-6 py-3.5">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#302119]/10 bg-[#F7F1E7]/50">
                    <SoftwareIdentityMark id="git-github" isActive={activeId === 'git-github'} />
                  </span>
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <span className="font-editorial text-xl font-medium tracking-[-0.015em] text-[#302119]">
                      {byId['git-github'].name}
                    </span>
                    <span className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#493326]/70">
                      {byId['git-github'].category}
                    </span>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                    activeId === 'git-github' ? 'text-[#5A7E7D]' : 'text-[#493326]/55'
                  }`}
                >
                  VCS
                </span>
              </div>
            </ArchitecturalGlassObject>
          </div>
        </div>
      </div>
    </div>
  );
}
