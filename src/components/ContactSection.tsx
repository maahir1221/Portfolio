'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertCircle, ArrowUp, ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';
import { useLiquidGlass } from '@/components/LiquidGlassSurface';
import { Monogram } from '@/components/Monogram';
import '@/styles/contact-studio.css';

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface EditorialChannel {
  index: string;
  id: 'linkedin' | 'github' | 'resume';
  label: string;
  handle: string;
  descriptor: string;
  href: string;
  ariaLabel: string;
}

type CopyState = 'idle' | 'copied' | 'error';

/**
 * Spatial Correspondence Focal Object (Approved Composition & Effects Preserved):
 * Pairs an angled chromatic/architectural backing folio plate behind the authentic
 * crystal Liquid Glass dispatch lens (`useLiquidGlass` + cursor light + `.about-glass-sheen`).
 */
function CorrespondenceGlassArtefact({
  location,
  emailHref,
  emailAddress,
  copyState,
  onCopyEmail,
}: {
  location: string;
  emailHref: string;
  emailAddress: string;
  copyState: CopyState;
  onCopyEmail: () => void;
}) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const glassRef = useRef<HTMLDivElement>(null);

  useLiquidGlass(glassRef, {
    refract: true,
    interactive: true,
    haloSize: 225,
    maxMapEdge: 760,
    config: {
      blurRadius: 0.22,
      edgeIntensity: 0.056,
      edgeDistance: 0.095,
      rimIntensity: 0.068,
      rimDistance: 0.48,
      baseIntensity: 0.048,
      baseDistance: 0.095,
      cornerBoost: 0.036,
      rippleEffect: 0.16,
      warp: true,
    },
  });

  // Suspended magnetic resistance physics for ONLY the foreground glass tile
  // (backing folio plate, concentric rings, and background remain 100% stationary)
  useEffect(() => {
    const zone = zoneRef.current;
    const glass = glassRef.current;
    if (!zone || !glass || typeof window === 'undefined') return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reducedMotion || !finePointer) return;

    const MAX_X = 13;
    const MAX_Y = 10;
    const MAX_ROT = 0.55;
    const STIFFNESS = 0.056;
    const DAMPING = 0.78;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let velX = 0;
    let velY = 0;
    let rafId = 0;
    let cachedRect: DOMRect | null = null;

    const tick = () => {
      rafId = 0;
      velX = (velX + (targetX - curX) * STIFFNESS) * DAMPING;
      velY = (velY + (targetY - curY) * STIFFNESS) * DAMPING;
      curX += velX;
      curY += velY;

      const rot = (curX / MAX_X) * MAX_ROT;
      glass.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) rotate(${rot.toFixed(3)}deg)`;

      const settled =
        Math.abs(targetX - curX) < 0.02 &&
        Math.abs(targetY - curY) < 0.02 &&
        Math.abs(velX) < 0.015 &&
        Math.abs(velY) < 0.015;

      if (!settled) {
        rafId = requestAnimationFrame(tick);
      } else if (targetX === 0 && targetY === 0) {
        curX = 0;
        curY = 0;
        velX = 0;
        velY = 0;
        glass.style.transform = '';
      }
    };

    const kick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerEnter = () => {
      cachedRect = zone.getBoundingClientRect();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const rect = cachedRect ?? zone.getBoundingClientRect();
      cachedRect = rect;
      if (rect.width < 2 || rect.height < 2) return;

      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      // Tanh magnetic resistance saturates gently as the cursor pulls further away from center
      targetX = Math.tanh(nx * 1.15) * MAX_X;
      targetY = Math.tanh(ny * 1.15) * MAX_Y;
      kick();
    };

    const onPointerLeave = () => {
      cachedRect = null;
      targetX = 0;
      targetY = 0;
      kick();
    };

    const onScrollOrResize = () => {
      cachedRect = null;
    };

    zone.addEventListener('pointerenter', onPointerEnter, { passive: true });
    zone.addEventListener('pointermove', onPointerMove, { passive: true });
    zone.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      zone.removeEventListener('pointerenter', onPointerEnter);
      zone.removeEventListener('pointermove', onPointerMove);
      zone.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      glass.style.transform = '';
    };
  }, []);

  const isCopied = copyState === 'copied';

  return (
    <div
      ref={zoneRef}
      data-contact-reveal="artefact"
      data-contact-magnetic-zone
      className="relative mx-auto w-full max-w-[430px] pt-3 lg:ml-auto lg:mr-0"
    >
      {/* Layer 1: Underlying Architectural Correspondence Folio Plate (remains stationary during hover) */}
      <div
        aria-hidden="true"
        data-contact-depth="folio-plane"
        data-contact-reveal="artefact-back"
        className="relative ml-4 mr-1 overflow-hidden rounded-[24px] border border-[#302119]/16 shadow-[0_24px_54px_-18px_rgba(48,33,25,0.22)] sm:ml-6"
        style={{
          background:
            'linear-gradient(132deg, #FBF7F0 0%, #EFE1CE 44%, #C46D4E 78%, #302119 100%)',
        }}
      >
        <svg
          viewBox="0 0 420 260"
          fill="none"
          className="block h-[220px] w-full sm:h-[248px]"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-20 225 C85 182, 200 102, 435 66 L435 280 L-20 280 Z"
            fill="#8D452D"
            fillOpacity="0.82"
          />
          <path
            d="M110 280 C215 210, 315 148, 435 128 L435 280 Z"
            fill="#302119"
            fillOpacity="0.88"
          />
          <path
            d="M-15 186 C110 138, 225 60, 435 26"
            stroke="#C46D4E"
            strokeWidth="2.2"
            strokeOpacity="0.88"
          />
          <path
            d="M36 252 L386 24"
            stroke="#F7F1E7"
            strokeWidth="1.35"
            strokeOpacity="0.58"
          />
          <circle cx="292" cy="122" r="94" stroke="#E8D6B9" strokeOpacity="0.46" strokeWidth="1.25" />
          <circle cx="292" cy="122" r="56" stroke="#E38C70" strokeOpacity="0.78" strokeWidth="1.45" />
          <g stroke="#302119" strokeOpacity="0.22" strokeWidth="1">
            <line x1="28" y1="68" x2="210" y2="68" />
            <line x1="28" y1="92" x2="170" y2="92" />
            <line x1="28" y1="116" x2="140" y2="116" />
          </g>
          <text
            x="28"
            y="42"
            fill="#302119"
            fillOpacity="0.68"
            fontSize="9.5"
            fontWeight="600"
            letterSpacing="2.4"
          >
            DISPATCH · VOL. IV · {location.toUpperCase()}
          </text>
        </svg>
      </div>

      {/* Layer 2: Arrival Wrapper + Floating Crystal Liquid Glass Correspondence Lens */}
      <div
        data-contact-reveal="artefact-front"
        className="relative z-20 -mt-[168px] mr-4 sm:-mt-[186px] sm:mr-6"
      >
        <div
          ref={glassRef}
          data-contact-depth="glass-lens"
          data-contact-glass-artefact
          style={{
            borderRadius: '26px',
            background:
              'linear-gradient(138deg, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.04) 38%, rgba(247, 241, 231, 0.03) 72%, rgba(255, 255, 255, 0.16) 100%)',
            boxShadow:
              '0 30px 64px -16px rgba(48, 33, 25, 0.28), 0 12px 26px -8px rgba(48, 33, 25, 0.14), 0 0 0 1px rgba(48, 33, 25, 0.085), inset 0 1.5px 0 rgba(255, 255, 255, 0.94), inset 1.5px 0 0 rgba(255, 255, 255, 0.64), inset 0 -1.5px 0 rgba(48, 33, 25, 0.16), inset 0 0 0 1px rgba(255, 255, 255, 0.34)',
          }}
          className="about-glass-interactive liquid-glass-card liquid-glass-halo contact-artefact-card relative overflow-hidden p-5 sm:p-6"
        >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 z-25 h-px bg-gradient-to-r from-transparent via-white/95 to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-25 rounded-[26px]"
          style={{
            background:
              'radial-gradient(240px circle at var(--lg-hx, 50%) var(--lg-hy, 50%), rgba(255, 255, 255, 0.44), rgba(227, 140, 112, 0.1) 44%, transparent 72%)',
            opacity: 'calc(var(--lg-ho, 0) * 0.92)',
            transition: 'opacity 220ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
        <span aria-hidden="true" className="about-glass-sheen" />

        <div className="relative z-20 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/55 bg-[#F7F1E7]/72 px-3 py-1 backdrop-blur-[2px]">
              <Monogram tone="light" className="h-3 w-auto" />
              <span className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#302119]/85">
                Correspondence Studio
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#302119]/88 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#F7F1E7]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#E38C70]" />
              <span>Open</span>
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/55 bg-[#F7F1E7]/74 px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.72)]">
            <div className="min-w-0">
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#493326]/82">
                Primary Channel
              </p>
              <p className="font-editorial mt-0.5 truncate text-xl font-medium italic text-[#1E140F] sm:text-2xl">
                Direct Dispatch
              </p>
            </div>

            <div className="shrink-0 text-right">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#302119]/20 bg-[#F7F1E7]/90 text-[#302119] shadow-sm">
                <Mail size={15} strokeWidth={1.85} aria-hidden="true" />
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-0.5">
            <button
              type="button"
              onClick={onCopyEmail}
              aria-label={isCopied ? 'Email address copied to clipboard' : `Copy ${emailAddress} from studio artefact`}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/60 bg-[#F7F1E7]/82 px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#302119] shadow-[0_6px_16px_rgba(48,33,25,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C46D4E]"
            >
              {isCopied ? (
                <>
                  <Check size={12.5} strokeWidth={2.3} className="text-[#C46D4E]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={12.5} strokeWidth={1.9} className="text-[#C46D4E]" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={emailHref}
              aria-label={`Compose message to ${emailAddress}`}
              className="group/compose inline-flex items-center gap-1.5 rounded-full bg-[#302119] px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#F7F1E7] shadow-[0_8px_18px_rgba(48,33,25,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C46D4E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C46D4E]"
            >
              <span>Write</span>
              <ArrowUpRight
                size={12.5}
                strokeWidth={2.1}
                className="transition-transform duration-200 group-hover/compose:translate-x-0.5 group-hover/compose:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

/**
 * 04 / CONTACT — The Correspondence Studio:
 * Coordinated arrival transition, approved spatial Correspondence Glass Artefact,
 * tactile 4-stage Copy Email impulse, coordinated Focal Row connection index,
 * and deliberate portfolio signature footer reveal.
 */
export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyBtnRef = useRef<HTMLButtonElement>(null);
  const copyIconRef = useRef<HTMLSpanElement>(null);
  const copyTextRef = useRef<HTMLSpanElement>(null);
  const copyFlashRef = useRef<HTMLSpanElement>(null);
  const copyStatusRef = useRef<HTMLSpanElement>(null);
  const topBtnRef = useRef<HTMLAnchorElement>(null);
  const channelListRef = useRef<HTMLUListElement>(null);
  const channelRowRefs = useRef<Array<HTMLLIElement | null>>([]);

  const [copyState, setCopyState] = useState<CopyState>('idle');
  const [activeChannel, setActiveChannel] = useState<number | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyAnimTlRef = useRef<gsap.core.Timeline | null>(null);

  const { hero, socials } = PORTFOLIO_CONFIG;

  const emailItem = socials.find((s) => s.id === 'email');
  const emailHref = emailItem?.href ?? 'mailto:maahirbhavsar@gmail.com';
  const emailAddress = emailHref.replace(/^mailto:/i, '');

  const linkedInHref =
    socials.find((s) => s.id === 'linkedin')?.href ?? 'https://www.linkedin.com/in/maahirb/';
  const githubHref =
    socials.find((s) => s.id === 'github')?.href ?? 'https://github.com/maahir1221';
  const resumeHref =
    hero.secondaryCta.href ??
    socials.find((s) => s.id === 'resume')?.href ??
    '/files/Maahir-Bhavsar-Resume.pdf';

  const channels: readonly EditorialChannel[] = [
    {
      index: '01',
      id: 'linkedin',
      label: 'LinkedIn',
      handle: '/in/maahirb',
      descriptor: 'Professional profile & background',
      href: linkedInHref,
      ariaLabel: 'Visit Maahir Bhavsar on LinkedIn (opens in new tab)',
    },
    {
      index: '02',
      id: 'github',
      label: 'GitHub',
      handle: '@maahir1221',
      descriptor: 'Code repositories & experiments',
      href: githubHref,
      ariaLabel: 'Visit Maahir Bhavsar on GitHub (opens in new tab)',
    },
    {
      index: '03',
      id: 'resume',
      label: 'Résumé',
      handle: 'PDF · Curriculum Vitae',
      descriptor: 'Open Maahir Bhavsar Résumé (PDF)',
      href: resumeHref,
      ariaLabel: 'Open Maahir Bhavsar résumé PDF in a new tab',
    },
  ];

  // Selective Liquid Glass controls on Copy Email pill & Back-to-Top capsule
  useLiquidGlass(copyBtnRef, {
    refract: true,
    interactive: true,
    haloSize: 138,
    maxMapEdge: 520,
    config: {
      blurRadius: 0.34,
      edgeIntensity: 0.044,
      edgeDistance: 0.14,
      rimIntensity: 0.056,
      rimDistance: 0.65,
      baseIntensity: 0.032,
      baseDistance: 0.12,
      cornerBoost: 0.046,
      rippleEffect: 0.15,
      warp: true,
    },
  });

  useLiquidGlass(topBtnRef, {
    refract: true,
    interactive: true,
    haloSize: 112,
    maxMapEdge: 440,
    config: {
      blurRadius: 0.36,
      edgeIntensity: 0.038,
      rimIntensity: 0.05,
      cornerBoost: 0.048,
      warp: true,
    },
  });

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyAnimTlRef.current?.kill();
    };
  }, []);

  // Viewport + visibility gating for calm studio light breath (pauses automatically offscreen/hidden)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof window === 'undefined') return;

    const syncVisibility = () => {
      section.setAttribute('data-contact-paused', document.hidden ? 'true' : 'false');
    };
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((e) => e.isIntersecting);
          section.setAttribute('data-contact-visible', visible ? 'true' : 'false');
        },
        { rootMargin: '160px 0px', threshold: 0 },
      );
      io.observe(section);
    }

    return () => {
      document.removeEventListener('visibilitychange', syncVisibility);
      io?.disconnect();
    };
  }, []);

  // Coordinated Section Entrance, Scrubbed Spatial Threshold & Footer Signature Reveal
  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const isCompact = window.innerWidth < 640;
        const xScale = isCompact ? 0.52 : 1;

        const rule = section.querySelector<HTMLElement>('[data-contact-reveal="rule"]');
        const eyebrowLeft = section.querySelector<HTMLElement>('[data-contact-reveal="eyebrow-left"]');
        const eyebrowRight = section.querySelector<HTMLElement>('[data-contact-reveal="eyebrow-right"]');
        const kicker = section.querySelector<HTMLElement>('[data-contact-reveal="kicker"]');
        const headlineLines = section.querySelectorAll<HTMLElement>('[data-contact-reveal="line"]');
        const artefactBack = section.querySelector<HTMLElement>('[data-contact-reveal="artefact-back"]');
        const artefactFront = section.querySelector<HTMLElement>('[data-contact-reveal="artefact-front"]');
        const noteCopy = section.querySelector<HTMLElement>('[data-contact-reveal="note-copy"]');
        const noteMeta = section.querySelector<HTMLElement>('[data-contact-reveal="note-meta"]');
        const emailBand = section.querySelector<HTMLElement>('[data-contact-reveal="email-band"]');
        const channelsIntro = section.querySelector<HTMLElement>('[data-contact-reveal="channels-intro"]');
        const channelRows = section.querySelectorAll<HTMLElement>('[data-contact-channel]');

        const envVeil = section.querySelector<HTMLElement>('[data-contact-depth="env"]');

        const footer = section.querySelector<HTMLElement>('[data-contact-reveal="footer"]');
        const footerRule = section.querySelector<HTMLElement>('[data-footer-rule]');
        const footerMonogram = section.querySelector<HTMLElement>('[data-footer-monogram]');
        const footerBrand = section.querySelector<HTMLElement>('[data-footer-brand]');
        const footerMeta = section.querySelector<HTMLElement>('[data-footer-meta]');
        const footerTop = section.querySelector<HTMLElement>('[data-footer-top]');

        const entranceTargets = [
          eyebrowLeft,
          eyebrowRight,
          kicker,
          ...Array.from(headlineLines),
          artefactBack,
          artefactFront,
          noteCopy,
          noteMeta,
          emailBand,
          channelsIntro,
          ...Array.from(channelRows),
        ].filter((el): el is HTMLElement => Boolean(el));

        // 1. Bilateral Resting Start States (left editorial from left, spatial artefact from right)
        if (eyebrowLeft) gsap.set(eyebrowLeft, { opacity: 0, x: -34 * xScale });
        if (eyebrowRight) gsap.set(eyebrowRight, { opacity: 0, x: 34 * xScale });
        if (kicker) gsap.set(kicker, { opacity: 0, x: -44 * xScale, y: 8 });
        if (headlineLines.length > 0) {
          gsap.set(headlineLines, { opacity: 0, x: -64 * xScale, yPercent: 48 });
        }
        if (noteCopy) gsap.set(noteCopy, { opacity: 0, x: -40 * xScale, y: 10 });
        if (noteMeta) gsap.set(noteMeta, { opacity: 0, x: -24 * xScale });

        if (artefactBack) {
          gsap.set(artefactBack, {
            opacity: 0,
            x: 86 * xScale,
            y: 18,
            rotate: 2.6,
            scale: 0.94,
          });
        }
        if (artefactFront) {
          gsap.set(artefactFront, {
            opacity: 0,
            x: 118 * xScale,
            y: 26,
            rotate: 2.2,
            scale: 0.92,
          });
        }

        if (emailBand) gsap.set(emailBand, { opacity: 0, y: 24 });
        if (channelsIntro) gsap.set(channelsIntro, { opacity: 0, x: -24 * xScale });
        if (channelRows.length > 0) gsap.set(channelRows, { opacity: 0, y: 16 });

        if (footerRule) gsap.set(footerRule, { scaleX: 0, transformOrigin: 'left center' });
        if (footerMonogram) gsap.set(footerMonogram, { opacity: 0, y: 12, scale: 0.92 });
        if (footerBrand) gsap.set(footerBrand, { opacity: 0, y: 12 });
        if (footerMeta) gsap.set(footerMeta, { opacity: 0, y: 10 });
        if (footerTop) gsap.set(footerTop, { opacity: 0, y: 14, scale: 0.94 });

        // 2. Scrubbed Ambient Horizon Transformation (keeps rings/lighting stationary during hover)
        const thresholdTl = gsap.timeline({
          defaults: { ease: 'none', force3D: true },
          scrollTrigger: {
            trigger: section,
            start: 'top 96%',
            end: 'top 20%',
            scrub: 0.45,
            refreshPriority: -2,
            invalidateOnRefresh: true,
          },
        });

        if (envVeil) {
          thresholdTl.fromTo(
            envVeil,
            { opacity: 0.24, y: 20, scale: 0.95 },
            { opacity: 1, y: 0, scale: 1 },
            0,
          );
        }
        if (rule) {
          thresholdTl.fromTo(
            rule,
            { scaleX: 0.08, opacity: 0.35, transformOrigin: 'left center' },
            { scaleX: 1, opacity: 1 },
            0,
          );
        }

        // 3. Cinematic Bilateral Converging Arrival Sequence (reversible, non-blocking)
        const enterTl = gsap.timeline({
          defaults: { ease: 'power3.out', force3D: true },
          onComplete: () => {
            gsap.set(entranceTargets, { clearProps: 'willChange' });
          },
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
            fastScrollEnd: true,
            refreshPriority: -2,
            invalidateOnRefresh: true,
          },
        });

        if (eyebrowLeft) {
          enterTl.to(eyebrowLeft, { opacity: 1, x: 0, duration: 0.56, clearProps: 'transform' }, 0);
        }
        if (eyebrowRight) {
          enterTl.to(eyebrowRight, { opacity: 1, x: 0, duration: 0.56, clearProps: 'transform' }, 0.02);
        }
        if (kicker) {
          enterTl.to(
            kicker,
            { opacity: 1, x: 0, y: 0, duration: 0.62, clearProps: 'transform' },
            0.06,
          );
        }
        if (headlineLines.length > 0) {
          enterTl.to(
            headlineLines,
            {
              opacity: 1,
              x: 0,
              yPercent: 0,
              duration: 0.82,
              stagger: 0.095,
              ease: 'power4.out',
              clearProps: 'transform',
            },
            0.12,
          );
        }

        // Spatial Correspondence Studio emerges from the right in staggered 2-plane depth
        if (artefactBack) {
          enterTl.to(
            artefactBack,
            {
              opacity: 1,
              x: 0,
              y: 0,
              rotate: -1,
              scale: 1,
              duration: 0.88,
              ease: 'power3.out',
              clearProps: 'transform',
            },
            0.08,
          );
        }
        if (artefactFront) {
          enterTl.to(
            artefactFront,
            {
              opacity: 1,
              x: 0,
              y: 0,
              rotate: 0,
              scale: 1,
              duration: 0.94,
              ease: 'power4.out',
              clearProps: 'transform',
            },
            0.14,
          );
        }

        if (noteCopy) {
          enterTl.to(
            noteCopy,
            { opacity: 1, x: 0, y: 0, duration: 0.64, clearProps: 'transform' },
            0.26,
          );
        }
        if (noteMeta) {
          enterTl.to(
            noteMeta,
            { opacity: 1, x: 0, duration: 0.52, clearProps: 'transform' },
            0.34,
          );
        }
        if (emailBand) {
          enterTl.to(
            emailBand,
            { opacity: 1, y: 0, duration: 0.6, clearProps: 'transform' },
            0.34,
          );
        }
        if (channelsIntro) {
          enterTl.to(
            channelsIntro,
            { opacity: 1, x: 0, duration: 0.52, clearProps: 'transform' },
            0.4,
          );
        }
        if (channelRows.length > 0) {
          enterTl.to(
            channelRows,
            {
              opacity: 1,
              y: 0,
              duration: 0.52,
              stagger: 0.075,
              clearProps: 'transform',
            },
            0.44,
          );
        }

        // 4. Independent, Understated Portfolio Signature Footer Reveal
        if (footer) {
          const footerTl = gsap.timeline({
            defaults: { ease: 'power3.out', force3D: true },
            scrollTrigger: {
              trigger: footer,
              start: 'top 98%',
              toggleActions: 'play none none reverse',
              fastScrollEnd: true,
              refreshPriority: -2,
              invalidateOnRefresh: true,
            },
          });

          if (footerRule) {
            footerTl.to(footerRule, { scaleX: 1, duration: 0.62, ease: 'power2.inOut' }, 0);
          }
          if (footerMonogram) {
            footerTl.to(
              footerMonogram,
              { opacity: 1, y: 0, scale: 1, duration: 0.45, clearProps: 'transform' },
              0.1,
            );
          }
          if (footerBrand) {
            footerTl.to(
              footerBrand,
              { opacity: 1, y: 0, duration: 0.48, clearProps: 'transform' },
              0.15,
            );
          }
          if (footerMeta) {
            footerTl.to(
              footerMeta,
              { opacity: 1, y: 0, duration: 0.44, clearProps: 'transform' },
              0.2,
            );
          }
          if (footerTop) {
            footerTl.to(
              footerTop,
              { opacity: 1, y: 0, scale: 1, duration: 0.52, ease: 'back.out(1.4)', clearProps: 'transform' },
              0.24,
            );
          }
        }
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // Coordinated GSAP "Focal Row" Interaction across LinkedIn, GitHub & Résumé
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const rows = channelRowRefs.current.filter((el): el is HTMLLIElement => Boolean(el));
    if (rows.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      rows.forEach((row, idx) => {
        row.style.opacity = activeChannel === null || activeChannel === idx ? '1' : '0.62';
        row.style.transform = '';
        row.style.boxShadow = '';
        row.style.backgroundColor =
          activeChannel === idx ? 'rgba(251, 247, 240, 0.9)' : '';
        row.style.borderRadius = activeChannel === idx ? '14px' : '';
      });
      return;
    }

    const isMobile = window.innerWidth < 640;

    rows.forEach((row, idx) => {
      if (activeChannel === null) {
        gsap.to(row, {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          backgroundColor: 'rgba(251, 247, 240, 0)',
          borderRadius: '0px',
          boxShadow: '0 0 0 0 rgba(48, 33, 25, 0)',
          zIndex: 1,
          duration: 0.42,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      } else if (idx === activeChannel) {
        gsap.to(row, {
          x: isMobile ? 4 : 12,
          y: -4,
          scale: isMobile ? 1.012 : 1.022,
          opacity: 1,
          backgroundColor: 'rgba(251, 247, 240, 0.92)',
          borderRadius: '14px',
          boxShadow:
            '0 22px 44px -14px rgba(48, 33, 25, 0.18), 0 6px 16px -6px rgba(196, 109, 78, 0.12)',
          zIndex: 20,
          duration: 0.44,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      } else {
        gsap.to(row, {
          x: isMobile ? -2 : -6,
          y: 0,
          scale: 0.968,
          opacity: 0.48,
          backgroundColor: 'rgba(48, 33, 25, 0.03)',
          borderRadius: '6px',
          boxShadow: '0 0 0 0 rgba(48, 33, 25, 0)',
          zIndex: 1,
          duration: 0.44,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }
    });
  }, [activeChannel]);

  // Tactile 4-stage Copy Email Impulse: Press -> Momentum Launch -> Confirmation -> Recovery
  const playCopyFeedbackTimeline = useCallback((nextState: 'copied' | 'error') => {
    const btn = copyBtnRef.current;
    const icon = copyIconRef.current;
    const text = copyTextRef.current;
    const flash = copyFlashRef.current;
    const status = copyStatusRef.current;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !btn) return;

    copyAnimTlRef.current?.kill();

    const tl = gsap.timeline({ defaults: { force3D: true } });
    copyAnimTlRef.current = tl;

    // Stage 1 (Press compression) -> Stage 2 (Decisive recoil & specular burst)
    tl.to(btn, { scale: 0.91, y: 3, duration: 0.08, ease: 'power2.in' })
      .to(btn, {
        scale: 1.055,
        y: -2.5,
        duration: 0.22,
        ease: 'back.out(2.2)',
      })
      .to(btn, {
        scale: 1,
        y: 0,
        duration: 0.26,
        ease: 'power3.out',
        clearProps: 'transform',
      });

    if (nextState === 'copied') {
      if (icon) {
        tl.fromTo(
          icon,
          { scale: 0.45, rotate: -22, y: 4 },
          { scale: 1, rotate: 0, y: 0, duration: 0.34, ease: 'back.out(2.4)', clearProps: 'transform' },
          0.08,
        );
      }
      if (text) {
        tl.fromTo(
          text,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.24, ease: 'power3.out', clearProps: 'transform' },
          0.1,
        );
      }
      if (flash) {
        tl.fromTo(
          flash,
          { opacity: 0.85, xPercent: -115 },
          { opacity: 0, xPercent: 120, duration: 0.56, ease: 'power2.out' },
          0.08,
        );
      }
      if (status) {
        tl.fromTo(
          status,
          { opacity: 0, x: -8 },
          { opacity: 1, x: 0, duration: 0.28, ease: 'power3.out', clearProps: 'transform,opacity' },
          0.1,
        );
      }
    } else {
      if (btn) {
        tl.fromTo(
          btn,
          { x: -4 },
          { x: 0, duration: 0.32, ease: 'power2.out', clearProps: 'transform' },
          0.08,
        );
      }
    }
  }, []);

  const handleCopyPointerDown = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !copyBtnRef.current) return;
    gsap.to(copyBtnRef.current, {
      scale: 0.93,
      y: 2,
      duration: 0.08,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handleCopyEmail = async () => {
    let success = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(emailAddress);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = emailAddress;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        textarea.style.pointerEvents = 'none';
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    const nextState: CopyState = success ? 'copied' : 'error';
    setCopyState(nextState);
    playCopyFeedbackTimeline(nextState);

    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setCopyState('idle');
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReduced && copyTextRef.current) {
        gsap.fromTo(
          copyTextRef.current,
          { opacity: 0.4, y: -4 },
          { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out', clearProps: 'transform' },
        );
      }
    }, 2400);
  };

  const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', '#top');
    }
  };

  const isCopied = copyState === 'copied';
  const isError = copyState === 'error';

  return (
    <section
      ref={sectionRef}
      id="contact"
      data-contact-visible="true"
      aria-labelledby="contact-heading"
      className="relative z-10 w-full overflow-x-clip bg-[#F7F1E7] text-[#302119]"
    >
      {/* Atmosphere: warm parchment evolution with viewport-gated soft studio light & architectural lines */}
      <div
        aria-hidden="true"
        data-contact-depth="env"
        className="pointer-events-none absolute inset-0 z-0 origin-center overflow-hidden"
        style={{
          backgroundImage: [
            'linear-gradient(180deg, #F7F1E7 0%, #F4ECDF 42%, #EFE1CE 100%)',
            'radial-gradient(54rem 38rem at 16% 24%, rgba(232, 214, 185, 0.78), transparent 64%)',
            'radial-gradient(36rem 28rem at 80% 34%, rgba(196, 109, 78, 0.24), transparent 58%)',
            'radial-gradient(46rem 30rem at 76% 86%, rgba(120, 155, 154, 0.14), transparent 64%)',
          ].join(', '),
        }}
      >
        <div
          className="contact-ambient-light absolute -right-24 top-12 h-[420px] w-[420px] rounded-full sm:h-[540px] sm:w-[540px]"
          style={{
            background:
              'radial-gradient(circle, rgba(196, 109, 78, 0.2) 0%, rgba(232, 214, 185, 0.26) 44%, transparent 72%)',
          }}
        />

        {/* Vertical architectural margin grid lines continuing seamlessly from Toolkit */}
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <g stroke="#18252D" strokeOpacity="0.05" strokeWidth="1" vectorEffect="non-scaling-stroke">
            <line x1="112" y1="0" x2="112" y2="900" />
            <line x1="540" y1="0" x2="540" y2="900" />
            <line x1="1020" y1="0" x2="1020" y2="900" />
            <line x1="1328" y1="0" x2="1328" y2="900" />
          </g>
        </svg>

        {/* Aspect-safe architectural studio horizon arcs */}
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="1135" cy="310" r="320" stroke="#C46D4E" strokeOpacity="0.16" strokeWidth="1.2" />
          <circle cx="1135" cy="310" r="210" stroke="#302119" strokeOpacity="0.08" strokeWidth="1" />
        </svg>

        <div className="work-grain-overlay absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-8 pt-6 sm:px-8 sm:pb-10 lg:px-14">
        {/* Continuous Drawing Horizon Threshold from Credential Atelier */}
        <div className="relative pt-14 sm:pt-18 lg:pt-[86px]">
          <span
            aria-hidden="true"
            data-contact-reveal="rule"
            className="absolute inset-x-0 top-0 block h-px bg-[#302119]/16"
          />

          {/* Eyebrow Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p
              data-contact-reveal="eyebrow-left"
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C46D4E]"
            >
              04 / CONTACT
            </p>
            <p
              data-contact-reveal="eyebrow-right"
              className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#493326]/65"
            >
              The Correspondence Studio
            </p>
          </div>

          {/* Asymmetric Closing Statement + Spatial Correspondence Glass Artefact */}
          <div className="mt-7 grid grid-cols-1 items-start gap-10 lg:mt-8 lg:grid-cols-12 lg:gap-12">
            {/* Left (7 Cols): Art-Directed Expressive Statement (Generous Unclipped Italic Masking) + Supporting Copy */}
            <div className="lg:col-span-7">
              <p
                data-contact-reveal="kicker"
                className="font-display text-xs font-bold uppercase tracking-[0.22em] text-[#302119]/78 sm:text-[13px]"
              >
                IDEAS DESERVE TO BE BUILT.
              </p>

              <h2 id="contact-heading" className="mt-3.5 text-[#302119]">
                <span className="contact-line-mask block">
                  <span
                    data-contact-reveal="line"
                    className="font-display block text-[clamp(2.45rem,5.2vw,4.95rem)] font-extrabold leading-[0.98] tracking-[-0.035em]"
                  >
                    Let’s make
                  </span>
                </span>

                <span className="contact-line-mask block sm:pl-[5%]">
                  <span
                    data-contact-reveal="line"
                    className="font-editorial block text-[clamp(2.75rem,5.8vw,5.45rem)] font-normal leading-[0.98] tracking-[-0.025em]"
                  >
                    something
                  </span>
                </span>

                <span className="contact-line-mask block sm:pl-[11%]">
                  <span
                    data-contact-reveal="line"
                    data-contact-italic-line
                    className="font-editorial block py-[0.04em] text-[clamp(3.05rem,6.5vw,6.15rem)] font-light italic leading-[1.06] tracking-[-0.025em] text-[#C46D4E]"
                  >
                    meaningful.
                  </span>
                </span>
              </h2>

              <div className="mt-7 max-w-xl sm:mt-8">
                <div
                  data-contact-reveal="note-copy"
                  className="border-l border-[#C46D4E]/55 pl-5 sm:pl-6"
                >
                  <p className="text-base leading-[1.72] text-[#493326]/90 sm:text-[17px]">
                    Whether it’s an interesting idea, a collaboration, or simply a conversation
                    about technology — my inbox is open.
                  </p>
                </div>

                <div
                  data-contact-reveal="note-meta"
                  className="mt-4 flex items-center gap-2.5 pl-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#493326]/72 sm:pl-6"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rounded-full bg-[#C46D4E]"
                  />
                  <span>{hero.location} · Open to Collaborate</span>
                </div>
              </div>
            </div>

            {/* Right (5 Cols): Spatial Correspondence Glass Artefact */}
            <div className="lg:col-span-5 lg:pt-4">
              <CorrespondenceGlassArtefact
                location={hero.location}
                emailHref={emailHref}
                emailAddress={emailAddress}
                copyState={copyState}
                onCopyEmail={handleCopyEmail}
              />
            </div>
          </div>

          {/* Monumental Unboxed Email Correspondence Band */}
          <div
            data-contact-reveal="email-band"
            className="mt-10 border-y border-[#302119]/14 py-6 sm:mt-12 sm:py-7 lg:py-8"
          >
            <p className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#C46D4E]">
              <Mail size={12.5} strokeWidth={1.9} aria-hidden="true" />
              <span>Direct Correspondence</span>
            </p>

            <div className="mt-3.5 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
              <a
                href={emailHref}
                aria-label={`Send email to ${emailAddress}`}
                className="group inline-flex max-w-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C46D4E]"
              >
                <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="font-editorial break-all text-[clamp(1.65rem,4.3vw,3.9rem)] font-normal leading-[1.08] tracking-[-0.025em] text-[#302119] transition-colors duration-300 group-hover:text-[#C46D4E] sm:break-normal">
                    {emailAddress}
                  </span>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#302119]/16 bg-[#F7F1E7]/80 text-[#302119] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-[#C46D4E] group-hover:bg-[#C46D4E] group-hover:text-[#F7F1E7] motion-reduce:transition-none sm:h-11 sm:w-11">
                    <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="mt-2 block h-[1.5px] w-full origin-left scale-x-[0.14] bg-[#C46D4E] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                />
              </a>

              {/* Tactile 4-Stage Liquid Glass Copy Email Control */}
              <div className="flex shrink-0 items-center gap-3.5">
                <button
                  ref={copyBtnRef}
                  type="button"
                  data-copy-btn
                  data-copy-state={copyState}
                  onPointerDown={handleCopyPointerDown}
                  onClick={handleCopyEmail}
                  aria-label={
                    isCopied
                      ? 'Email address copied to clipboard'
                      : isError
                        ? 'Unable to copy email automatically'
                        : `Copy ${emailAddress} to clipboard`
                  }
                  className={`about-glass-interactive liquid-glass liquid-glass--light liquid-glass--hover liquid-glass-halo relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C46D4E] ${
                    isCopied
                      ? 'border-[#C46D4E]/55 text-[#302119]'
                      : isError
                        ? 'border-[#8D452D]/60 text-[#8D452D]'
                        : 'text-[#302119]'
                  }`}
                >
                  <span aria-hidden="true" className="about-glass-sheen" />
                  {/* Caustic confirmation sweep overlay during active copy launch */}
                  <span
                    ref={copyFlashRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-15 -translate-x-full bg-gradient-to-r from-transparent via-[#FFFFFF]/70 to-transparent opacity-0"
                  />
                  <span className="relative z-20 inline-flex items-center gap-2.5">
                    <span ref={copyIconRef} className="inline-flex items-center justify-center">
                      {isCopied ? (
                        <Check size={14} strokeWidth={2.3} className="text-[#C46D4E]" aria-hidden="true" />
                      ) : isError ? (
                        <AlertCircle size={14} strokeWidth={2.1} className="text-[#8D452D]" aria-hidden="true" />
                      ) : (
                        <Copy size={14} strokeWidth={1.9} className="text-[#C46D4E]" aria-hidden="true" />
                      )}
                    </span>
                    <span ref={copyTextRef}>
                      {isCopied ? 'Copied' : isError ? 'Copy failed' : 'Copy email'}
                    </span>
                  </span>
                </button>

                <span
                  ref={copyStatusRef}
                  role="status"
                  aria-live="polite"
                  className={`text-xs font-medium ${
                    isCopied
                      ? 'text-[#493326]/90 opacity-100'
                      : isError
                        ? 'text-[#8D452D] opacity-100'
                        : 'pointer-events-none opacity-0'
                  }`}
                >
                  {isCopied
                    ? 'Ready to paste'
                    : isError
                      ? 'Use mailto link'
                      : ''}
                </span>
              </div>
            </div>
          </div>

          {/* Focal Row Connections Index (LinkedIn, GitHub, Résumé — GSAP Coordinated Spatial Focus) */}
          <div
            data-contact-reveal="channels"
            className="mt-9 grid grid-cols-1 items-start gap-7 sm:mt-10 lg:grid-cols-12 lg:gap-12"
          >
            <div data-contact-reveal="channels-intro" className="lg:col-span-4">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#493326]/65">
                Elsewhere &amp; Credentials
              </p>
              <p className="font-editorial mt-2 text-2xl font-normal italic leading-snug text-[#302119]/90">
                Profiles, repositories &amp; curriculum vitae.
              </p>
            </div>

            <div className="lg:col-span-8">
              <ul
                ref={channelListRef}
                aria-label="External profiles and résumé"
                onMouseLeave={() => setActiveChannel(null)}
                onBlur={(e) => {
                  if (
                    channelListRef.current &&
                    !channelListRef.current.contains(e.relatedTarget as Node | null)
                  ) {
                    setActiveChannel(null);
                  }
                }}
                className="contact-channel-list divide-y divide-[#302119]/12 border-y border-[#302119]/12"
              >
                {channels.map((ch, idx) => {
                  const isFocal = activeChannel === idx;
                  return (
                    <li
                      key={ch.id}
                      ref={(el) => {
                        channelRowRefs.current[idx] = el;
                      }}
                      data-contact-channel={ch.id}
                      data-focal-active={isFocal ? 'true' : 'false'}
                      className="contact-channel-item"
                    >
                      <a
                        href={ch.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={ch.ariaLabel}
                        onMouseEnter={() => setActiveChannel(idx)}
                        onFocus={() => setActiveChannel(idx)}
                        onTouchStart={() => setActiveChannel(idx)}
                        className="group relative flex flex-wrap items-center justify-between gap-4 px-2 py-4 transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C46D4E] sm:px-4 sm:py-4"
                      >
                        {/* Terracotta accent trace across top edge of the active focal row */}
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left bg-[#C46D4E] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                            isFocal ? 'scale-x-100' : 'scale-x-0'
                          }`}
                        />

                        <div className="flex min-w-0 items-baseline gap-4 sm:gap-6">
                          <span
                            className={`font-editorial w-6 shrink-0 text-lg italic font-medium transition-all duration-300 ${
                              isFocal
                                ? 'translate-x-0.5 text-[#C46D4E]'
                                : 'text-[#493326]/58'
                            }`}
                          >
                            {ch.index}
                          </span>
                          <div className="min-w-0">
                            <span
                              className={`font-display inline-flex items-center gap-2 text-lg font-bold tracking-[-0.015em] text-[#302119] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none sm:text-xl ${
                                isFocal ? 'translate-x-1.5' : ''
                              }`}
                            >
                              {ch.id === 'resume' && (
                                <FileText
                                  size={16}
                                  strokeWidth={1.85}
                                  className="text-[#C46D4E]"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{ch.label}</span>
                            </span>
                            <span className="mt-0.5 block text-xs text-[#493326]/74 sm:hidden">
                              {ch.handle}
                            </span>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-4 sm:gap-7">
                          <span
                            className={`hidden text-xs font-medium tracking-[0.02em] transition-colors duration-300 sm:inline ${
                              isFocal ? 'text-[#302119]' : 'text-[#493326]/76'
                            }`}
                          >
                            {ch.handle}
                          </span>
                          <span
                            className={`hidden text-xs transition-colors duration-300 md:inline ${
                              isFocal ? 'text-[#493326]/86' : 'text-[#493326]/54'
                            }`}
                          >
                            · {ch.descriptor}
                          </span>
                          <span
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                              isFocal
                                ? 'scale-108 border-[#C46D4E] bg-[#C46D4E] text-[#F7F1E7] shadow-[0_6px_14px_rgba(196,109,78,0.28)]'
                                : 'border-[#302119]/16 bg-transparent text-[#302119]/82'
                            }`}
                          >
                            <ArrowUpRight
                              size={14}
                              strokeWidth={2}
                              className={`transition-transform duration-300 motion-reduce:transition-none ${
                                isFocal ? 'translate-x-0.5 -translate-y-0.5' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Integrated Final Portfolio Signature (Deliberate Footer Reveal) */}
          <footer
            data-contact-reveal="footer"
            className="relative mt-10 flex flex-col items-start justify-between gap-5 pt-6 sm:mt-12 sm:flex-row sm:items-center"
          >
            <span
              aria-hidden="true"
              data-footer-rule
              className="absolute inset-x-0 top-0 block h-px bg-[#302119]/14"
            />

            <div className="flex flex-wrap items-center gap-3.5">
              <span data-footer-monogram className="inline-flex items-center">
                <Monogram tone="light" className="h-4 w-auto" />
              </span>
              <span aria-hidden="true" className="h-4 w-px bg-[#302119]/18" />
              <div data-footer-brand>
                <p className="font-display text-sm font-bold tracking-[-0.01em] text-[#302119]">
                  Maahir Bhavsar
                </p>
                <p className="text-xs text-[#493326]/75">
                  Software Developer &amp; AI/ML Enthusiast
                </p>
              </div>
            </div>

            <div className="flex w-full flex-wrap items-center justify-between gap-4 sm:w-auto sm:justify-end sm:gap-6">
              <p data-footer-meta className="text-xs text-[#493326]/68">
                © {new Date().getFullYear()} Maahir Bhavsar · Crafted with intent
              </p>

              <a
                ref={topBtnRef}
                data-footer-top
                href="#top"
                onClick={handleBackToTop}
                aria-label="Back to top of portfolio"
                className="about-glass-interactive liquid-glass liquid-glass--light liquid-glass--hover liquid-glass-halo relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#302119] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C46D4E]"
              >
                <span aria-hidden="true" className="about-glass-sheen" />
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>Back to top</span>
                  <ArrowUp size={13} strokeWidth={2.1} className="text-[#C46D4E]" aria-hidden="true" />
                </span>
              </a>
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
}
