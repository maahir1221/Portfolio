'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import type { ToolkitShaderVariant } from '@/components/ToolkitShaderCanvas';

const LazyToolkitShaderCanvas = dynamic(
  () => import('@/components/ToolkitShaderCanvas'),
  {
    ssr: false,
    loading: () => null,
  },
);

const FALLBACK_BACKDROPS: Record<ToolkitShaderVariant, string> = {
  aiml: [
    'radial-gradient(closest-side at 36% 46%, rgba(232, 214, 185, 0.72), transparent)',
    'radial-gradient(closest-side at 66% 36%, rgba(196, 109, 78, 0.16), transparent)',
    'radial-gradient(closest-side at 72% 72%, rgba(120, 155, 154, 0.14), transparent)',
  ].join(', '),
  software: [
    'radial-gradient(closest-side at 34% 46%, rgba(232, 214, 185, 0.76), transparent)',
    'radial-gradient(closest-side at 66% 38%, rgba(120, 155, 154, 0.28), transparent)',
    'radial-gradient(closest-side at 76% 74%, rgba(217, 195, 165, 0.44), transparent)',
  ].join(', '),
  studio: [
    'radial-gradient(closest-side at 36% 46%, rgba(217, 154, 145, 0.38), transparent)',
    'radial-gradient(closest-side at 66% 38%, rgba(183, 124, 131, 0.3), transparent)',
    'radial-gradient(closest-side at 58% 72%, rgba(167, 139, 154, 0.24), transparent)',
    'radial-gradient(closest-side at 24% 26%, rgba(232, 214, 185, 0.7), transparent)',
  ].join(', '),
};

function detectWebGLSupport(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'low-power' }) ||
      canvas.getContext('webgl', { powerPreference: 'low-power' }) ||
      canvas.getContext('experimental-webgl');
    if (!gl) return false;
    if ('getExtension' in gl) {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Ambient backdrop behind a Toolkit technology composition.
 * Renders the static radial lighting unconditionally as both the base layer
 * and zero-cost fallback, while lazily hydrating a single ShaderGradient canvas
 * strictly when WebGL is available, reduced motion is off, and the region approaches view.
 */
export function ToolkitShaderEnvironment({
  variant = 'aiml',
}: {
  variant?: ToolkitShaderVariant;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldMountShader, setShouldMountShader] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const canvasRootMargin = variant === 'aiml' ? '450px 0px' : '260px 0px';

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      setReducedMotion(mq.matches);
    };
    syncMotion();

    if (!mq.matches && !detectWebGLSupport()) {
      setWebglFailed(true);
    }

    const syncVisibility = () => {
      setPageVisible(document.visibilityState !== 'hidden');
    };
    syncVisibility();

    mq.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      mq.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion || webglFailed || typeof IntersectionObserver === 'undefined') {
      return;
    }

    // One-shot proximity observer avoids downloading Three.js/ShaderGradient on Hero/Work load
    const prefetchObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMountShader(true);
          prefetchObserver.disconnect();
        }
      },
      { rootMargin: '650px 0px', threshold: 0 },
    );

    // Viewport activity observer pauses shader uniform progression outside active view
    const activeObserver = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries.some((entry) => entry.isIntersecting));
      },
      { rootMargin: '200px 0px', threshold: 0 },
    );

    prefetchObserver.observe(el);
    activeObserver.observe(el);

    return () => {
      prefetchObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [reducedMotion, webglFailed]);

  const showShader = shouldMountShader && !reducedMotion && !webglFailed;
  const animateShader = isVisible && pageVisible && !reducedMotion;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-toolkit-shader-env={
        showShader ? (animateShader ? 'active' : 'paused') : 'fallback'
      }
      data-shader-variant={variant}
      className="pointer-events-none absolute -inset-x-52 -inset-y-32 -z-10"
    >
      {/* Static warm radial ambient layer (always present as base + reduced-motion/WebGL fallback) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: FALLBACK_BACKDROPS[variant],
        }}
      />

      {/* Wide gradual radial fade avoids any spotlight ring while keeping glass richly backlit */}
      {showShader && (
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            maskImage:
              'radial-gradient(ellipse 50% 50% at 50% 52%, rgba(0, 0, 0, 1) 28%, rgba(0, 0, 0, 0.74) 54%, rgba(0, 0, 0, 0.28) 78%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 50% 50% at 50% 52%, rgba(0, 0, 0, 1) 28%, rgba(0, 0, 0, 0.74) 54%, rgba(0, 0, 0, 0.28) 78%, transparent 100%)',
          }}
        >
          <LazyToolkitShaderCanvas
            variant={variant}
            rootMargin={canvasRootMargin}
            animate={animateShader}
            onUnavailable={() => setWebglFailed(true)}
          />
        </div>
      )}
    </div>
  );
}
