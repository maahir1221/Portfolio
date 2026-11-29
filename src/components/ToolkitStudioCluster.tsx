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

type StudioItem = (typeof PORTFOLIO_CONFIG)['toolkit']['studioCluster']['items'][number];
type StudioTechId = StudioItem['id'];

function StudioIdentityMark({ id, isActive }: { id: StudioTechId; isActive: boolean }) {
  const accent = isActive ? '#9B5E65' : '#493326';
  const softFill = isActive ? '#D99A91' : '#A78B9A';
  const ink = '#302119';

  switch (id) {
    case 'figma':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="h-9 w-9 shrink-0" aria-hidden="true">
          <path
            d="M14.5 7.5H18V14.5H14.5C12.57 14.5 11 12.93 11 11C11 9.07 12.57 7.5 14.5 7.5Z"
            stroke={ink}
            strokeWidth="1.4"
          />
          <path
            d="M18 7.5H21.5C23.43 7.5 25 9.07 25 11C25 12.93 23.43 14.5 21.5 14.5H18V7.5Z"
            stroke={accent}
            strokeWidth="1.4"
          />
          <path
            d="M14.5 14.5H18V21.5H14.5C12.57 21.5 11 19.93 11 18C11 16.07 12.57 14.5 14.5 14.5Z"
            stroke={ink}
            strokeWidth="1.4"
          />
          <circle cx="21.5" cy="18" r="3.5" stroke={accent} strokeWidth="1.4" />
          <path
            d="M14.5 21.5H18V25C18 26.93 16.43 28.5 14.5 28.5C12.57 28.5 11 26.93 11 25C11 23.07 12.57 21.5 14.5 21.5Z"
            stroke={ink}
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'ui-ux-design':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect x="6" y="7" width="20" height="18" rx="3" stroke={ink} strokeWidth="1.35" />
          <line x1="6" y1="12.5" x2="26" y2="12.5" stroke={ink} strokeOpacity="0.45" strokeWidth="1.2" />
          <line x1="13" y1="12.5" x2="13" y2="25" stroke={accent} strokeWidth="1.35" />
          <circle cx="9.5" cy="9.75" r="0.9" fill={accent} />
        </svg>
      );
    case 'motion-design':
      return (
        <svg viewBox="0 0 36 28" fill="none" className="h-7 w-9 shrink-0 overflow-visible" aria-hidden="true">
          <path
            d="M4 22C11 22 14 6 28 6"
            stroke={ink}
            strokeOpacity="0.5"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <circle cx="5.5" cy="22" r="2.1" stroke={ink} strokeWidth="1.3" fill="#F7F1E7" />
          <g
            className={`transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none ${
              isActive
                ? 'translate-x-[6px] -translate-y-[3px]'
                : 'group-hover:translate-x-[6px] group-hover:-translate-y-[3px]'
            }`}
          >
            <circle cx="22" cy="8.5" r="2.6" fill={accent} />
          </g>
        </svg>
      );
    case 'canva':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6 shrink-0" aria-hidden="true">
          <circle cx="13.5" cy="15.5" r="6.5" stroke={ink} strokeWidth="1.35" />
          <circle
            cx="19.5"
            cy="16.5"
            r="5.5"
            stroke={accent}
            strokeWidth="1.35"
            fill={softFill}
            fillOpacity="0.16"
          />
        </svg>
      );
    case 'blender':
      return (
        <svg viewBox="0 0 34 34" fill="none" className="h-8 w-8 shrink-0" aria-hidden="true">
          {/* Dimensional isometric 3D prism with restrained soft rose facet fill */}
          <polygon points="17,5 28,11 17,17 6,11" fill={softFill} fillOpacity="0.22" />
          <polygon points="17,17 28,11 28,23 17,29" fill={accent} fillOpacity="0.12" />
          <path
            d="M17 5L28 11V23L17 29L6 23V11L17 5Z"
            stroke={ink}
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path
            d="M17 17V29M17 17L28 11M17 17L6 11"
            stroke={accent}
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

interface StudioGlassObjectProps {
  item: StudioItem;
  borderRadius: string;
  haloSize?: number;
  isActive: boolean;
  hasOtherActive: boolean;
  onSelect: (id: StudioTechId) => void;
  onArrowNav: (id: StudioTechId, dir: 1 | -1) => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
  className?: string;
  children: React.ReactNode;
}

/**
 * Interactive Liquid Glass studio object reusing the portfolio's optical
 * convex-dome + bevel SVG displacement filter pipeline cleanly.
 */
function StudioGlassObject({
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
}: StudioGlassObjectProps) {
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
      className={`about-glass-interactive liquid-glass-card liquid-glass-halo group block cursor-pointer text-left transition-[transform,opacity,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:scale-[1.015] hover:opacity-100 motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77C83] ${
        isActive
          ? 'opacity-100 -translate-y-0.5 scale-[1.01] ring-1 ring-[#B77C83]/65'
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
 * Collection 03 (`03 / INTERFACES & MOTION — Creative Studio`):
 * Asymmetric editorial design-studio composition anchored around Figma as a
 * creative canvas, paired with UI/UX Design, interactive Motion Design,
 * Canva, and 3D-inspired Blender over a Dusty Rose ShaderGradient environment.
 * Driven smoothly by scroll-progress GSAP ScrollTrigger choreography on outer wrappers.
 */
export function ToolkitStudioCluster() {
  const { studioCluster } = PORTFOLIO_CONFIG.toolkit;
  const items = studioCluster.items;
  const [activeId, setActiveId] = useState<StudioTechId>('figma');
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Partial<Record<StudioTechId, HTMLButtonElement | null>>>({});
  const readoutTitleId = useId();

  const byId = Object.fromEntries(items.map((item) => [item.id, item])) as Record<
    StudioTechId,
    StudioItem
  >;
  const activeItem = byId[activeId];

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const header = root.querySelector<HTMLElement>('[data-st-stage="header"]');
      const figmaStage = root.querySelector<HTMLElement>('[data-st-stage="figma"]');
      const uiuxStage = root.querySelector<HTMLElement>('[data-st-stage="uiux"]');
      const motionStage = root.querySelector<HTMLElement>('[data-st-stage="motion"]');
      const canvaStage = root.querySelector<HTMLElement>('[data-st-stage="canva"]');
      const blenderStage = root.querySelector<HTMLElement>('[data-st-stage="blender"]');
      const tickTr = root.querySelector<HTMLElement>('[data-st-tick="tr"]');
      const tickBl = root.querySelector<HTMLElement>('[data-st-tick="bl"]');
      const motionCurve = root.querySelector<HTMLElement>('[data-st-motion-curve]');

      const animatedNodes = [
        header,
        figmaStage,
        uiuxStage,
        motionStage,
        canvaStage,
        blenderStage,
        tickTr,
        tickBl,
        motionCurve,
      ].filter((el): el is HTMLElement => Boolean(el));

      const toggleWillChange = (active: boolean) => {
        for (const el of animatedNodes) {
          el.style.willChange = active ? 'transform, opacity' : 'auto';
        }
      };

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: 'power2.out', force3D: true },
          scrollTrigger: {
            trigger: root,
            start: 'top 92%',
            end: 'bottom 90%',
            scrub: 0.45,
            refreshPriority: -1,
            invalidateOnRefresh: true,
            onToggle: ({ isActive }) => toggleWillChange(isActive),
            onLeave: () => toggleWillChange(false),
            onLeaveBack: () => toggleWillChange(false),
          },
        });

        // Header & editorial readout
        if (header) {
          tl.fromTo(header, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.24 }, 0.0);
        }

        // Stage 1: Creative focal point (Figma canvas + outward corner registration ticks)
        if (figmaStage) {
          tl.fromTo(
            figmaStage,
            { opacity: 0, scale: 0.93, y: 18 },
            { opacity: 1, scale: 1, y: 0, duration: 0.3 },
            0.06,
          );
        }
        if (tickTr) {
          tl.fromTo(
            tickTr,
            { opacity: 0, x: -7, y: 7 },
            { opacity: 1, x: 0, y: 0, duration: 0.2 },
            0.18,
          );
        }
        if (tickBl) {
          tl.fromTo(
            tickBl,
            { opacity: 0, x: 7, y: -7 },
            { opacity: 1, x: 0, y: 0, duration: 0.2 },
            0.18,
          );
        }

        // Stage 2: Design language (UI/UX Design upper-left statement)
        if (uiuxStage) {
          tl.fromTo(
            uiuxStage,
            { opacity: 0, x: -22, y: 12, scale: 0.97 },
            { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.3 },
            0.24,
          );
        }

        // Stage 3: Kinetic Motion Design (fluid diagonal arc + curve draw)
        if (motionStage) {
          tl.fromTo(
            motionStage,
            { opacity: 0, x: -34, y: 20, scale: 0.95, rotate: -1.6 },
            {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              rotate: 0,
              ease: 'power3.out',
              duration: 0.32,
            },
            0.4,
          );
        }
        if (motionCurve) {
          tl.fromTo(
            motionCurve,
            { scaleX: 0.12, opacity: 0.25 },
            { scaleX: 1, opacity: 1, ease: 'power2.out', duration: 0.26 },
            0.49,
          );
        }

        // Stage 4: Visual exploration (Canva lower balance card)
        if (canvaStage) {
          tl.fromTo(
            canvaStage,
            { opacity: 0, y: 22, x: 10, scale: 0.95 },
            { opacity: 1, y: 0, x: 0, scale: 1, duration: 0.3 },
            0.56,
          );
        }

        // Stage 5: Dimensional exploration (Blender 3D upper-right form)
        if (blenderStage) {
          tl.fromTo(
            blenderStage,
            { opacity: 0, x: 24, y: -14, scale: 0.92, rotate: 1.5 },
            {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              rotate: 0,
              ease: 'power2.out',
              duration: 0.32,
            },
            0.68,
          );
        }

        // Anchor full normalized [0..1] duration
        tl.to({}, { duration: 0.001 }, 1);
      }, root);

      return () => {
        toggleWillChange(false);
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, []);

  const handleArrowNav = (currentId: StudioTechId, dir: 1 | -1) => {
    const idx = items.findIndex((item) => item.id === currentId);
    if (idx === -1) return;
    const next = items[(idx + dir + items.length) % items.length];
    setActiveId(next.id);
    buttonRefs.current[next.id]?.focus();
  };

  return (
    <div ref={rootRef} data-toolkit-reveal="card" data-studio-cluster className="relative w-full">
      {/* Compact Editorial Studio Header + Fixed-Height Active Readout */}
      <div
        data-st-stage="header"
        className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10"
      >
        <div className="lg:col-span-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9B5E65]">
            {studioCluster.eyebrow}
          </p>
          <h3 className="font-editorial mt-2.5 text-3xl font-medium tracking-[-0.02em] text-[#302119] sm:text-[2.35rem]">
            {studioCluster.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#493326]/80 sm:text-[15px]">
            {studioCluster.subtitle}
          </p>
        </div>

        <div
          aria-live="polite"
          aria-labelledby={readoutTitleId}
          data-active-studio-readout={activeItem.id}
          className="min-h-[82px] border-l border-[#B77C83]/55 pl-4 lg:col-span-6"
        >
          <div className="flex items-baseline gap-2.5">
            <span
              id={readoutTitleId}
              className="font-editorial text-xl font-medium tracking-[-0.015em] text-[#302119]"
            >
              {activeItem.name}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9B5E65]">
              · {activeItem.category}
            </span>
          </div>
          <p className="mt-1.5 max-w-[54ch] text-sm leading-[1.65] text-[#493326]/88">
            {activeItem.description}
          </p>
        </div>
      </div>

      {/* Creative Studio Composition Stage over Dusty Rose ShaderGradient Environment */}
      <div className="relative mt-10 sm:mt-12">
        <ToolkitShaderEnvironment variant="studio" />

        <div
          role="group"
          aria-label="Interfaces and Motion Creative Studio tools"
          className="mx-auto grid w-full grid-cols-1 items-start gap-4 sm:grid-cols-2 sm:gap-5 lg:w-fit lg:grid-cols-[296px_384px_228px] lg:gap-5"
        >
          {/* 1. Editorial Design Discipline: UI/UX Design (upper-left statement) */}
          <div data-st-stage="uiux" className="lg:col-start-1 lg:row-start-1 lg:mt-2">
            <StudioGlassObject
              item={byId['ui-ux-design']}
              borderRadius="28px"
              haloSize={165}
              isActive={activeId === 'ui-ux-design'}
              hasOtherActive={activeId !== 'ui-ux-design'}
              onSelect={setActiveId}
              onArrowNav={handleArrowNav}
              buttonRef={(el) => {
                buttonRefs.current['ui-ux-design'] = el;
              }}
              className="w-full min-h-[168px] lg:min-h-[176px]"
            >
            <div className="flex h-full flex-col justify-between p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#302119]/10 bg-[#F7F1E7]/50">
                  <StudioIdentityMark
                    id="ui-ux-design"
                    isActive={activeId === 'ui-ux-design'}
                  />
                </span>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                    activeId === 'ui-ux-design' ? 'text-[#9B5E65]' : 'text-[#493326]/60'
                  }`}
                >
                  Discipline
                </span>
              </div>

              <div className="mt-8">
                <span className="block text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#493326]/70">
                  {byId['ui-ux-design'].category}
                </span>
                <span className="font-editorial mt-0.5 block text-[1.75rem] font-medium italic leading-tight tracking-[-0.015em] text-[#302119]">
                  {byId['ui-ux-design'].name}
                </span>
              </div>
            </div>
          </StudioGlassObject>
          </div>

          {/* 2. Dominant Centerpiece: Figma (creative design-canvas anchor) */}
          <div
            data-st-stage="figma"
            className="sm:col-span-2 lg:col-start-2 lg:col-span-1 lg:row-start-1 lg:row-span-2 lg:mt-10"
          >
            <StudioGlassObject
              item={byId.figma}
              borderRadius="36px"
              haloSize={210}
              isActive={activeId === 'figma'}
              hasOtherActive={activeId !== 'figma'}
              onSelect={setActiveId}
              onArrowNav={handleArrowNav}
              buttonRef={(el) => {
                buttonRefs.current.figma = el;
              }}
              className="w-full min-h-[224px] lg:min-h-[258px]"
            >
              <div className="relative flex h-full flex-col justify-between p-7">
                {/* Minimal studio canvas corner registration ticks (editorial frame gesture, not app chrome) */}
                <span
                  aria-hidden="true"
                  data-st-tick="tr"
                  className="pointer-events-none absolute right-5 top-5 h-3 w-3 border-r border-t border-[#302119]/22"
                />
                <span
                  aria-hidden="true"
                  data-st-tick="bl"
                  className="pointer-events-none absolute bottom-5 left-5 h-3 w-3 border-b border-l border-[#302119]/22"
                />

              <div className="flex items-start justify-between pr-2">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#302119]/10 bg-[#F7F1E7]/50">
                  <StudioIdentityMark id="figma" isActive={activeId === 'figma'} />
                </span>
                <span
                  className={`font-sans text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors duration-200 ${
                    activeId === 'figma' ? 'text-[#9B5E65]' : 'text-[#493326]/60'
                  }`}
                >
                  03 · Canvas
                </span>
              </div>

              <div className="mt-14">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#493326]/72">
                  {byId.figma.category}
                </span>
                <span className="font-editorial mt-1 block text-4xl font-medium tracking-[-0.025em] text-[#302119] sm:text-[2.65rem]">
                  {byId.figma.name}
                </span>
              </div>
            </div>
          </StudioGlassObject>
          </div>

          {/* 3. Upper-Right Dimensional Specimen: Blender (3D exploration) */}
          <div data-st-stage="blender" className="lg:col-start-3 lg:row-start-1">
            <StudioGlassObject
              item={byId.blender}
              borderRadius="32px"
              haloSize={155}
              isActive={activeId === 'blender'}
              hasOtherActive={activeId !== 'blender'}
              onSelect={setActiveId}
              onArrowNav={handleArrowNav}
              buttonRef={(el) => {
                buttonRefs.current.blender = el;
              }}
              className="w-full min-h-[168px] lg:min-h-[188px]"
            >
            <div className="flex h-full flex-col justify-between p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#302119]/10 bg-[#F7F1E7]/50">
                  <StudioIdentityMark id="blender" isActive={activeId === 'blender'} />
                </span>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                    activeId === 'blender' ? 'text-[#9B5E65]' : 'text-[#493326]/55'
                  }`}
                >
                  3D
                </span>
              </div>

              <div className="mt-8">
                <span className="block text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#493326]/70">
                  {byId.blender.category}
                </span>
                <span className="font-editorial mt-0.5 block text-2xl font-medium tracking-[-0.02em] text-[#302119]">
                  {byId.blender.name}
                </span>
              </div>
            </div>
          </StudioGlassObject>
          </div>

          {/* 4. Lower-Left Kinetic Capsule: Motion Design (subtle timing & curve feedback) */}
          <div
            data-st-stage="motion"
            className="lg:col-start-1 lg:row-start-2 lg:mt-4 lg:w-[286px] lg:justify-self-end"
          >
            <StudioGlassObject
              item={byId['motion-design']}
              borderRadius="9999px"
              haloSize={155}
              isActive={activeId === 'motion-design'}
              hasOtherActive={activeId !== 'motion-design'}
              onSelect={setActiveId}
              onArrowNav={handleArrowNav}
              buttonRef={(el) => {
                buttonRefs.current['motion-design'] = el;
              }}
              className="w-full"
            >
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-10 w-11 items-center justify-center rounded-full border border-[#302119]/10 bg-[#F7F1E7]/50">
                    <StudioIdentityMark
                      id="motion-design"
                      isActive={activeId === 'motion-design'}
                    />
                  </span>
                  <div>
                    <span className="block whitespace-nowrap text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#493326]/70">
                      {byId['motion-design'].category}
                    </span>
                    <span className="font-editorial block whitespace-nowrap text-[1.45rem] font-medium leading-tight tracking-[-0.02em] text-[#302119]">
                      {byId['motion-design'].name}
                    </span>
                    <span
                      aria-hidden="true"
                      data-st-motion-curve
                      className="mt-1 block w-16 origin-left"
                    >
                      <span
                        className={`block h-[1.5px] w-full origin-left rounded-full bg-[#B77C83]/65 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none ${
                          activeId === 'motion-design'
                            ? 'scale-x-100'
                            : 'scale-x-50 group-hover:scale-x-100'
                        }`}
                      />
                    </span>
                  </div>
                </div>
              </div>
            </StudioGlassObject>
          </div>

          {/* 5. Supporting Visual Craft Artifact: Canva (lower center-right balance) */}
          <div
            data-st-stage="canva"
            className="sm:col-span-2 sm:max-w-[260px] sm:justify-self-center lg:col-start-2 lg:col-span-2 lg:row-start-3 lg:ml-44 lg:w-[238px] lg:max-w-none lg:justify-self-start"
          >
            <StudioGlassObject
              item={byId.canva}
              borderRadius="26px"
              haloSize={140}
              isActive={activeId === 'canva'}
              hasOtherActive={activeId !== 'canva'}
              onSelect={setActiveId}
              onArrowNav={handleArrowNav}
              buttonRef={(el) => {
                buttonRefs.current.canva = el;
              }}
              className="w-full"
            >
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#302119]/10 bg-[#F7F1E7]/50">
                  <StudioIdentityMark id="canva" isActive={activeId === 'canva'} />
                </span>
                <div>
                  <span className="block whitespace-nowrap text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#493326]/70">
                    {byId.canva.category}
                  </span>
                  <span className="font-editorial block text-2xl font-medium leading-tight tracking-[-0.02em] text-[#302119]">
                    {byId.canva.name}
                  </span>
                </div>
              </div>
              <span
                className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                  activeId === 'canva' ? 'text-[#9B5E65]' : 'text-[#493326]/55'
                }`}
              >
                Cv
              </span>
            </div>
          </StudioGlassObject>
          </div>
        </div>
      </div>
    </div>
  );
}
