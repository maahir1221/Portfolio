'use client';

/*!
 * Liquid Glass — React refraction component & hook.
 *
 * The refraction field is a port of the fragment shader in liquid-glass-js
 * (https://github.com/dashersw/liquid-glass-js) — Copyright (c) 2025 Armagan
 * Amcalar, MIT. Permission is hereby granted, free of charge, to any person
 * obtaining a copy of that software to deal in it without restriction,
 * provided this notice travels with it; it is provided "as is", without
 * warranty of any kind. Keep this header on any copy or port.
 */

import React, { useEffect, useRef } from 'react';

export interface LiquidGlassConfig {
  edgeIntensity: number;
  rimIntensity: number;
  baseIntensity: number;
  edgeDistance: number;
  rimDistance: number;
  baseDistance: number;
  cornerBoost: number;
  rippleEffect: number;
  blurRadius: number;
  warp: boolean;
}

const GLASS_PRESET: LiquidGlassConfig = {
  edgeIntensity: 0.022,
  rimIntensity: 0.036,
  baseIntensity: 0.05,
  edgeDistance: 0.48,
  rimDistance: 1.65,
  baseDistance: 0.2,
  cornerBoost: 0.075,
  rippleEffect: 0.3,
  blurRadius: 2.3,
  warp: false,
};

const SUPERSAMPLE = 2;
const MAX_MAP_EDGE = 1400;
const BLUR_STD_PER_RADIUS = 0.35;

interface FilterEntry {
  id: string;
  node: SVGFilterElement;
  refs: number;
}

const filterCache = new Map<string, FilterEntry>();
let sharedDefsSvg: SVGSVGElement | null = null;
let nextFilterId = 0;

function isChromiumEngine(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & {
    userAgentData?: { brands?: Array<{ brand: string }> };
  };
  const brands = nav.userAgentData?.brands;
  if (brands && brands.length > 0) {
    return brands.some((b) => /Chromium|Google Chrome|Microsoft Edge/i.test(b.brand));
  }
  return /Chrome\//.test(navigator.userAgent);
}

function ensureDefs(): SVGSVGElement {
  if (!sharedDefsSvg || !sharedDefsSvg.isConnected) {
    const svgNs = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNs, 'svg');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.style.position = 'fixed';
    svg.style.pointerEvents = 'none';
    svg.setAttribute('aria-hidden', 'true');
    svg.appendChild(document.createElementNS(svgNs, 'defs'));
    document.body.appendChild(svg);
    sharedDefsSvg = svg;
  }
  return sharedDefsSvg;
}

function clampByte(v: number): number {
  return Math.max(0, Math.min(255, Math.round(v)));
}

function resolveRadius(computed: string, w: number, h: number): number {
  const value = parseFloat(computed) || 0;
  return computed.trim().endsWith('%') ? (value / 100) * Math.min(w, h) : value;
}

