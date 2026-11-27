'use client';

import React, { useEffect, useRef } from 'react';
import { SurakshitEnvironment } from '@/components/ambient/SurakshitEnvironment';
import { CybertraceEnvironment } from '@/components/ambient/CybertraceEnvironment';
import { CampusBusEnvironment } from '@/components/ambient/CampusBusEnvironment';

export type AmbientVariant = 'surakshit' | 'cybertrace' | 'campusbus';

interface AmbientEnvironmentProps {
  variant: AmbientVariant;
}

/**
 * Shared Ambient Liquid Environment shell for project detail pages:
 * - Renders inside a pointer-events-none sticky viewport layer so background
 *   geometry, tonal shifts, and slow fluid shapes remain visible behind
 *   header, visual frame, content, and Liquid Glass surfaces across long scrolls.
 * - Pauses CSS animations automatically when the document tab is hidden.
 * - Zero cursor tracking, zero scroll listeners, zero React re-renders.
 */
export function AmbientEnvironment({ variant }: AmbientEnvironmentProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || typeof document === 'undefined') return;

    const syncVisibility = () => {
      host.setAttribute('data-ambient-paused', document.hidden ? 'true' : 'false');
    };

    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility, { passive: true });
    return () => {
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      data-ambient-env={variant}
      data-ambient-paused="false"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-clip"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#F7F1E7]">
        {variant === 'surakshit' && <SurakshitEnvironment />}
        {variant === 'cybertrace' && <CybertraceEnvironment />}
        {variant === 'campusbus' && <CampusBusEnvironment />}

        {/* Subtle static paper micro-sheen */}
        <div className="work-grain-overlay absolute inset-0" />
      </div>
    </div>
  );
}
