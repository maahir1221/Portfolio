'use client';

import React, { useEffect, useRef } from 'react';

interface InteractiveWorkBackdropProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

/**
 * Performant atmospheric background for Selected Work:
 * - Warm Ivory (#F7F1E7) + Cream (#F5EBDD) + Champagne (#E8D6B9) foundation
 * - Pre-feathered radial light fields (zero expensive CSS blur() filter passes)
 * - Two slow pure-CSS translate3d drift layers (0 JS CPU when stationary)
 * - Self-sleeping rAF loop for subtle localized cursor light + gentle parallax
 * - Caches section dimensions on resize (zero layout reads during scroll/mousemove)
 */
export function InteractiveWorkBackdrop({ sectionRef }: InteractiveWorkBackdropProps) {
  const layerARef = useRef<HTMLDivElement>(null);
  const layerBRef = useRef<HTMLDivElement>(null);
  const cursorOrbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof window === 'undefined') return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion) return;

    let cachedTop = 0;
    let cachedScrollSpan = 1;
    let vw = window.innerWidth || 1;
    let vh = window.innerHeight || 1;

    const measureLayout = () => {
      vw = window.innerWidth || 1;
      vh = window.innerHeight || 1;
      const rect = section.getBoundingClientRect();
      cachedTop = rect.top + window.scrollY;
      cachedScrollSpan = Math.max(1, section.offsetHeight - vh);
    };

    measureLayout();

    let curOrbX = vw * 0.5;
    let curOrbY = vh * 0.45;
    let targetOrbX = curOrbX;
    let targetOrbY = curOrbY;
    let orbOpacity = 0;
    let targetOrbOpacity = 0;

    let curScrollY = 0;
    let targetScrollY = 0;
    let rafId = 0;

    const updateScrollTarget = () => {
      const progress = Math.max(
        0,
        Math.min(1, (window.scrollY - cachedTop) / cachedScrollSpan),
      );
      targetScrollY = progress;
    };

    const applyTransforms = () => {
      if (layerARef.current) {
        const ay = -curScrollY * 34;
        layerARef.current.style.transform = `translate3d(0, ${ay.toFixed(1)}px, 0)`;
      }
      if (layerBRef.current) {
        const by = curScrollY * 26;
        layerBRef.current.style.transform = `translate3d(0, ${by.toFixed(1)}px, 0)`;
      }
      if (cursorOrbRef.current && !coarsePointer) {
        cursorOrbRef.current.style.transform = `translate3d(${(curOrbX - 130).toFixed(1)}px, ${(curOrbY - 130).toFixed(1)}px, 0)`;
        cursorOrbRef.current.style.opacity = orbOpacity.toFixed(3);
      }
    };

    const tick = () => {
      curOrbX += (targetOrbX - curOrbX) * 0.14;
      curOrbY += (targetOrbY - curOrbY) * 0.14;
      orbOpacity += (targetOrbOpacity - orbOpacity) * 0.1;
      curScrollY += (targetScrollY - curScrollY) * 0.14;

      applyTransforms();

      const settled =
        Math.abs(targetOrbX - curOrbX) < 0.25 &&
        Math.abs(targetOrbY - curOrbY) < 0.25 &&
        Math.abs(targetOrbOpacity - orbOpacity) < 0.005 &&
        Math.abs(targetScrollY - curScrollY) < 0.002;

      if (settled) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || coarsePointer) return;
      targetOrbX = e.clientX;
      targetOrbY = e.clientY;
      targetOrbOpacity = 0.56;
      ensureLoop();
    };

    const onPointerLeave = () => {
      targetOrbOpacity = 0;
      ensureLoop();
    };

    const onScroll = () => {
      updateScrollTarget();
      ensureLoop();
    };

    updateScrollTarget();
    ensureLoop();

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measureLayout, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measureLayout);
      cancelAnimationFrame(rafId);
    };
  }, [sectionRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-clip"
    >
      {/* Sticky full-viewport atmospheric canvas */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#F7F1E7]">
        {/* Static base Champagne / Cream / Ivory foundation */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(68rem 44rem at 16% 18%, rgba(232, 214, 185, 0.72), transparent 68%), radial-gradient(60rem 40rem at 86% 84%, rgba(245, 235, 221, 0.88), transparent 70%)',
          }}
        />

        {/* Layer A: Pre-feathered Dusty Rose & Terracotta field (zero CSS blur filter cost) */}
        <div ref={layerARef} className="absolute -inset-12 will-change-transform">
          <div
            className="work-mesh-drift-a h-full w-full"
            style={{
              background:
                'radial-gradient(36rem 30rem at 22% 28%, rgba(217, 154, 145, 0.34), rgba(196, 109, 78, 0.14) 45%, transparent 72%), radial-gradient(34rem 28rem at 78% 76%, rgba(196, 109, 78, 0.18), rgba(232, 214, 185, 0.28) 48%, transparent 74%)',
            }}
          />
        </div>

        {/* Layer B: Pre-feathered complementary Muted Teal & Champagne counter-parallax field */}
        <div ref={layerBRef} className="absolute -inset-12 will-change-transform">
          <div
            className="work-mesh-drift-b h-full w-full"
            style={{
              background:
                'radial-gradient(38rem 32rem at 76% 30%, rgba(120, 155, 154, 0.22), rgba(120, 155, 154, 0.08) 48%, transparent 74%), radial-gradient(32rem 28rem at 28% 74%, rgba(120, 155, 154, 0.18), rgba(232, 214, 185, 0.26) 50%, transparent 75%)',
            }}
          />
        </div>

        {/* Small localized cursor-following light (260px, transform + opacity only) */}
        <div
          ref={cursorOrbRef}
          className="absolute left-0 top-0 h-[260px] w-[260px] rounded-full will-change-transform"
          style={{
            opacity: 0,
            background:
              'radial-gradient(circle, rgba(255, 255, 255, 0.48) 0%, rgba(217, 154, 145, 0.15) 42%, rgba(120, 155, 154, 0.07) 64%, transparent 75%)',
          }}
        />

        {/* Subtle static paper grain */}
        <div className="work-grain-overlay absolute inset-0" />
      </div>
    </div>
  );
}
