'use client';

import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Compass, ExternalLink, Sparkles } from 'lucide-react';
import { CREDENTIAL_ATELIER_DATA, type CredentialRecord } from '@/data/credentials';
import { useLiquidGlass } from '@/components/LiquidGlassSurface';

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Renders the authentic certificate image in its original aspect ratio without
 * cropping, distortion, or glass overlays obstructing document legibility.
 */
function ExhibitionArtworkPlate({
  item,
  variant = 'featured',
}: {
  item: CredentialRecord;
  variant?: 'featured' | 'compact' | 'ledger' | 'lens';
}) {
  const { src, alt, width, height, aspectRatio } = item.image;

  if (variant === 'featured') {
    return (
      <div
        className="relative mx-auto flex max-w-full items-center justify-center overflow-hidden rounded-[10px] border border-[#302119]/14 bg-[#FBF8F2] p-2.5 shadow-[0_36px_88px_-22px_rgba(48,33,25,0.22),0_10px_28px_-8px_rgba(48,33,25,0.09)] sm:p-3"
        style={{
          aspectRatio,
          height: 'min(44svh, 395px)',
          width: 'auto',
        }}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="eager"
          decoding="async"
          className="h-full w-full rounded-[5px] object-contain select-none"
          draggable={false}
        />
      </div>
    );
  }

  if (variant === 'lens') {
    return (
      <div
        className="relative mx-auto flex max-h-[210px] max-w-full items-center justify-center overflow-hidden rounded-[10px] border border-[#302119]/12 bg-[#FBF8F2]/92 p-2 shadow-[0_14px_34px_-12px_rgba(48,33,25,0.16)]"
        style={{
          aspectRatio,
          height: 'min(22svh, 200px)',
          width: 'auto',
        }}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="h-full w-full rounded-[5px] object-contain select-none"
          draggable={false}
        />
      </div>
    );
  }

  if (variant === 'ledger') {
    return (
      <div
        className="relative flex w-20 shrink-0 items-center justify-center overflow-hidden rounded-[6px] border border-[#302119]/14 bg-[#FBF8F2] p-1 shadow-[0_6px_16px_rgba(48,33,25,0.08)] sm:w-24"
        style={{ aspectRatio: '4 / 3' }}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="h-full w-full rounded-[3px] object-contain select-none"
          draggable={false}
        />
      </div>
    );
  }

  return (
    <div
      className="relative mx-auto flex w-full max-w-[520px] items-center justify-center overflow-hidden rounded-[10px] border border-[#302119]/14 bg-[#FBF8F2] p-2.5 shadow-[0_22px_52px_-16px_rgba(48,33,25,0.16)]"
      style={{ aspectRatio }}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="h-full w-full rounded-[5px] object-contain select-none"
        draggable={false}
      />
    </div>
  );
}

/**
 * Action control opening either verified external credential or authentic document scan.
 */
