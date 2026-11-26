'use client';

import React, { useEffect, useRef } from 'react';
import { ProjectShowcaseItem } from '@/data/portfolio';
import { LiquidGlassSurface } from '@/components/LiquidGlassSurface';

interface ProjectCoverProps {
  project: ProjectShowcaseItem;
}

/**
 * Prominent Liquid Glass project tile visual with subtle pointer-reactive
 * interior depth and staggered-reveal diagram primitives (`data-diagram`).
 */
export function ProjectCover({ project }: ProjectCoverProps) {
  const innerRef = useRef<HTMLDivElement>(null);
  const surfaceHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = surfaceHostRef.current;
    const inner = innerRef.current;
    if (!host || !inner || typeof window === 'undefined') return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion || coarsePointer) return;

    let curX = 0;
    let curY = 0;
    let targetX = 0;
    let targetY = 0;
    let rafId = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;
      const settled =
        Math.abs(targetX - curX) < 0.05 && Math.abs(targetY - curY) < 0.05;

      inner.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;

      if (settled) {
        if (targetX === 0 && targetY === 0) {
          inner.style.transform = '';
        }
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = host.getBoundingClientRect();
      const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
      const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
      targetX = nx * 8;
      targetY = ny * 6;
      ensureLoop();
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      ensureLoop();
    };

    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerleave', onLeave, { passive: true });
    return () => {
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(rafId);
      inner.style.transform = '';
    };
  }, []);

  if (project.image) {
    return (
      <div ref={surfaceHostRef}>
        <LiquidGlassSurface
          hoverable
          className="liquid-glass--light group relative aspect-[16/10] w-full overflow-hidden rounded-3xl"
        >
          <img
            src={project.image.src}
            alt={project.image.alt}
            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        </LiquidGlassSurface>
      </div>
    );
  }

  const isCybertrace = project.coverVariant === 'cybertrace';
  const isCampusBus = project.coverVariant === 'campusbus';

  return (
    <div ref={surfaceHostRef}>
      <LiquidGlassSurface
        hoverable
        className="liquid-glass--light group relative aspect-[16/10] w-full overflow-hidden rounded-3xl"
      >
        <div
          ref={innerRef}
          aria-hidden="true"
          className="absolute -inset-2 will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
        >
          {project.coverVariant === 'surakshit' && (
            <div
              className="h-full w-full"
              style={{
                background:
                  'radial-gradient(36rem 26rem at 70% 48%, rgba(196, 109, 78, 0.2), rgba(217, 154, 145, 0.14) 50%, transparent 74%), radial-gradient(24rem 20rem at 20% 80%, rgba(120, 155, 154, 0.14), transparent 70%)',
              }}
            >
              <svg
                viewBox="0 0 800 500"
                fill="none"
                className="h-full w-full"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <radialGradient id="surakshit-sweep-light" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#C46D4E" stopOpacity="0.26" />
                    <stop offset="100%" stopColor="#C46D4E" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <g data-diagram="grid" stroke="rgba(48, 33, 25, 0.08)" strokeWidth="1">
                  <line x1="135" y1="0" x2="135" y2="500" />
                  <line x1="270" y1="0" x2="270" y2="500" />
                  <line x1="405" y1="0" x2="405" y2="500" />
                  <line x1="540" y1="0" x2="540" y2="500" />
                  <line x1="675" y1="0" x2="675" y2="500" />
                  <line x1="0" y1="125" x2="800" y2="125" />
                  <line x1="0" y1="250" x2="800" y2="250" />
                  <line x1="0" y1="375" x2="800" y2="375" />
                </g>

                <g data-diagram="ring">
                  <circle cx="540" cy="250" r="235" stroke="rgba(48, 33, 25, 0.14)" strokeWidth="1.25" />
                  <circle cx="540" cy="250" r="180" stroke="rgba(120, 155, 154, 0.36)" strokeWidth="1.25" strokeDasharray="5 7" />
                </g>
                <g data-diagram="ring">
                  <circle cx="540" cy="250" r="124" stroke="rgba(196, 109, 78, 0.48)" strokeWidth="1.5" />
                  <circle cx="540" cy="250" r="68" stroke="rgba(196, 109, 78, 0.72)" strokeWidth="1.5" />
                  <line x1="295" y1="250" x2="785" y2="250" stroke="rgba(48, 33, 25, 0.12)" strokeWidth="1" />
                  <line x1="540" y1="10" x2="540" y2="490" stroke="rgba(48, 33, 25, 0.12)" strokeWidth="1" />
                </g>

                <g data-diagram="accent" className="surakshit-sweep">
                  <path
                    d="M 540 250 L 540 15 A 235 235 0 0 1 744 132 Z"
                    fill="url(#surakshit-sweep-light)"
                  />
                  <line
                    x1="540"
                    y1="250"
                    x2="540"
                    y2="15"
                    stroke="#C46D4E"
                    strokeOpacity="0.65"
                    strokeWidth="1.75"
                  />
                </g>

                <g data-diagram="node">
                  <circle cx="540" cy="250" r="22" stroke="#C46D4E" strokeWidth="1.5" className="surakshit-pulse" />
                  <circle cx="540" cy="250" r="8" fill="#C46D4E" />
                  <circle cx="628" cy="164" r="5.5" fill="#789B9A" />
                  <circle cx="445" cy="318" r="5.5" fill="#302119" fillOpacity="0.65" />
                  <circle cx="648" cy="336" r="5" fill="#C46D4E" />
                </g>
              </svg>
            </div>
          )}

          {isCybertrace && (
            <div
              className="h-full w-full"
              style={{
                background:
                  'radial-gradient(36rem 26rem at 32% 42%, rgba(120, 155, 154, 0.22), transparent 66%), radial-gradient(28rem 22rem at 82% 76%, rgba(217, 154, 145, 0.14), transparent 68%)',
              }}
            >
              <svg
                viewBox="0 0 800 500"
                fill="none"
                className="h-full w-full"
                preserveAspectRatio="xMidYMid slice"
              >
                <g data-diagram="grid" stroke="rgba(48, 33, 25, 0.12)" strokeWidth="1">
                  <rect x="44" y="44" width="712" height="412" rx="18" />
                  <rect x="78" y="78" width="644" height="344" rx="12" strokeDasharray="4 6" />
                  <line x1="44" y1="172" x2="756" y2="172" />
                  <line x1="44" y1="328" x2="756" y2="328" />
                  <line x1="278" y1="44" x2="278" y2="456" />
                  <line x1="562" y1="44" x2="562" y2="456" />
                </g>

                <g data-diagram="ring" stroke="#4E7372" strokeOpacity="0.7" strokeWidth="1.75">
                  <path d="M 44 82 V 44 H 82" />
                  <path d="M 718 44 H 756 V 82" />
                  <path d="M 44 418 V 456 H 82" />
                  <path d="M 718 456 H 756 V 418" />
                </g>

                <path
                  data-diagram="accent"
                  d="M 278 172 H 562 V 328"
                  stroke="#C46D4E"
                  strokeOpacity="0.72"
                  strokeWidth="1.75"
                />

                <g data-diagram="node">
                  <circle cx="278" cy="172" r="6" fill="#789B9A" />
                  <circle cx="562" cy="172" r="7" fill="#C46D4E" />
                  <circle cx="562" cy="328" r="6" fill="#302119" />
                </g>
              </svg>
            </div>
          )}

          {isCampusBus && (
            <div
              className="h-full w-full"
              style={{
                background:
                  'radial-gradient(34rem 24rem at 64% 56%, rgba(120, 155, 154, 0.2), transparent 66%), radial-gradient(28rem 22rem at 24% 28%, rgba(217, 154, 145, 0.2), transparent 68%)',
              }}
            >
              <svg
                viewBox="0 0 800 500"
                fill="none"
                className="h-full w-full"
                preserveAspectRatio="xMidYMid slice"
              >
                <g data-diagram="grid" stroke="rgba(48, 33, 25, 0.08)" strokeWidth="1">
                  <line x1="160" y1="0" x2="160" y2="500" />
                  <line x1="320" y1="0" x2="320" y2="500" />
                  <line x1="480" y1="0" x2="480" y2="500" />
                  <line x1="640" y1="0" x2="640" y2="500" />
                  <line x1="0" y1="166" x2="800" y2="166" />
                  <line x1="0" y1="332" x2="800" y2="332" />
                </g>

                <path
                  data-diagram="ring"
                  d="M 86 382 C 215 382, 238 148, 392 148 C 520 148, 535 305, 714 218"
                  stroke="rgba(48, 33, 25, 0.22)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  data-diagram="accent"
                  d="M 86 382 C 215 382, 238 148, 392 148 C 520 148, 535 305, 714 218"
                  stroke="#C46D4E"
                  strokeWidth="3"
                  strokeDasharray="14 34"
                  strokeLinecap="round"
                  className="campusbus-route-flow"
                />

                <g data-diagram="node">
                  <circle cx="86" cy="382" r="15" stroke="#789B9A" strokeOpacity="0.6" strokeWidth="1.5" />
                  <circle cx="86" cy="382" r="6.5" fill="#789B9A" />

                  <circle cx="244" cy="242" r="13" stroke="#302119" strokeOpacity="0.3" strokeWidth="1.25" />
                  <circle cx="244" cy="242" r="5.5" fill="#302119" />

                  <circle cx="392" cy="148" r="20" stroke="#C46D4E" strokeOpacity="0.6" strokeWidth="1.75" />
                  <circle cx="392" cy="148" r="8" fill="#C46D4E" />

                  <circle cx="548" cy="238" r="13" stroke="#789B9A" strokeOpacity="0.6" strokeWidth="1.25" />
                  <circle cx="548" cy="238" r="5.5" fill="#789B9A" />

                  <circle cx="714" cy="218" r="16" stroke="#302119" strokeOpacity="0.4" strokeWidth="1.5" />
                  <circle cx="714" cy="218" r="6.5" fill="#302119" />
                </g>
              </svg>
            </div>
          )}
        </div>

        {/* Prominent Deep Espresso Typography Overlay inside Liquid Glass Tile */}
        <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8 lg:p-10">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-semibold tracking-[0.12em] text-[#493326]/75">
              {project.number} / {project.coverEyebrow}
            </span>
            {project.status && (
              <span className="rounded-full border border-[#302119]/12 bg-[#FFFFFF]/45 px-3.5 py-1 text-xs font-medium text-[#302119]">
                {project.status}
              </span>
            )}
          </div>

          <div className="my-auto py-4">
            <p className="font-display text-[clamp(2.65rem,4.6vw,4.9rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] text-[#302119] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
              {project.title}
            </p>
            {project.achievement && (
              <p className="mt-3 text-sm font-semibold text-[#C46D4E]">
                {project.achievement}
              </p>
            )}
          </div>

          <div className="flex items-end justify-between gap-4 border-t border-[#302119]/12 pt-4">
            <span className="text-xs font-medium text-[#493326]/75">
              {project.coverCaption}
            </span>
            <span className="font-display text-2xl font-bold leading-none text-[#302119]/25">
              {project.number}
            </span>
          </div>
        </div>
      </LiquidGlassSurface>
    </div>
  );
}
