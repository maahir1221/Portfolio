'use client';

import React, { useEffect, useRef } from 'react';

interface GlassNameTypographyProps {
  firstName: string;
  lastName: string;
  fullName: string;
  firstWordRef: React.RefObject<HTMLSpanElement | null>;
  lastWordRef: React.RefObject<HTMLSpanElement | null>;
}

/**
 * Oversized hero name typography in solid warm champagne/beige (#D9C3A5)
 * with subtle dimensional shadow, independent first/last word wrappers for
 * entrance & scroll choreography, and a restrained cream sheen on pointer hover.
 */
export function GlassNameTypography({
  firstName,
  lastName,
  fullName,
  firstWordRef,
  lastWordRef,
}: GlassNameTypographyProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion || coarsePointer) return;

    const glyphs = Array.from(
      container.querySelectorAll<HTMLElement>('[data-solid-glyph="true"]'),
    );
    if (glyphs.length === 0) return;

    interface GlyphOffset {
      el: HTMLElement;
      left: number;
      top: number;
    }

    let cachedRect = container.getBoundingClientRect();
    let glyphOffsets: GlyphOffset[] = [];

    const measureOffsets = () => {
      cachedRect = container.getBoundingClientRect();
      glyphOffsets = glyphs.map((el) => {
        const r = el.getBoundingClientRect();
        return {
          el,
          left: r.left - cachedRect.left,
          top: r.top - cachedRect.top,
        };
      });
    };

    measureOffsets();

    let curX = cachedRect.width * 0.5;
    let curY = cachedRect.height * 0.5;
    let curO = 0;
    let targetX = curX;
    let targetY = curY;
    let targetO = 0;
    let rafId = 0;

    const applySheen = () => {
      for (let i = 0; i < glyphOffsets.length; i++) {
        const item = glyphOffsets[i];
        item.el.style.setProperty('--text-spot-x', `${(curX - item.left).toFixed(1)}px`);
        item.el.style.setProperty('--text-spot-y', `${(curY - item.top).toFixed(1)}px`);
        item.el.style.setProperty('--text-spot-o', curO.toFixed(3));
      }
    };

    const tick = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      curO += (targetO - curO) * 0.14;

      const settled =
        Math.abs(targetX - curX) < 0.2 &&
        Math.abs(targetY - curY) < 0.2 &&
        Math.abs(targetO - curO) < 0.008;

      if (settled) {
        curX = targetX;
        curY = targetY;
        curO = targetO;
        applySheen();
        rafId = 0;
        return;
      }

      applySheen();
      rafId = requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      measureOffsets();
      curX = e.clientX - cachedRect.left;
      curY = e.clientY - cachedRect.top;
      targetX = curX;
      targetY = curY;
      targetO = 1;
      ensureLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      targetX = e.clientX - cachedRect.left;
      targetY = e.clientY - cachedRect.top;
      targetO = 1;
      ensureLoop();
    };

    const onPointerLeave = () => {
      targetO = 0;
      ensureLoop();
    };

    container.addEventListener('pointerenter', onPointerEnter, { passive: true });
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('resize', measureOffsets, { passive: true });

    return () => {
      container.removeEventListener('pointerenter', onPointerEnter);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', measureOffsets);
      cancelAnimationFrame(rafId);
      for (const el of glyphs) {
        el.style.removeProperty('--text-spot-x');
        el.style.removeProperty('--text-spot-y');
        el.style.removeProperty('--text-spot-o');
      }
    };
  }, []);

  const renderWord = (word: string, kind: 'first' | 'last') =>
    word.split('').map((char, idx) => (
      <span
        key={`${kind}-${idx}`}
        data-letter={kind}
        data-solid-glyph="true"
        className="solid-name-letter inline-block will-change-transform"
      >
        {char}
      </span>
    ));

  return (
    <p
      ref={containerRef}
      aria-label={fullName}
      className="font-display flex select-none items-baseline justify-center whitespace-nowrap text-center text-[clamp(1.45rem,6.65vw,3.5rem)] sm:text-[clamp(2.6rem,8.2vw,5.8rem)] lg:text-[clamp(3.2rem,9.1vw,10.1rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.025em] text-[#D9C3A5]"
    >
      <span ref={firstWordRef} className="inline-flex will-change-transform">
        {renderWord(firstName, 'first')}
      </span>
      <span className="inline-block w-[0.26em]" aria-hidden="true" />
      <span ref={lastWordRef} className="inline-flex will-change-transform">
        {renderWord(lastName, 'last')}
      </span>
    </p>
  );
}