function CredentialActionLink({
  item,
  compact = false,
}: {
  item: CredentialRecord;
  compact?: boolean;
}) {
  const targetUrl = item.credentialUrl ?? item.documentUrl;
  const label = item.credentialUrl ? 'Verify Credential' : 'View Certificate';

  return (
    <a
      href={targetUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-1.5 rounded-full bg-[#302119] font-semibold uppercase tracking-[0.14em] text-[#F7F1E7] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#C46D4E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C46D4E] ${
        compact ? 'px-3.5 py-1.5 text-[10px]' : 'px-4 py-2 text-[10.5px]'
      }`}
    >
      <span>{label}</span>
      <ArrowUpRight
        size={compact ? 11 : 13}
        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

/**
 * Floating Liquid Glass Curator Capsule allowing direct jump across all 6 plates
 * as well as ArrowLeft / ArrowRight keyboard exploration.
 */
function CuratorFloatingCapsule({
  items,
  activePlate,
  onSelectPlate,
}: {
  items: readonly CredentialRecord[];
  activePlate: number;
  onSelectPlate: (idx: number) => void;
}) {
  const pillRef = useRef<HTMLDivElement>(null);

  useLiquidGlass(pillRef, {
    refract: true,
    interactive: true,
    haloSize: 138,
    maxMapEdge: 520,
    config: {
      blurRadius: 0.45,
      edgeIntensity: 0.038,
      edgeDistance: 0.2,
      rimIntensity: 0.048,
      rimDistance: 0.85,
      baseIntensity: 0.024,
      cornerBoost: 0.055,
      warp: true,
    },
  });

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      onSelectPlate((idx + 1) % items.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onSelectPlate((idx - 1 + items.length) % items.length);
    }
  };

  return (
    <div
      ref={pillRef}
      role="tablist"
      aria-label="Exhibition certificate selector"
      className="about-glass-interactive liquid-glass-card liquid-glass-halo relative inline-flex items-center gap-2 rounded-full px-3 py-1.5"
    >
      <span aria-hidden="true" className="about-glass-sheen" />
      <span className="relative z-20 pr-1 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#302119]/70">
        Plates
      </span>
      <div className="relative z-20 flex items-center gap-1">
        {items.map((item, idx) => {
          const isCurrent = idx === activePlate;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`Select plate ${item.indexLabel}: ${item.title}`}
              onClick={() => onSelectPlate(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.14em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C46D4E] ${
                isCurrent
                  ? 'bg-[#302119] text-[#F7F1E7]'
                  : 'text-[#302119]/75 hover:bg-[#302119]/10 hover:text-[#302119]'
              }`}
            >
              {item.indexLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Signature Crystal Liquid Glass Specimen Tile:
 * Genuine implementation of the portfolio's `.liquid-glass-card` + `.liquid-glass-halo`
 * system paired with a wide-bevel, low-blur (`blurRadius: 0.24`) convex-dome SVG
 * `feDisplacementMap` optical lens and pointer-reactive specular caustics so underlying
 * certificate edges, ambient arcs, and studio light visibly bend across the glass bevels.
 */
function ExhibitionGlassSpecimenTile({
  items,
  activePlate,
  totalCount,
  onMetaRef,
}: {
  items: readonly CredentialRecord[];
  activePlate: number;
  totalCount: number;
  onMetaRef: (el: HTMLElement | null, idx: number) => void;
}) {
  const tileRef = useRef<HTMLDivElement>(null);

  useLiquidGlass(tileRef, {
    refract: true,
    interactive: true,
    haloSize: 230,
    maxMapEdge: 760,
    config: {
      blurRadius: 0.24,
      edgeIntensity: 0.052,
      edgeDistance: 0.095,
      rimIntensity: 0.064,
      rimDistance: 0.5,
      baseIntensity: 0.046,
      baseDistance: 0.095,
      cornerBoost: 0.036,
      rippleEffect: 0.16,
      warp: true,
    },
  });

  return (
    <div
      ref={tileRef}
      data-atelier-glass-tile
      style={{
        borderRadius: '26px',
        background:
          'linear-gradient(138deg, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.04) 36%, rgba(247, 241, 231, 0.02) 72%, rgba(255, 255, 255, 0.18) 100%)',
        boxShadow:
          '0 28px 60px -16px rgba(48, 33, 25, 0.22), 0 10px 24px -8px rgba(48, 33, 25, 0.11), 0 0 0 1px rgba(48, 33, 25, 0.075), inset 0 1.5px 0 rgba(255, 255, 255, 0.94), inset 1.5px 0 0 rgba(255, 255, 255, 0.68), inset 0 -1.5px 0 rgba(48, 33, 25, 0.14), inset 0 0 0 1px rgba(255, 255, 255, 0.34)',
      }}
      className="about-glass-interactive liquid-glass-card liquid-glass-halo relative overflow-hidden p-5 transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:scale-[1.008] motion-reduce:transition-none motion-reduce:transform-none sm:p-6"
    >
      {/* Subtle prismatic bevel catchlight along curved top-left & bottom-right corners */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-25 rounded-[26px]"
        style={{
          background:
            'radial-gradient(130% 85% at 8% 0%, rgba(255, 255, 255, 0.42), transparent 44%), radial-gradient(95% 75% at 100% 100%, rgba(227, 140, 112, 0.12), transparent 50%)',
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 z-25 h-px bg-gradient-to-r from-transparent via-white/95 to-transparent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-25 rounded-[26px]"
        style={{
          background:
            'radial-gradient(240px circle at var(--lg-hx, 50%) var(--lg-hy, 50%), rgba(255, 255, 255, 0.44), rgba(227, 140, 112, 0.08) 44%, transparent 72%)',
          opacity: 'calc(var(--lg-ho, 0) * 0.92)',
          transition: 'opacity 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />
      <span aria-hidden="true" className="about-glass-sheen" />

      <div className="relative z-20 grid grid-cols-1">
        {items.map((item, idx) => {
          const shortId = item.certificateId
            ? item.certificateId.length > 14
              ? `${item.certificateId.slice(0, 8)}…${item.certificateId.slice(-4)}`
              : item.certificateId
            : null;

          return (
            <article
              key={item.id}
              ref={(el) => onMetaRef(el, idx)}
              data-atelier-meta={idx}
              aria-hidden={idx !== activePlate}
              className="col-start-1 row-start-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C46D4E]">
                    Plate {item.indexLabel} / {String(totalCount).padStart(2, '0')} · {item.category}
                  </span>
                  {item.duration && (
                    <span className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#302119]/60">
                      {item.duration}
                    </span>
                  )}
                </div>

                <h4 className="font-editorial mt-2 text-2xl font-medium leading-[1.12] tracking-[-0.02em] text-[#302119]">
                  {item.title}
                </h4>

                <p className="mt-1.5 text-xs font-semibold text-[#302119]/82">
                  {item.issuer}
                  <span className="mx-2 font-normal text-[#302119]/35">·</span>
                  <span className="font-medium text-[#493326]/82">{item.date}</span>
                </p>

                <p className="mt-3 text-xs leading-[1.65] text-[#302119]/84">
                  {item.description}
                </p>

                {item.skills.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#302119]/14 bg-[#F7F1E7]/45 px-2.5 py-0.5 text-[10px] font-medium text-[#302119]/90"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#302119]/12 pt-3.5">
                <CredentialActionLink item={item} compact />
                {shortId ? (
                  <span
                    title={`Certificate ID: ${item.certificateId}`}
                    className="font-mono text-[9.5px] tracking-[0.04em] text-[#302119]/60"
                  >
                    ID · {shortId}
                  </span>
                ) : (
                  <span className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#302119]/55">
                    Scroll Exhibition
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Archive Ledger Liquid Glass Catalogue Lens:
 * Companion crystal glass preview synchronized bidirectionally with both the
 * Archive catalogue list and the main spatial exhibition above.
 */
function ArchiveLiquidGlassLens({
  item,
  totalCount,
  panelId,
  onFocusExhibition,
}: {
  item: CredentialRecord;
  totalCount: number;
  panelId: string;
  onFocusExhibition: () => void;
}) {
  const lensRef = useRef<HTMLDivElement>(null);

  useLiquidGlass(lensRef, {
    refract: true,
    interactive: true,
    haloSize: 210,
    maxMapEdge: 700,
    config: {
      blurRadius: 0.48,
      edgeIntensity: 0.044,
      edgeDistance: 0.2,
      rimIntensity: 0.056,
      rimDistance: 0.85,
      baseIntensity: 0.03,
      baseDistance: 0.14,
      cornerBoost: 0.068,
      rippleEffect: 0.14,
      warp: true,
    },
  });

  return (
    <div
      ref={lensRef}
      id={panelId}
      aria-live="polite"
      data-selected-archive={item.id}
      style={{ borderRadius: '26px' }}
      className="about-glass-interactive liquid-glass-card liquid-glass-halo relative overflow-hidden p-5 sm:p-6"
    >
      <span aria-hidden="true" className="about-glass-sheen" />

      <div className="relative z-20">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C46D4E]">
            <Sparkles size={11} aria-hidden="true" />
            <span>
              Catalogue Focus · {item.indexLabel} / {String(totalCount).padStart(2, '0')}
            </span>
          </span>
          {item.duration && (
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#302119]/60">
              {item.duration}
            </span>
          )}
        </div>

        <div className="mt-4">
          <ExhibitionArtworkPlate item={item} variant="lens" />
        </div>

        <div className="mt-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#493326]/70">
            {item.category}
          </p>
          <h5 className="font-editorial mt-1 text-2xl font-medium leading-[1.15] tracking-[-0.02em] text-[#302119]">
            {item.title}
          </h5>
          <p className="mt-1 text-xs font-medium text-[#302119]/80">
            {item.issuer} · {item.date}
          </p>
          <p className="mt-2.5 text-xs leading-[1.65] text-[#302119]/82">
            {item.description}
          </p>

          {item.certificateId && (
            <p className="mt-2.5 truncate font-mono text-[10px] text-[#302119]/62">
              ID: {item.certificateId}
            </p>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#302119]/12 pt-4">
          <CredentialActionLink item={item} compact />

          <button
            type="button"
            onClick={onFocusExhibition}
            className="hidden cursor-pointer items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#302119]/80 transition-colors hover:text-[#C46D4E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C46D4E] lg:inline-flex"
          >
            <span>Inspect in Stage</span>
            <ExternalLink size={11} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * CREDENTIAL ATELIER (`04 / CREDENTIAL ATELIER`):
 * Approved spatial exhibition presenting all six authentic certificates with
 * scroll-linked focal transitions, crystal Liquid Glass specimen overlay, and
 * synchronized Liquid Glass Archive Catalogue.
 */
export function CredentialAtelier() {
  const { items, ...copy } = CREDENTIAL_ATELIER_DATA;
  const rootRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const archiveSectionRef = useRef<HTMLDivElement>(null);
  const metaRefs = useRef<Array<HTMLElement | null>>([]);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const focalFractionsRef = useRef<number[]>([]);

  const [activeDesktopPlate, setActiveDesktopPlate] = useState(0);
  const [selectedArchiveId, setSelectedArchiveId] = useState<string>(items[0]?.id ?? '');
  const activePlateRef = useRef(0);
  const archiveRegionId = useId();

  const selectedArchiveItem =
    items.find((item) => item.id === selectedArchiveId) ?? items[0];

  // Keep Archive selection synchronized as visitor scrolls across the 6 plates
  useEffect(() => {
    const matching = items[activeDesktopPlate];
    if (matching) {
      setSelectedArchiveId(matching.id);
    }
  }, [activeDesktopPlate, items]);

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    const intro = introRef.current;
    const track = trackRef.current;
    const archive = archiveSectionRef.current;
    if (!root || !intro || !track || !archive || items.length === 0) return;

    const mm = gsap.matchMedia();

    // 1. Typographic threshold reveal
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const ghostNum = intro.querySelector<HTMLElement>('[data-atelier-intro="ghost"]');
        const eyebrow = intro.querySelector<HTMLElement>('[data-atelier-intro="eyebrow"]');
        const line1 = intro.querySelector<HTMLElement>('[data-atelier-intro="line1"]');
        const line2 = intro.querySelector<HTMLElement>('[data-atelier-intro="line2"]');
        const thesis = intro.querySelector<HTMLElement>('[data-atelier-intro="thesis"]');
        const spine = intro.querySelector<HTMLElement>('[data-atelier-intro="spine"]');

        const tl = gsap.timeline({
          defaults: { ease: 'power2.out', force3D: true },
          scrollTrigger: {
            trigger: intro,
            start: 'top 90%',
            end: 'top 48%',
            scrub: 0.42,
            refreshPriority: -1,
            invalidateOnRefresh: true,
          },
        });

        if (ghostNum) tl.fromTo(ghostNum, { opacity: 0, y: 26 }, { opacity: 1, y: -6, duration: 0.6 }, 0);
        if (eyebrow) tl.fromTo(eyebrow, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35 }, 0);
        if (line1) tl.fromTo(line1, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.48 }, 0.06);
        if (line2) tl.fromTo(line2, { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.48 }, 0.14);
        if (spine) tl.fromTo(spine, { scaleY: 0.05, opacity: 0.15 }, { scaleY: 1, opacity: 1, duration: 0.45 }, 0.22);
        if (thesis) tl.fromTo(thesis, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.42 }, 0.24);
      }, intro);

      return () => ctx.revert();
    });

    // 2. Desktop Spatial Exhibition Choreography (`>= 1024px`) for all 6 plates
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1024px)', () => {
      const plates = Array.from(track.querySelectorAll<HTMLElement>('[data-atelier-plate]'));
      const metas = metaRefs.current.filter((el): el is HTMLElement => Boolean(el));
      const numerals = Array.from(track.querySelectorAll<HTMLElement>('[data-atelier-numeral]'));
      const progressFill = track.querySelector<HTMLElement>('[data-atelier-progress-fill]');
      const plinth = track.querySelector<HTMLElement>('[data-atelier-plinth]');
      const capsule = track.querySelector<HTMLElement>('[data-atelier-capsule]');
      const bgGlow = track.querySelector<HTMLElement>('[data-atelier-env-glow]');

      if (plates.length === 0 || metas.length === 0) return;

      const animatedNodes = [
        ...plates,
        ...metas,
        ...numerals,
        progressFill,
        plinth,
        capsule,
        bgGlow,
      ].filter((el): el is HTMLElement => Boolean(el));

      const toggleWillChange = (active: boolean) => {
        for (const el of animatedNodes) {
          el.style.willChange = active ? 'transform, opacity' : 'auto';
        }
      };

      const syncPointerEvents = (activeIdx: number) => {
        metas.forEach((meta, idx) => {
          meta.style.pointerEvents = idx === activeIdx ? 'auto' : 'none';
        });
      };

      const ctx = gsap.context(() => {
        const count = plates.length;
        const arrivalEnd = 0.24;
        const tailHold = 0.05;
        const bodySpan = 1 - arrivalEnd - tailHold;
        const segmentSpan = count > 1 ? bodySpan / (count - 1) : bodySpan;

        const focalFractions: number[] = [];
        focalFractions.push(arrivalEnd + 0.02);
        for (let i = 1; i < count; i++) {
          const segStart = arrivalEnd + (i - 1) * segmentSpan + segmentSpan * 0.14;
          const handoffDur = segmentSpan * 0.62;
          focalFractions.push(Math.min(0.96, segStart + handoffDur + 0.015));
        }
        focalFractionsRef.current = focalFractions;

        plates.forEach((plate, idx) => {
          gsap.set(plate, {
            opacity: 0,
            xPercent: idx === 0 ? 0 : 28,
            yPercent: idx === 0 ? 6 : -2,
            scale: idx === 0 ? 0.92 : 0.78,
            rotateY: idx === 0 ? 0 : -10,
            zIndex: count - idx,
          });
        });

        metas.forEach((meta, idx) => {
          gsap.set(meta, {
            opacity: 0,
            y: 12,
            pointerEvents: idx === 0 ? 'auto' : 'none',
          });
        });

        numerals.forEach((num) => {
          gsap.set(num, { opacity: 0, y: 18 });
        });

        if (plinth) gsap.set(plinth, { opacity: 0, y: 20, scale: 0.97 });
        if (capsule) gsap.set(capsule, { opacity: 0, y: -12 });
        if (progressFill) gsap.set(progressFill, { scaleX: 1 / count });

        const tl = gsap.timeline({
          defaults: { ease: 'power2.out', force3D: true },
          scrollTrigger: {
            trigger: track,
            start: 'top 80%',
            end: 'bottom bottom',
            scrub: 0.42,
            refreshPriority: -1,
            invalidateOnRefresh: true,
            onToggle: ({ isActive }) => toggleWillChange(isActive),
            onLeave: () => toggleWillChange(false),
            onLeaveBack: () => toggleWillChange(false),
            onUpdate: (self) => {
              const p = self.progress;
              let nextIdx = 0;
              if (count > 1 && p > arrivalEnd) {
                for (let i = 1; i < count; i++) {
                  const midpoint = arrivalEnd + (i - 0.55) * segmentSpan;
                  if (p >= midpoint) nextIdx = i;
                }
              }
              if (nextIdx !== activePlateRef.current) {
                activePlateRef.current = nextIdx;
                syncPointerEvents(nextIdx);
                setActiveDesktopPlate(nextIdx);
              }
            },
          },
        });

        triggerRef.current = tl.scrollTrigger ?? null;

        // Stage 01 Arrival
        if (capsule) {
          tl.to(capsule, { opacity: 1, y: 0, duration: arrivalEnd * 0.7 }, 0.01);
        }
        if (plinth) {
          tl.to(plinth, { opacity: 1, y: 0, scale: 1, duration: arrivalEnd * 0.85 }, 0.02);
        }
        tl.to(
          plates[0],
          { opacity: 1, xPercent: 0, yPercent: 0, scale: 1, rotateY: 0, duration: arrivalEnd },
          0,
        );
        tl.to(metas[0], { opacity: 1, y: 0, duration: arrivalEnd * 0.8 }, 0.03);
        if (numerals[0]) {
          tl.to(numerals[0], { opacity: 1, y: 0, duration: arrivalEnd * 0.8 }, 0.03);
        }
        if (plates[1]) {
          tl.to(
            plates[1],
            { opacity: 0.42, xPercent: 25, yPercent: -2, scale: 0.78, rotateY: -9, duration: arrivalEnd * 0.9 },
            0.03,
          );
        }
        if (bgGlow) {
          tl.fromTo(bgGlow, { xPercent: -4, yPercent: 2 }, { xPercent: 4, yPercent: -2, duration: 1, ease: 'none' }, 0);
        }

        // Spatial Wing Handoffs across remaining certificates
        for (let i = 0; i < count - 1; i++) {
          const segStart = arrivalEnd + i * segmentSpan + segmentSpan * 0.14;
          const handoffDur = segmentSpan * 0.62;

          tl.to(
            plates[i],
            {
              opacity: 0,
              xPercent: -28,
              yPercent: 4,
              scale: 0.78,
              rotateY: 10,
              ease: 'power2.inOut',
              duration: handoffDur,
            },
            segStart,
          );
          tl.to(
            metas[i],
            { opacity: 0, y: -10, ease: 'power2.in', duration: handoffDur * 0.52 },
            segStart,
          );
          if (numerals[i]) {
            tl.to(
              numerals[i],
              { opacity: 0, y: -16, ease: 'power2.in', duration: handoffDur * 0.48 },
              segStart,
            );
          }

          tl.to(
            plates[i + 1],
            {
              opacity: 1,
              xPercent: 0,
              yPercent: 0,
              scale: 1,
              rotateY: 0,
              ease: 'power2.out',
              duration: handoffDur,
            },
            segStart + handoffDur * 0.1,
          );
          tl.to(
            metas[i + 1],
            { opacity: 1, y: 0, ease: 'power2.out', duration: handoffDur * 0.64 },
            segStart + handoffDur * 0.3,
          );
          if (numerals[i + 1]) {
            tl.to(
              numerals[i + 1],
              { opacity: 1, y: 0, ease: 'power2.out', duration: handoffDur * 0.58 },
              segStart + handoffDur * 0.24,
            );
          }

          if (plates[i + 2]) {
            tl.to(
              plates[i + 2],
              {
                opacity: 0.42,
                xPercent: 25,
                yPercent: -2,
                scale: 0.78,
                rotateY: -9,
                ease: 'power2.out',
                duration: handoffDur * 0.85,
              },
              segStart + handoffDur * 0.22,
            );
          }

          if (plinth) {
            tl.fromTo(
              plinth,
              { y: 4 },
              { y: 0, ease: 'power1.out', duration: handoffDur * 0.5 },
              segStart + handoffDur * 0.35,
            );
          }

          if (progressFill) {
            tl.to(
              progressFill,
              { scaleX: (i + 2) / count, ease: 'power1.inOut', duration: handoffDur },
              segStart,
            );
          }
        }

        tl.to({}, { duration: tailHold }, 1 - tailHold);
      }, track);

      return () => {
        triggerRef.current = null;
        toggleWillChange(false);
        ctx.revert();
      };
    });

    // 3. Compact Tablet / Mobile progression (`< 1024px`)
    mm.add('(prefers-reduced-motion: no-preference) and (max-width: 1023px)', () => {
      const compactCards = Array.from(
        track.querySelectorAll<HTMLElement>('[data-atelier-compact-card]'),
      );
      if (compactCards.length === 0) return;

      const ctx = gsap.context(() => {
        compactCards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: 'power2.out',
              force3D: true,
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                end: 'top 62%',
                scrub: 0.35,
                refreshPriority: -1,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      }, track);

      return () => ctx.revert();
    });

    // 4. Ledger Archive entrance
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          archive,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            force3D: true,
            scrollTrigger: {
              trigger: archive,
              start: 'top 92%',
              end: 'top 68%',
              scrub: 0.35,
              refreshPriority: -1,
              invalidateOnRefresh: true,
            },
          },
        );
      }, archive);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [items.length]);

  const scrollToPlate = (idx: number) => {
    const targetItem = items[idx];
    if (targetItem) setSelectedArchiveId(targetItem.id);

    const st = triggerRef.current;
    const fractions = focalFractionsRef.current;
    if (st && fractions[idx] !== undefined) {
      const targetY = Math.round(st.start + (st.end - st.start) * fractions[idx]);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      return;
    }

    const compactCard = trackRef.current?.querySelectorAll<HTMLElement>('[data-atelier-compact-card]')[idx];
    if (compactCard) {
      compactCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    trackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleArchiveKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = (idx + 1) % items.length;
      setSelectedArchiveId(items[nextIdx].id);
      const nextBtn = archiveSectionRef.current?.querySelectorAll<HTMLButtonElement>('[data-archive-row-btn]')[nextIdx];
      nextBtn?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIdx = (idx - 1 + items.length) % items.length;
      setSelectedArchiveId(items[prevIdx].id);
      const prevBtn = archiveSectionRef.current?.querySelectorAll<HTMLButtonElement>('[data-archive-row-btn]')[prevIdx];
      prevBtn?.focus();
    }
  };

  // Proportional exhibition scroll height tailored for 6 plates (~320svh desktop track)
  const trackHeightSvh = Math.max(180, items.length * 46 + 44);

  return (
    <div
      ref={rootRef}
      id="credentials"
      data-toolkit-reveal="card"
      data-credential-atelier
      className="relative w-full pt-6 sm:pt-8"
    >
      {/* Exhibition Threshold Introduction */}
      <div ref={introRef} className="relative overflow-hidden pb-10 pt-4 sm:pb-14 sm:pt-8">
        <span
          aria-hidden="true"
          data-atelier-intro="ghost"
          className="font-editorial pointer-events-none absolute -top-6 right-0 -z-10 select-none text-[clamp(10rem,20vw,18rem)] italic font-light leading-none tracking-tight text-[#302119]/[0.045]"
        >
          04
        </span>

        <p
          data-atelier-intro="eyebrow"
          className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C46D4E]"
        >
          {copy.eyebrow}
        </p>

        <h3 className="mt-4 leading-[0.94] tracking-[-0.035em] text-[#302119]">
          <span
            data-atelier-intro="line1"
            className="font-display block text-[clamp(2.5rem,5.4vw,4.9rem)] font-extrabold uppercase"
          >
            {copy.titleLeading}
          </span>
          <span
            data-atelier-intro="line2"
            className="font-editorial mt-1 block text-[clamp(2.85rem,6.2vw,5.6rem)] font-medium italic text-[#C46D4E] sm:pl-[14%]"
          >
            {copy.titleAccent}
          </span>
        </h3>

        <div className="mt-8 grid grid-cols-1 items-start gap-5 sm:pl-[14%] lg:grid-cols-12">
          <div className="flex items-start gap-5 lg:col-span-8">
            <span
              aria-hidden="true"
              data-atelier-intro="spine"
              className="mt-1 hidden h-14 w-px shrink-0 origin-top bg-gradient-to-b from-[#C46D4E]/70 to-[#302119]/10 sm:block"
            />
            <div data-atelier-intro="thesis">
              <p className="max-w-lg text-sm leading-[1.7] text-[#493326]/84 sm:text-[15.5px]">
                {copy.subtitle}
              </p>
              <p className="mt-2.5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#493326]/58">
                <Compass size={12} className="text-[#C46D4E]" aria-hidden="true" />
                <span>{String(items.length).padStart(2, '0')} Authentic Plates · Scroll to Inspect</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Approved Spatial Exhibition Stage (All 6 Authentic Certificates) */}
      <div
        ref={trackRef}
        data-atelier-track
        style={{ '--atelier-track-h': `${trackHeightSvh}svh` } as React.CSSProperties}
        className="relative lg:min-h-[var(--atelier-track-h)] motion-reduce:lg:!min-h-0"
      >
        {/* DESKTOP (lg+) */}
        <div
          data-atelier-sticky
          data-active-plate={activeDesktopPlate}
          className="hidden lg:sticky lg:top-[78px] lg:flex lg:min-h-[calc(100svh-102px)] lg:flex-col lg:justify-center lg:py-4 motion-reduce:!hidden"
        >
          {/* Warm sculptural environmental lighting & hairline arcs behind crystal Liquid Glass */}
          <div
            aria-hidden="true"
            data-atelier-env-glow
            className="pointer-events-none absolute -inset-x-24 -inset-y-12 -z-10"
            style={{
              backgroundImage: [
                'radial-gradient(46rem 34rem at 46% 48%, rgba(232, 214, 185, 0.86), transparent 64%)',
                'radial-gradient(24rem 18rem at 82% 76%, rgba(196, 109, 78, 0.16), transparent 62%)',
                'radial-gradient(28rem 22rem at 86% 78%, rgba(217, 195, 165, 0.56), transparent 60%)',
                'radial-gradient(34rem 24rem at 22% 28%, rgba(120, 155, 154, 0.13), transparent 62%)',
              ].join(', '),
            }}
          >
            <svg
              viewBox="0 0 1280 720"
              fill="none"
              className="h-full w-full opacity-90"
              preserveAspectRatio="xMidYMid slice"
            >
              <circle cx="885" cy="495" r="245" stroke="#302119" strokeOpacity="0.14" strokeWidth="1.25" />
              <circle cx="885" cy="495" r="168" stroke="#C46D4E" strokeOpacity="0.26" strokeWidth="1.45" />
              <circle cx="885" cy="495" r="96" stroke="#302119" strokeOpacity="0.12" strokeWidth="1.1" />
              <line x1="120" y1="360" x2="1180" y2="360" stroke="#302119" strokeOpacity="0.065" strokeWidth="1" />
              <line x1="600" y1="70" x2="600" y2="660" stroke="#302119" strokeOpacity="0.06" strokeWidth="1" />
              <line x1="690" y1="680" x2="1140" y2="305" stroke="#C46D4E" strokeOpacity="0.14" strokeWidth="1.15" />
            </svg>
          </div>

          <div className="relative mx-auto w-full max-w-[1160px] pb-6 pt-3">
            {/* Upper Pole: Editorial Numeral Index + Liquid Glass Curator Capsule */}
            <div className="relative z-30 flex items-center justify-between gap-6">
              <div className="flex items-baseline gap-4">
                <div className="relative grid h-14 w-16 grid-cols-1 items-baseline overflow-hidden">
                  {items.map((item, idx) => (
                    <span
                      key={item.id}
                      data-atelier-numeral={idx}
                      className="font-editorial col-start-1 row-start-1 text-5xl font-light italic leading-none tracking-[-0.03em] text-[#302119]"
                    >
                      {item.indexLabel}
                    </span>
                  ))}
                </div>
                <div className="space-y-1.5">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#493326]/65">
                    Exhibition Focus · {items[activeDesktopPlate]?.indexLabel ?? '01'} /{' '}
                    {String(items.length).padStart(2, '0')}
                  </span>
                  <div
                    aria-hidden="true"
                    className="h-[2px] w-28 overflow-hidden rounded-full bg-[#302119]/12"
                  >
                    <div
                      data-atelier-progress-fill
                      className="h-full w-full origin-left rounded-full bg-[#C46D4E]"
                    />
                  </div>
                </div>
              </div>

              <div data-atelier-capsule>
                <CuratorFloatingCapsule
                  items={items}
                  activePlate={activeDesktopPlate}
                  onSelectPlate={scrollToPlate}
                />
              </div>
            </div>

            {/* Central Spatial Artwork Deck (6 plates, natural aspect ratios preserved) */}
            <div
              data-atelier-canvas
              className="relative mx-auto mt-2 flex h-[clamp(330px,45svh,405px)] w-full max-w-[960px] items-center justify-center [perspective:1500px]"
            >
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  data-atelier-plate={idx}
                  className="pointer-events-none absolute inset-0 flex items-center justify-center [transform-style:preserve-3d]"
                >
                  <div className="pointer-events-auto lg:-translate-x-20 xl:-translate-x-24">
                    <ExhibitionArtworkPlate item={item} variant="featured" />
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom-Right Diagonal Pole: Crystal Liquid Glass Specimen Tile */}
            <div
              data-atelier-plinth
              className="relative z-30 ml-auto -mt-12 w-full max-w-[405px] lg:-mt-16 lg:mr-2"
            >
              <ExhibitionGlassSpecimenTile
                items={items}
                activePlate={activeDesktopPlate}
                totalCount={items.length}
                onMetaRef={(el, idx) => {
                  metaRefs.current[idx] = el;
                }}
              />
            </div>
          </div>
        </div>

        {/* TABLET & MOBILE (< 1024px) & REDUCED-MOTION */}
        <div className="space-y-8 lg:hidden motion-reduce:!block motion-reduce:space-y-8">
          {items.map((item) => (
            <article
              key={item.id}
              data-atelier-compact-card
              className="rounded-2xl border border-[#302119]/12 bg-[#FBF7F0]/82 p-4 sm:p-6"
            >
              <ExhibitionArtworkPlate item={item} variant="compact" />

              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C46D4E]">
                    Plate {item.indexLabel} · {item.category}
                  </span>
                  {item.duration && (
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#493326]/60">
                      {item.duration}
                    </span>
                  )}
                </div>

                <h4 className="font-editorial mt-2 text-2xl font-medium leading-[1.14] tracking-[-0.02em] text-[#302119]">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs font-medium text-[#493326]/82">
                  {item.issuer} · {item.date}
                </p>
                <p className="mt-3 text-sm leading-[1.65] text-[#493326]/86">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#302119]/12 bg-[#F7F1E7] px-2.5 py-0.5 text-[10px] font-medium text-[#302119]/84"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#302119]/10 pt-4">
                  <CredentialActionLink item={item} />
                  {item.certificateId && (
                    <span className="font-mono text-[10px] text-[#493326]/58">
                      ID: {item.certificateId.slice(0, 12)}…
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* PHASE 5: Archive Ledger Transformed into Liquid Glass Exhibition Catalogue */}
      <div
        ref={archiveSectionRef}
        data-credential-archive
        className="relative mt-14 border-t border-[#302119]/14 pt-12 sm:mt-16 sm:pt-14"
      >
        {/* Subtle tonal illumination behind Catalogue Preview Lens */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 bottom-0 top-12 -z-10 w-full max-w-[620px] opacity-85"
          style={{
            backgroundImage: [
              'radial-gradient(28rem 22rem at 78% 48%, rgba(196, 109, 78, 0.22), transparent 62%)',
              'radial-gradient(32rem 26rem at 58% 66%, rgba(232, 214, 185, 0.8), transparent 66%)',
            ].join(', '),
          }}
        />

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#C46D4E]">
              {copy.archiveEyebrow}
            </p>
            <h4 className="font-editorial mt-1.5 text-2xl font-medium tracking-[-0.02em] text-[#302119] sm:text-3xl">
              {copy.archiveTitle}
            </h4>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#493326]/76 sm:text-sm">
            {copy.archiveSubtitle}
          </p>
        </div>

        {/* Catalogue Layout: Left Editorial Index Rows + Right Synchronized Liquid Glass Lens */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div
            role="list"
            aria-label="Credential archive ledger"
            className="divide-y divide-[#302119]/12 border-y border-[#302119]/14 lg:col-span-7"
          >
            {items.map((item, idx) => {
              const isSelected = item.id === selectedArchiveItem?.id;
              return (
                <div
                  key={item.id}
                  role="listitem"
                  className={`relative flex items-center gap-3.5 px-3 py-3.5 transition-[background-color,border-color] duration-200 sm:gap-4 sm:px-4 ${
                    isSelected
                      ? 'border-l-2 border-l-[#C46D4E] bg-[#E8D6B9]/32'
                      : 'border-l-2 border-l-transparent hover:bg-[#E8D6B9]/16'
                  }`}
                >
                  <button
                    type="button"
                    data-archive-row-btn
                    aria-controls={archiveRegionId}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedArchiveId(item.id)}
                    onKeyDown={(e) => handleArchiveKeyDown(e, idx)}
                    className="flex min-w-0 flex-1 cursor-pointer items-center gap-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C46D4E] sm:gap-4"
                  >
                    <span
                      className={`font-editorial w-6 shrink-0 text-xl italic font-medium transition-colors ${
                        isSelected ? 'text-[#C46D4E]' : 'text-[#493326]/65'
                      }`}
                    >
                      {item.indexLabel}
                    </span>

                    <ExhibitionArtworkPlate item={item} variant="ledger" />

                    <div className="min-w-0 flex-1">
                      <p className="font-editorial truncate text-lg font-medium tracking-[-0.015em] text-[#302119] sm:text-xl">
                        {item.title}
                      </p>
                      <p className="mt-0.5 truncate text-[11.5px] text-[#493326]/78">
                        {item.issuer} · {item.date}
                      </p>
                    </div>
                  </button>

                  <div className="flex shrink-0 items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => scrollToPlate(idx)}
                      className="hidden cursor-pointer rounded-full border border-[#302119]/16 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#302119]/80 transition-colors hover:border-[#C46D4E] hover:text-[#C46D4E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C46D4E] sm:inline-flex"
                    >
                      Stage
                    </button>

                    <a
                      href={item.credentialUrl ?? item.documentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${item.title} certificate`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#302119]/14 text-[#302119]/75 transition-colors hover:border-[#C46D4E] hover:text-[#C46D4E]"
                    >
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Synchronized Liquid Glass Catalogue Companion Lens */}
          {selectedArchiveItem && (
            <div className="lg:sticky lg:top-[104px] lg:col-span-5">
              <ArchiveLiquidGlassLens
                item={selectedArchiveItem}
                totalCount={items.length}
                panelId={archiveRegionId}
                onFocusExhibition={() => {
                  const idx = items.findIndex((x) => x.id === selectedArchiveItem.id);
                  if (idx !== -1) scrollToPlate(idx);
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