function buildDisplacementMap(
  w: number,
  h: number,
  radius: number,
  pageW: number,
  pageH: number,
  cfg: LiquidGlassConfig,
): { mapUrl: string; scale: number } {
  const ss = Math.max(0.25, Math.min(SUPERSAMPLE, MAX_MAP_EDGE / Math.max(w, h)));
  const bw = Math.max(1, Math.round(w * ss));
  const bh = Math.max(1, Math.round(h * ss));
  const r = radius * ss;
  const minDim = Math.min(w, h);
  const dx = new Float32Array(bw * bh);
  const dy = new Float32Array(bw * bh);
  let maxAbs = 0;

  for (let py = 0; py < bh; py++) {
    for (let px = 0; px < bw; px++) {
      const cx = (px + 0.5) / bw;
      const cy = (py + 0.5) / bh;

      const tx = Math.abs(px + 0.5 - bw / 2) - (bw / 2 - r);
      const ty = Math.abs(py + 0.5 - bh / 2) - (bh / 2 - r);
      const outside = Math.hypot(Math.max(tx, 0), Math.max(ty, 0));
      const inside = Math.min(Math.max(tx, ty), 0);
      const distPx = Math.max(-(outside + inside - r), 0) / ss;

      const edgeFall = Math.exp(-distPx * cfg.edgeDistance);
      const rimFall = Math.exp(-distPx * cfg.rimDistance);
      const baseFall = 1 - Math.exp(-distPx * cfg.baseDistance);
      const baseComponent = cfg.warp ? baseFall * cfg.baseIntensity : 0;
      const total = baseComponent + edgeFall * cfg.edgeIntensity + rimFall * cfg.rimIntensity;

      let nx = cx - 0.5;
      let ny = cy - 0.5;
      const len = Math.hypot(nx, ny);
      if (len > 0) {
        nx /= len;
        ny /= len;
      }

      const cornerNorm = Math.max(Math.min(cx, 1 - cx), Math.min(cy, 1 - cy)) * minDim;
      const corner = Math.exp(-cornerNorm * 0.3) * cfg.cornerBoost;
      const ripple = Math.sin((distPx / minDim) * 25) * cfg.rippleEffect * rimFall;

      const fx = (nx * (total + corner) - ny * ripple) * pageW;
      const fy = (ny * (total + corner) + nx * ripple) * pageH;

      const i = py * bw + px;
      dx[i] = fx;
      dy[i] = fy;
      maxAbs = Math.max(maxAbs, Math.abs(fx), Math.abs(fy));
    }
  }

  const scale = Math.max(maxAbs * 2, 1e-4);
  const bias = scale * (128 / 255 - 0.5);
  const canvas = document.createElement('canvas');
  canvas.width = bw;
  canvas.height = bh;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { mapUrl: '', scale: 0 };
  }
  const image = ctx.createImageData(bw, bh);
  const data = image.data;
  for (let i = 0; i < bw * bh; i++) {
    data[i * 4] = clampByte(255 * (0.5 + (dx[i] - bias) / scale));
    data[i * 4 + 1] = clampByte(255 * (0.5 + (dy[i] - bias) / scale));
    data[i * 4 + 2] = 128;
    data[i * 4 + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  return { mapUrl: canvas.toDataURL('image/png'), scale };
}

function acquireFilter(
  key: string,
  w: number,
  h: number,
  radius: number,
  pageW: number,
  pageH: number,
  cfg: LiquidGlassConfig,
): FilterEntry {
  const cached = filterCache.get(key);
  if (cached && cached.node.isConnected) {
    cached.refs++;
    return cached;
  }
  if (cached) {
    filterCache.delete(key);
  }

  const { mapUrl, scale } = buildDisplacementMap(w, h, radius, pageW, pageH, cfg);
  const id = `liquid-glass-${nextFilterId++}`;
  const svgNs = 'http://www.w3.org/2000/svg';
  const filter = document.createElementNS(svgNs, 'filter');
  filter.setAttribute('id', id);

  const marginPx = scale / 2 + 3 * cfg.blurRadius * BLUR_STD_PER_RADIUS;
  const mx = (marginPx / w) * 100;
  const my = (marginPx / h) * 100;
  filter.setAttribute('x', `${-mx}%`);
  filter.setAttribute('y', `${-my}%`);
  filter.setAttribute('width', `${100 + 2 * mx}%`);
  filter.setAttribute('height', `${100 + 2 * my}%`);
  filter.setAttribute('color-interpolation-filters', 'sRGB');

  const feImage = document.createElementNS(svgNs, 'feImage');
  feImage.setAttribute('href', mapUrl);
  feImage.setAttribute('x', '0');
  feImage.setAttribute('y', '0');
  feImage.setAttribute('width', String(w));
  feImage.setAttribute('height', String(h));
  feImage.setAttribute('preserveAspectRatio', 'none');
  feImage.setAttribute('result', 'map');

  const feDisplacement = document.createElementNS(svgNs, 'feDisplacementMap');
  feDisplacement.setAttribute('in', 'SourceGraphic');
  feDisplacement.setAttribute('in2', 'map');
  feDisplacement.setAttribute('scale', String(scale));
  feDisplacement.setAttribute('xChannelSelector', 'R');
  feDisplacement.setAttribute('yChannelSelector', 'G');
  feDisplacement.setAttribute('result', 'displaced');

  const feBlur = document.createElementNS(svgNs, 'feGaussianBlur');
  feBlur.setAttribute('in', 'displaced');
  feBlur.setAttribute('stdDeviation', String(cfg.blurRadius * BLUR_STD_PER_RADIUS));

  filter.append(feImage, feDisplacement, feBlur);
  ensureDefs().querySelector('defs')?.appendChild(filter);

  const entry: FilterEntry = { id, node: filter, refs: 1 };
  filterCache.set(key, entry);
  return entry;
}

function releaseFilter(key: string): void {
  const entry = filterCache.get(key);
  if (entry && --entry.refs <= 0) {
    filterCache.delete(key);
    entry.node.remove();
  }
}

export interface UseLiquidGlassOptions {
  /** Enable Chromium SVG displacement refraction (true for panels/buttons, false for small chips). */
  refract?: boolean;
  /** Enable localized cursor-responsive specular lighting & edge reflection. */
  cursorLight?: boolean;
  /** Override refraction shader config. */
  config?: Partial<LiquidGlassConfig>;
}

export function useLiquidGlass<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  configOrOptions?: Partial<LiquidGlassConfig> | UseLiquidGlassOptions,
): void {
  const isOptionsObj =
    configOrOptions !== undefined &&
    ('refract' in configOrOptions ||
      'cursorLight' in configOrOptions ||
      'config' in configOrOptions);
  const refract = isOptionsObj ? (configOrOptions.refract ?? true) : true;
  const cursorLight = isOptionsObj ? (configOrOptions.cursorLight ?? true) : true;
  const config = isOptionsObj
    ? configOrOptions.config
    : (configOrOptions as Partial<LiquidGlassConfig> | undefined);

  const serializedConfig = JSON.stringify(config ?? {});

  // 1. Chromium SVG displacement-map refraction
  useEffect(() => {
    const el = ref.current;
    if (!el || !refract || !isChromiumEngine()) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const parsedOverride = JSON.parse(serializedConfig) as Partial<LiquidGlassConfig>;
    let currentKey: string | null = null;
    let rafId = 0;
    let resizeDebounce: ReturnType<typeof setTimeout> | undefined;

    const rebuild = () => {
      const w = Math.round(el.offsetWidth);
      const h = Math.round(el.offsetHeight);
      if (w < 2 || h < 2) return;

      const radius = Math.min(
        resolveRadius(getComputedStyle(el).borderTopLeftRadius, w, h),
        Math.min(w, h) / 2,
      );
      const pageW = window.innerWidth;
      const pageH = window.innerHeight;
      const cfg: LiquidGlassConfig = { ...GLASS_PRESET, ...parsedOverride };
      const key = [w, h, radius, pageW, pageH, JSON.stringify(cfg)].join('|');

      if (key === currentKey) return;
      if (currentKey) {
        releaseFilter(currentKey);
        currentKey = null;
      }
      const entry = acquireFilter(key, w, h, radius, pageW, pageH, cfg);
      currentKey = key;
      el.style.backdropFilter = `url(#${entry.id})`;
    };

    const scheduleRebuild = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(rebuild);
    };

    const onWindowResize = () => {
      clearTimeout(resizeDebounce);
      resizeDebounce = setTimeout(scheduleRebuild, 180);
    };

    const ro = new ResizeObserver(scheduleRebuild);
    ro.observe(el);
    window.addEventListener('resize', onWindowResize, { passive: true });
    scheduleRebuild();

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', onWindowResize);
      clearTimeout(resizeDebounce);
      cancelAnimationFrame(rafId);
      if (currentKey) {
        releaseFilter(currentKey);
        currentKey = null;
      }
      el.style.backdropFilter = '';
    };
  }, [ref, refract, serializedConfig]);

  // 2. Smooth rAF localized cursor specular highlight & edge reflection (zero React re-renders)
  useEffect(() => {
    const el = ref.current;
    if (!el || !cursorLight || typeof window === 'undefined') return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion || coarsePointer) return;

    let curX = el.offsetWidth / 2;
    let curY = el.offsetHeight / 2;
    let curOpacity = 0;
    let targetX = curX;
    let targetY = curY;
    let targetOpacity = 0;
    let rafId = 0;

    const writeVars = () => {
      el.style.setProperty('--glass-spot-x', `${curX.toFixed(1)}px`);
      el.style.setProperty('--glass-spot-y', `${curY.toFixed(1)}px`);
      el.style.setProperty('--glass-spot-o', curOpacity.toFixed(3));
    };

    const tick = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      curOpacity += (targetOpacity - curOpacity) * 0.16;

      const settled =
        Math.abs(targetX - curX) < 0.15 &&
        Math.abs(targetY - curY) < 0.15 &&
        Math.abs(targetOpacity - curOpacity) < 0.008;

      if (settled) {
        curX = targetX;
        curY = targetY;
        curOpacity = targetOpacity;
        writeVars();
        rafId = 0;
        return;
      }

      writeVars();
      rafId = requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const updateTargetFromEvent = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      targetOpacity = 1;
      ensureLoop();
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      curX = e.clientX - rect.left;
      curY = e.clientY - rect.top;
      targetX = curX;
      targetY = curY;
      targetOpacity = 1;
      ensureLoop();
    };

    const onPointerLeave = () => {
      targetOpacity = 0;
      ensureLoop();
    };

    el.addEventListener('pointerenter', onPointerEnter, { passive: true });
    el.addEventListener('pointermove', updateTargetFromEvent, { passive: true });
    el.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      el.removeEventListener('pointerenter', onPointerEnter);
      el.removeEventListener('pointermove', updateTargetFromEvent);
      el.removeEventListener('pointerleave', onPointerLeave);
      cancelAnimationFrame(rafId);
      el.style.removeProperty('--glass-spot-x');
      el.style.removeProperty('--glass-spot-y');
      el.style.removeProperty('--glass-spot-o');
    };
  }, [ref, cursorLight]);
}

interface LiquidGlassSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  config?: Partial<LiquidGlassConfig>;
  children: React.ReactNode;
}

export function LiquidGlassSurface({
  hoverable = false,
  config,
  className = '',
  children,
  ...rest
}: LiquidGlassSurfaceProps) {
  const surfaceRef = useRef<HTMLDivElement>(null);
  useLiquidGlass(surfaceRef, config);

  return (
    <div
      ref={surfaceRef}
      className={`liquid-glass ${hoverable ? 'liquid-glass--hover' : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
    </div>
  );
}
