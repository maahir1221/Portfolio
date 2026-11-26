'use client';

import { useEffect } from 'react';

export interface MagneticButtonOptions {
  /** Proximity padding (px) outside the button edge where attraction starts. */
  proximity?: number;
  /** Maximum horizontal pull (px). */
  maxX?: number;
  /** Maximum vertical pull (px). */
  maxY?: number;
  /** Spring stiffness (lower feels thicker/more liquid). */
  stiffness?: number;
  /** Velocity damping (higher settles smoothly without bounce). */
  damping?: number;
}

/**
 * Viscous spring-based magnetic attraction for desktop pointers.
 * Updates `transform: translate3d(...)` directly via rAF with zero React re-renders
 * and sleeps automatically once settled.
 */
export function useMagneticButton<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  innerRef?: React.RefObject<HTMLElement | null>,
  options?: MagneticButtonOptions,
): void {
  const proximity = options?.proximity ?? 52;
  const maxX = options?.maxX ?? 11;
  const maxY = options?.maxY ?? 7;
  const stiffness = options?.stiffness ?? 0.085;
  const damping = options?.damping ?? 0.76;

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion || coarsePointer) return;

    let currentX = 0;
    let currentY = 0;
    let vx = 0;
    let vy = 0;
    let targetX = 0;
    let targetY = 0;
    let rafId = 0;
    let active = false;

    const applyTransform = (x: number, y: number) => {
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      if (innerRef?.current) {
        innerRef.current.style.transform = `translate3d(${(x * 0.32).toFixed(2)}px, ${(y * 0.32).toFixed(2)}px, 0)`;
      }
    };

    const tick = () => {
      vx = (vx + (targetX - currentX) * stiffness) * damping;
      vy = (vy + (targetY - currentY) * stiffness) * damping;
      currentX += vx;
      currentY += vy;

      const settled =
        Math.abs(targetX - currentX) < 0.02 &&
        Math.abs(targetY - currentY) < 0.02 &&
        Math.abs(vx) < 0.02 &&
        Math.abs(vy) < 0.02;

      if (settled) {
        currentX = targetX;
        currentY = targetY;
        vx = 0;
        vy = 0;
        applyTransform(currentX, currentY);
        rafId = 0;
        if (targetX === 0 && targetY === 0) {
          el.style.willChange = '';
        }
        return;
      }

      applyTransform(currentX, currentY);
      rafId = requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (!rafId) {
        el.style.willChange = 'transform';
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      // Recover resting center by subtracting current magnetic displacement
      const restLeft = rect.left - currentX;
      const restTop = rect.top - currentY;
      const halfW = rect.width / 2;
      const halfH = rect.height / 2;
      const centerX = restLeft + halfW;
      const centerY = restTop + halfH;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const rangeX = halfW + proximity;
      const rangeY = halfH + proximity;

      if (Math.abs(dx) <= rangeX && Math.abs(dy) <= rangeY) {
        // Smooth radial falloff from resting border outward across proximity zone
        const normX = Math.max(0, (Math.abs(dx) - halfW) / proximity);
        const normY = Math.max(0, (Math.abs(dy) - halfH) / proximity);
        const edgeDist = Math.hypot(normX, normY);

        if (edgeDist <= 1) {
          active = true;
          const falloff = 1 - edgeDist * edgeDist * 0.45;
          const pullX = (dx / rangeX) * maxX * 1.45 * falloff;
          const pullY = (dy / rangeY) * maxY * 1.45 * falloff;
          targetX = Math.max(-maxX, Math.min(maxX, pullX));
          targetY = Math.max(-maxY, Math.min(maxY, pullY));
          ensureLoop();
          return;
        }
      }

      if (active) {
        active = false;
        targetX = 0;
        targetY = 0;
        ensureLoop();
      }
    };

    const reset = () => {
      if (active || targetX !== 0 || targetY !== 0) {
        active = false;
        targetX = 0;
        targetY = 0;
        ensureLoop();
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('blur', reset);
    document.addEventListener('mouseleave', reset);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('blur', reset);
      document.removeEventListener('mouseleave', reset);
      cancelAnimationFrame(rafId);
      el.style.transform = '';
      el.style.willChange = '';
      if (innerRef?.current) {
        innerRef.current.style.transform = '';
      }
    };
  }, [ref, innerRef, proximity, maxX, maxY, stiffness, damping]);
}
