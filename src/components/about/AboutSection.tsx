'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';
import { LiquidGlassSurface, useLiquidGlass } from '@/components/LiquidGlassSurface';
import { AboutAmbientEnvironment } from '@/components/about/AboutAmbientEnvironment';
import { AboutProjectReferences } from '@/components/about/AboutProjectReferences';
import { AboutPortrait } from '@/components/about/AboutPortrait';

function motionVars(vars: Record<string, string | number>): React.CSSProperties {
  return vars as React.CSSProperties;
}

interface ParallaxNode {
  el: HTMLElement;
  kind: 'orb' | 'glyph' | 'geo' | 'badge' | 'stage';
  top: number;
  height: number;
  range: number;
  rot: number;
  dir: number;
}

/**
 * Five-chapter continuous editorial About experience (#about):
 * 01 Curiosity -> 02 Inspiration -> 03 Discovery -> 04 Creation -> 05 Aspiration.
 * Combines art-directed magazine typography with GPU-composited aperture reveals
 * and a single pre-cached, viewport-culled rAF scroll depth engine (zero per-frame
 * layout reads, zero offscreen mutations, full prefers-reduced-motion support).
 */
export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const chapterNavRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  const { about, brand, hero, navigation, selectedWork } = PORTFOLIO_CONFIG;
  const chapters = about.chapters;
  const contactHref = navigation.find((item) => item.id === 'contact')?.href ?? '#contact';

  // Interactive Liquid Glass halo on final Aspiration CTA
  useLiquidGlass(ctaRef, {
    refract: true,
    interactive: true,
    haloSize: 145,
    maxMapEdge: 560,
    config: { blurRadius: 0.9, edgeIntensity: 0.02, rimIntensity: 0.036, rippleEffect: 0.14 },
  });

  // Pause all CSS ambient loops when tab is hidden
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof document === 'undefined') return;
    const syncVisibility = () => {
      section.setAttribute('data-ambient-paused', document.hidden ? 'true' : 'false');
    };
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, []);

  // Bidirectional reveal orchestration + viewport-scoped ambient loop gating
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      section.removeAttribute('data-motion-ready');
      return;
    }

    const revealGroups = Array.from(
      section.querySelectorAll<HTMLElement>('[data-reveal-group]'),
    );
    const chapterNodes = Array.from(
      section.querySelectorAll<HTMLElement>('[data-about-chapter]'),
    );

    const vh = window.innerHeight || 900;
    const isInitiallyVisible = (group: HTMLElement) => {
      const rect = group.getBoundingClientRect();
      const key = group.getAttribute('data-reveal-group');
      const enterFloor = key === 'about-opener' ? 0.8 : key === 'chapter-01' ? 0.72 : 0.96;
      return rect.top < vh * enterFloor && rect.bottom > vh * 0.04;
    };

    for (const group of revealGroups) {
      group.setAttribute('data-in-view', isInitiallyVisible(group) ? 'true' : 'false');
    }
    for (const ch of chapterNodes) {
      const rect = ch.getBoundingClientRect();
      ch.setAttribute(
        'data-ambient-active',
        rect.top < vh * 1.25 && rect.bottom > -vh * 0.25 ? 'true' : 'false',
      );
    }

    section.setAttribute('data-motion-ready', 'true');

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-in-view', 'true');
        }
      }
    };

    // Coordinated Work-to-About handoff thresholds:
    // 02 / ABOUT enters first (78% vh), followed progressively by Chapter 01 (70% vh),
    // while chapters 02-05 use standard viewport entry.
    const openerObserver = new IntersectionObserver(handleIntersect, {
      rootMargin: '-4% 0px -22% 0px',
      threshold: 0.02,
    });
    const ch1Observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-4% 0px -30% 0px',
      threshold: 0.02,
    });
    const enterObserver = new IntersectionObserver(handleIntersect, {
      rootMargin: '-4% 0px -6% 0px',
      threshold: 0.02,
    });

    const exitObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            entry.target.setAttribute('data-in-view', 'false');
          }
        }
      },
      { rootMargin: '8% 0px 8% 0px', threshold: 0 },
    );

    revealGroups.forEach((group) => {
      const key = group.getAttribute('data-reveal-group');
      if (key === 'about-opener') {
        openerObserver.observe(group);
      } else if (key === 'chapter-01') {
        ch1Observer.observe(group);
      } else {
        enterObserver.observe(group);
      }
      exitObserver.observe(group);
    });

    const ambientObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.setAttribute(
            'data-ambient-active',
            entry.isIntersecting ? 'true' : 'false',
          );
        }
      },
      { rootMargin: '24% 0px 24% 0px', threshold: 0 },
    );

    const activeChapterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-about-chapter'));
            if (!Number.isNaN(idx)) setActiveChapter(idx);
          }
        }
      },
      { rootMargin: '-36% 0px -46% 0px', threshold: 0 },
    );

    chapterNodes.forEach((node) => {
      ambientObserver.observe(node);
      activeChapterObserver.observe(node);
    });

    return () => {
      openerObserver.disconnect();
      ch1Observer.disconnect();
      enterObserver.disconnect();
      exitObserver.disconnect();
      ambientObserver.disconnect();
      activeChapterObserver.disconnect();
    };
  }, []);

  // Single pre-cached, viewport-culled rAF scroll depth engine (zero layout thrash during scroll)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    if (motionQuery.matches) return;

    const ambientCanvas = section.querySelector<HTMLElement>('[data-about-ambient-canvas]');
    const chapterNav = chapterNavRef.current;
    let nodes: ParallaxNode[] = [];
    let sectionDocTop = 0;
    let isDesktop = desktopQuery.matches;
    let vh = window.innerHeight || 900;
    let rafId = 0;

    const measure = () => {
      isDesktop = desktopQuery.matches;
      vh = window.innerHeight || 900;
      const scrollY = window.scrollY;
      sectionDocTop = section.getBoundingClientRect().top + scrollY;
      const nextNodes: ParallaxNode[] = [];

      const push = (el: HTMLElement, kind: ParallaxNode['kind'], idx: number) => {
        const triggerEl =
          kind === 'orb'
            ? el
            : kind === 'stage'
              ? (el.closest('a') ?? el)
              : (el.closest('[data-about-chapter]') ?? el);
        const rect = triggerEl.getBoundingClientRect();
        nextNodes.push({
          el,
          kind,
          top: rect.top + scrollY,
          height: rect.height || 1,
          range:
            kind === 'orb'
              ? 48
              : kind === 'stage'
                ? 10
                : kind === 'badge'
                  ? 14
                  : Number(el.getAttribute('data-parallax-range') || (kind === 'glyph' ? '52' : '32')),
          rot: Number(el.getAttribute('data-parallax-rot') || '0'),
          dir: idx % 2 === 0 ? 1 : -1,
        });
      };

      if (isDesktop) {
        section.querySelectorAll<HTMLElement>('[data-ambient-orb]').forEach((el, i) => push(el, 'orb', i));
        section.querySelectorAll<HTMLElement>('[data-parallax="glyph"]').forEach((el, i) => push(el, 'glyph', i));
        section.querySelectorAll<HTMLElement>('[data-parallax="geo"]').forEach((el, i) => push(el, 'geo', i));
        section.querySelectorAll<HTMLElement>('[data-parallax="badge"]').forEach((el, i) => push(el, 'badge', i));
        section
          .querySelectorAll<HTMLElement>('[data-project-stage-parallax]')
          .forEach((el, i) => push(el, 'stage', i));
      } else {
        // Simplified mobile/tablet ambient geo depth only
        section.querySelectorAll<HTMLElement>('[data-parallax="geo"]').forEach((el, i) => {
          push(el, 'geo', i);
          nextNodes[nextNodes.length - 1].range = 12;
          nextNodes[nextNodes.length - 1].rot = 0;
        });
      }

      nodes = nextNodes;
    };

    const paint = () => {
      rafId = 0;
      const sy = window.scrollY;

      // Progressive scroll-linked emergence of About's atmospheric backdrop & grid
      // as #work exits upward (0 -> 1 smoothly, bidirectional on reverse scroll).
      if (ambientCanvas) {
        const rawT = Math.max(0, Math.min(1, (sy + vh * 0.9 - sectionDocTop) / (vh * 0.56)));
        const easedEnv = rawT * rawT * (3 - 2 * rawT);
        ambientCanvas.style.opacity = easedEnv.toFixed(3);
        if (chapterNav) {
          const navT = Math.max(0, Math.min(1, (rawT - 0.12) / 0.58));
          const easedNav = navT * navT * (3 - 2 * navT);
          chapterNav.style.opacity = easedNav.toFixed(3);
        }
      }

      const cullPad = 180;
      const vTop = sy - cullPad;
      const vBottom = sy + vh + cullPad;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const bottom = n.top + n.height;
        if (bottom < vTop || n.top > vBottom) continue;

        // 0..1 progress from trigger entering bottom to leaving top
        const t = Math.max(0, Math.min(1, (sy + vh - n.top) / (vh + n.height)));
        const centered = 1 - 2 * t; // +1 on enter, -1 on exit

        if (n.kind === 'orb') {
          const y = centered * n.range * n.dir;
          const sc = 0.9 + t * 0.22;
          n.el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
        } else if (n.kind === 'glyph') {
          const y = centered * n.range;
          const sc = 0.94 + t * 0.13;
          n.el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
        } else if (n.kind === 'geo') {
          const y = centered * n.range;
          const r = -centered * n.rot;
          n.el.style.transform =
            n.rot !== 0
              ? `translate3d(0, ${y.toFixed(1)}px, 0) rotate(${r.toFixed(2)}deg)`
              : `translate3d(0, ${y.toFixed(1)}px, 0)`;
        } else if (n.kind === 'badge') {
          const y = centered * n.range;
          n.el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
        } else {
          const y = -centered * n.range;
          n.el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
        }
      }
    };

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(paint);
    };

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        measure();
        onScroll();
      }, 90);
    };

    measure();
    paint();

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    ro?.observe(section);
    if (section.previousElementSibling) {
      ro?.observe(section.previousElementSibling);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    desktopQuery.addEventListener('change', onResize);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(onResize);
    }

    return () => {
      clearTimeout(resizeTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      desktopQuery.removeEventListener('change', onResize);
      if (ambientCanvas) ambientCanvas.style.opacity = '';
      if (chapterNav) chapterNav.style.opacity = '';
      nodes.forEach((n) => {
        n.el.style.transform = '';
      });
    };
  }, []);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    const target = document.getElementById(href.slice(1));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="About Maahir Bhavsar"
      className="relative z-10 w-full scroll-mt-20 overflow-x-clip bg-[#F7F1E7] text-[#18252D]"
    >
      <AboutAmbientEnvironment />

      {/* Sticky Editorial Chapter Indicator on wide screens (smooth GPU-sliding active pill) */}
      <div
        ref={chapterNavRef}
        className="pointer-events-none sticky top-28 z-30 ml-auto hidden h-0 max-w-[1699px] items-start justify-end px-8 2xl:flex lg:px-14"
      >
        <LiquidGlassSurface
          interactive
          haloSize={110}
          maxMapEdge={420}
          config={{ blurRadius: 0.9, edgeIntensity: 0.018, rimIntensity: 0.032 }}
          className="liquid-glass--light pointer-events-auto inline-flex flex-col rounded-2xl p-2"
        >
          <div className="relative flex flex-col gap-1">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-6 w-full rounded-xl bg-[#18252D] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ transform: `translate3d(0, ${activeChapter * 28}px, 0)` }}
            />
            {chapters.map((ch, index) => {
              const isActive = activeChapter === index;
              return (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  onClick={(e) => handleAnchorClick(e, `#${ch.id}`)}
                  aria-label={`Jump to Chapter ${ch.number}: ${ch.label}`}
                  className={`relative z-10 flex h-6 items-center gap-2 rounded-xl px-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C46D4E] ${
                    isActive
                      ? 'text-[#F7F1E7]'
                      : 'text-[#293A43]/70 hover:text-[#18252D]'
                  }`}
                >
                  <span>{ch.number}</span>
                  <span className="hidden">{ch.label}</span>
                </a>
              );
            })}
          </div>
        </LiquidGlassSurface>
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-28 pt-20 sm:px-8 sm:pb-36 sm:pt-28 lg:px-14 lg:pt-24">
        {/* Section Editorial Opener Eyebrow — emerges first as Work leaves the viewport */}
        <div data-reveal-group="about-opener">
          <p
            style={motionVars({ '--d': '0ms', '--ry': '20px', '--rdur': '640ms' })}
            className="about-reveal-item text-xs font-semibold uppercase tracking-[0.22em] text-[#C46D4E]"
          >
            {about.eyebrow}
          </p>
        </div>

        {/* ══════════════════════════════════════════════════
            CHAPTER 01 — CURIOSITY
            ══════════════════════════════════════════════════ */}
        <article
          id={chapters[0].id}
          data-about-chapter="0"
          data-reveal-group="chapter-01"
          className="relative mt-10 scroll-mt-28 pb-24 sm:mt-14 sm:pb-32 lg:pb-44"
        >
          <span
            aria-hidden="true"
            data-parallax="glyph"
            data-parallax-range="56"
            className="about-bg-glyph about-gpu-layer pointer-events-none absolute -right-4 -top-10 -z-10 italic font-light text-[clamp(15rem,30vw,28rem)] text-[#18252D]/[0.038] sm:right-6"
          >
            ?
          </span>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-10">
              <div data-parallax="badge" className="about-gpu-layer">
                <div
                  style={motionVars({ '--d': '40ms', '--rx': '-10px', '--ry': '16px', '--rdur': '620ms' })}
                  className="about-reveal-item inline-block"
                >
                  <LiquidGlassSurface
                    maxMapEdge={400}
                    config={{ blurRadius: 0.9, edgeIntensity: 0.018, rimIntensity: 0.032 }}
                    className="liquid-glass--light inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#18252D]"
                  >
                    <span className="text-[#C46D4E]">Chapter {chapters[0].number}</span>
                    <span className="text-[#18252D]/30">—</span>
                    <span>{chapters[0].label}</span>
                  </LiquidGlassSurface>
                </div>
              </div>

              <h2
                aria-label={chapters[0].headline}
                className="mt-10 select-none text-[#18252D] sm:mt-12"
              >
                <span className="block font-editorial text-[clamp(4.2rem,10.2vw,10.5rem)] font-semibold leading-[0.82] tracking-[-0.04em]">
                  <span className="about-mask-wrap">
                    <span
                      style={motionVars({ '--d': '140ms', '--dur': '920ms', '--ty': '68px', '--s0': 1.08 })}
                      className="about-word inline-block"
                    >
                      What
                    </span>
                  </span>
                </span>

                <span className="mt-4 flex items-center gap-4 sm:ml-[18%] sm:mt-5 lg:ml-[24%]">
                  <span
                    aria-hidden="true"
                    style={motionVars({ '--d': '250ms', '--rdur': '860ms' })}
                    className="about-rule-draw h-px w-10 bg-[#18252D]/35 sm:w-20"
                  />
                  <span className="about-mask-wrap">
                    <span
                      style={motionVars({ '--d': '300ms', '--dur': '820ms', '--tx': '-34px', '--ty': '0px' })}
                      className="about-word inline-flex items-baseline gap-2.5"
                    >
                      <span className="font-sans text-[clamp(0.85rem,1.4vw,1.25rem)] font-medium uppercase tracking-[0.28em] text-[#293A43]/80">
                        makes
                      </span>
                      <span className="font-editorial text-[clamp(1.75rem,3vw,2.75rem)] font-light italic tracking-normal text-[#18252D]">
                        us
                      </span>
                    </span>
                  </span>
                </span>

                <span className="relative -mt-1 block sm:-mt-3 sm:pl-[8%] lg:pl-[14%]">
                  <span className="about-mask-wrap--unclipped">
                    <em
                      style={motionVars({
                        '--d': '410ms',
                        '--dur': '1120ms',
                        '--tx': '26px',
                        '--ty': '76px',
                        '--s0': 0.84,
                      })}
                      className="about-word font-editorial inline-flex items-baseline text-[clamp(4.15rem,12.8vw,13.6rem)] font-light italic leading-[0.84] tracking-[-0.03em] text-[#C46D4E]"
                    >
                      curious
                      <span
                        style={motionVars({
                          '--d': '560ms',
                          '--dur': '1020ms',
                          '--ty': '32px',
                          '--s0': 0.72,
                          '--r0': '-22deg',
                          '--r1': '-5deg',
                        })}
                        className="about-word ml-1 inline-block font-normal not-italic text-[1.12em] text-[#18252D]"
                      >
                        ?
                      </span>
                    </em>
                  </span>
                </span>
              </h2>
            </div>

            <div
              data-parallax="geo"
              data-parallax-range="34"
              data-parallax-rot="22"
              aria-hidden="true"
              className="about-gpu-layer hidden lg:col-span-2 lg:flex lg:justify-end lg:pt-14"
            >
              <svg viewBox="0 0 200 200" fill="none" className="h-44 w-44">
                <circle cx="100" cy="100" r="88" stroke="#18252D" strokeOpacity="0.1" strokeWidth="1" />
                <g className="about-ambient-loop about-orbit-slow" style={{ transformOrigin: '100px 100px' }}>
                  <circle
                    cx="100"
                    cy="100"
                    r="62"
                    stroke="#C46D4E"
                    strokeOpacity="0.34"
                    strokeWidth="1.1"
                    strokeDasharray="4 7"
                  />
                  <circle cx="162" cy="100" r="3" fill="#789B9A" fillOpacity="0.7" />
                </g>
                <path d="M 100 12 A 88 88 0 0 1 188 100" stroke="#789B9A" strokeOpacity="0.5" strokeWidth="1.4" />
                <circle cx="100" cy="100" r="4.5" fill="#C46D4E" fillOpacity="0.75" />
              </svg>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12">
            <div
              style={motionVars({ '--d': '520ms', '--ry': '26px', '--rdur': '720ms' })}
              className="about-reveal-item border-l border-[#18252D]/18 pl-5 sm:ml-[10%] sm:max-w-lg sm:pl-7 lg:col-span-5 lg:col-start-7 lg:ml-0"
            >
              <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C46D4E]">
                01 / THE SPARK
              </span>
              <p className="text-base leading-[1.78] text-[#293A43] sm:text-lg">
                {chapters[0].narrative}
              </p>
            </div>
          </div>
        </article>

        {/* ══════════════════════════════════════════════════
            CHAPTER 02 — INSPIRATION
            ══════════════════════════════════════════════════ */}
        <article
          id={chapters[1].id}
          data-about-chapter="1"
          data-reveal-group="chapter-02"
          className="relative scroll-mt-28 border-t border-[#18252D]/10 py-24 sm:py-32 lg:py-44"
        >
          <span
            aria-hidden="true"
            data-parallax="glyph"
            data-parallax-range="50"
            className="about-bg-glyph about-gpu-layer pointer-events-none -left-6 top-16 -z-10 absolute font-light text-[clamp(14rem,28vw,25rem)] text-[#C46D4E]/[0.045]"
          >
            02
          </span>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div data-parallax="badge" className="about-gpu-layer">
              <div
                style={motionVars({ '--d': '0ms', '--rx': '-14px', '--ry': '12px', '--rdur': '600ms' })}
                className="about-reveal-item"
              >
                <LiquidGlassSurface
                  maxMapEdge={400}
                  config={{ blurRadius: 0.9, edgeIntensity: 0.018, rimIntensity: 0.032 }}
                  className="liquid-glass--light inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#18252D]"
                >
                  <span className="text-[#C46D4E]">Chapter {chapters[1].number}</span>
                  <span className="text-[#18252D]/30">—</span>
                  <span>{chapters[1].label}</span>
                </LiquidGlassSurface>
              </div>
            </div>

            <span
              style={motionVars({ '--d': '120ms', '--rx': '14px', '--ry': '0px', '--rdur': '600ms' })}
              className="about-reveal-item text-xs font-medium tracking-[0.1em] text-[#293A43]/75"
            >
              INTERFACES · MOTION · CRAFT
            </span>
          </div>

          <h3 aria-label={chapters[1].headline} className="mt-12 text-[#18252D] sm:mt-16">
            <span className="flex items-center gap-5">
              <span className="about-mask-wrap shrink-0">
                <span
                  style={motionVars({ '--d': '70ms', '--dur': '760ms', '--tx': '-32px', '--ty': '0px' })}
                  className="about-word font-display inline-block text-[clamp(1.05rem,2.1vw,1.85rem)] font-extrabold uppercase tracking-[0.14em] text-[#18252D]"
                >
                  I saw it.
                </span>
              </span>
              <span
                aria-hidden="true"
                style={motionVars({ '--d': '160ms', '--rdur': '980ms' })}
                className="about-rule-draw hidden h-px flex-1 bg-[#18252D]/18 sm:block"
              />
            </span>

            <span className="mt-5 block text-left sm:mt-6 sm:text-right lg:pr-[4%]">
              <span className="about-mask-wrap">
                <em
                  style={motionVars({
                    '--d': '240ms',
                    '--dur': '1060ms',
                    '--tx': '54px',
                    '--ty': '28px',
                    '--s0': 0.94,
                  })}
                  className="about-word font-editorial inline-block text-[clamp(2.7rem,7.6vw,7.8rem)] font-light italic leading-[0.88] tracking-[-0.025em] text-[#493326]"
                >
                  I <span className="font-normal">imagined</span> it
                  <span className="not-italic text-[#C46D4E]">.</span>
                </em>
              </span>
            </span>

            <span className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 sm:mt-7 sm:pl-[4%] lg:gap-x-5 lg:pl-[10%]">
              <span className="about-mask-wrap">
                <span
                  style={motionVars({ '--d': '390ms', '--dur': '820ms', '--ty': '36px' })}
                  className="about-word font-editorial inline-block text-[clamp(1.85rem,4.1vw,3.9rem)] font-light leading-[0.95] text-[#293A43]"
                >
                  I wanted to
                </span>
              </span>
              <span className="about-mask-wrap">
                <span
                  style={motionVars({
                    '--d': '470ms',
                    '--dur': '1160ms',
                    '--ty': '90px',
                    '--s0': 0.8,
                  })}
                  className="about-word font-display inline-block text-[clamp(3.6rem,10.6vw,10.8rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.045em] text-[#C46D4E]"
                >
                  build
                </span>
              </span>
              <span className="about-mask-wrap">
                <span
                  style={motionVars({ '--d': '660ms', '--dur': '800ms', '--tx': '-16px', '--ty': '26px' })}
                  className="about-word font-editorial inline-block text-[clamp(2.2rem,4.6vw,4.4rem)] font-medium italic leading-[0.9] text-[#18252D]"
                >
                  it.
                </span>
              </span>
            </span>
          </h3>

          <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-14">
            <div
              data-parallax="geo"
              data-parallax-range="28"
              data-parallax-rot="2.5"
              aria-hidden="true"
              style={motionVars({ '--d': '420ms', '--ry': '34px', '--rdur': '860ms' })}
              className="about-reveal-item about-gpu-layer lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-3xl border border-[#18252D]/10 bg-[#FFFFFF]/42 p-6 sm:p-8">
                <svg viewBox="0 0 560 320" fill="none" className="h-auto w-full">
                  <rect x="16" y="16" width="528" height="288" rx="18" stroke="#18252D" strokeOpacity="0.16" strokeWidth="1.2" />
                  <line x1="16" y1="68" x2="544" y2="68" stroke="#18252D" strokeOpacity="0.1" strokeWidth="1" />
                  <circle cx="44" cy="42" r="4" fill="#C46D4E" fillOpacity="0.6" />
                  <circle cx="62" cy="42" r="4" fill="#789B9A" fillOpacity="0.6" />
                  <circle cx="80" cy="42" r="4" fill="#18252D" fillOpacity="0.24" />
                  <rect x="44" y="96" width="210" height="176" rx="12" fill="#E8D6B9" fillOpacity="0.45" stroke="#18252D" strokeOpacity="0.12" />
                  <rect x="278" y="96" width="238" height="78" rx="12" stroke="#789B9A" strokeOpacity="0.45" strokeDasharray="5 6" />
                  <rect x="278" y="194" width="238" height="78" rx="12" fill="#D99A91" fillOpacity="0.18" stroke="#C46D4E" strokeOpacity="0.3" />
                  <path d="M 148 184 L 278 135" stroke="#18252D" strokeOpacity="0.22" strokeWidth="1.2" />
                  <circle cx="148" cy="184" r="5" fill="#C46D4E" />
                </svg>
              </div>
            </div>

            <div
              style={motionVars({ '--d': '520ms', '--ry': '26px', '--rdur': '720ms' })}
              className="about-reveal-item lg:col-span-5 lg:col-start-8"
            >
              <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C46D4E]">
                02 / BEHIND THE SURFACE
              </span>
              <p className="text-base leading-[1.8] text-[#293A43] sm:text-lg">
                {chapters[1].narrative}
              </p>

              <div className="mt-7">
                <LiquidGlassSurface
                  maxMapEdge={460}
                  config={{ blurRadius: 0.9, edgeIntensity: 0.018, rimIntensity: 0.032 }}
                  className="liquid-glass--light inline-flex items-center gap-3 rounded-full px-4 py-2 text-xs font-medium text-[#18252D]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#C46D4E]" aria-hidden="true" />
                  <span>{hero.availability}</span>
                </LiquidGlassSurface>
              </div>
            </div>
          </div>
        </article>

        {/* ══════════════════════════════════════════════════
            CHAPTER 03 — DISCOVERY
            ══════════════════════════════════════════════════ */}
        <article
          id={chapters[2].id}
          data-about-chapter="2"
          data-reveal-group="chapter-03"
          className="relative scroll-mt-28 border-t border-[#18252D]/10 py-24 sm:py-32 lg:py-44"
        >
          <span
            aria-hidden="true"
            data-parallax="glyph"
            data-parallax-range="52"
            className="about-bg-glyph about-gpu-layer pointer-events-none absolute -top-4 right-0 -z-10 italic font-light text-[clamp(14rem,26vw,24rem)] text-[#4E7372]/[0.055]"
          >
            03
          </span>

          <div data-parallax="badge" className="about-gpu-layer inline-block">
            <div
              style={motionVars({ '--d': '0ms', '--rx': '-14px', '--ry': '12px', '--rdur': '600ms' })}
              className="about-reveal-item"
            >
              <LiquidGlassSurface
                maxMapEdge={400}
                config={{ blurRadius: 0.9, edgeIntensity: 0.018, rimIntensity: 0.032 }}
                className="liquid-glass--light inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#18252D]"
              >
                <span className="text-[#4E7372]">Chapter {chapters[2].number}</span>
                <span className="text-[#18252D]/30">—</span>
                <span>{chapters[2].label}</span>
              </LiquidGlassSurface>
            </div>
          </div>

          <h3 aria-label={chapters[2].headline} className="mt-10 text-[#18252D] sm:mt-12">
            <span className="block">
              <span className="about-mask-wrap block">
                <span
                  style={motionVars({ '--d': '70ms', '--dur': '720ms', '--tx': '-20px', '--ty': '0px' })}
                  className="about-word font-sans block text-[clamp(0.8rem,1.25vw,1.05rem)] font-semibold uppercase tracking-[0.3em] text-[#293A43]/75"
                >
                  Beyond the
                </span>
              </span>
              <span className="about-mask-wrap mt-1 block">
                <span
                  style={motionVars({ '--d': '150ms', '--dur': '940ms', '--tx': '-42px', '--ty': '0px' })}
                  className="about-word font-display inline-block text-[clamp(2.85rem,7.8vw,7.8rem)] font-extrabold leading-[0.86] tracking-[-0.045em] text-[#18252D]"
                >
                  interface<span className="text-[#789B9A]">.</span>
                </span>
              </span>
            </span>

            <span className="my-5 flex items-center gap-4 sm:my-6 sm:pl-[8%] lg:pl-[14%]">
              <span
                aria-hidden="true"
                style={motionVars({ '--d': '280ms', '--rdur': '860ms' })}
                className="about-rule-draw h-px w-16 bg-[#4E7372]/55 sm:w-32"
              />
              <span
                style={motionVars({ '--d': '340ms', '--rx': '-10px', '--ry': '0px', '--rdur': '580ms' })}
                className="about-reveal-item text-[10px] font-semibold uppercase tracking-[0.26em] text-[#4E7372]"
              >
                SURFACE → COGNITION
              </span>
            </span>

            <span className="-mt-1 block sm:pl-[10%] lg:pl-[20%]">
              <span className="about-mask-wrap mr-3 sm:mr-5">
                <span
                  style={motionVars({ '--d': '380ms', '--dur': '820ms', '--ty': '36px' })}
                  className="about-word font-editorial inline-block text-[clamp(1.75rem,3.6vw,3.4rem)] font-light leading-none text-[#293A43]"
                >
                  Into
                </span>
              </span>
              <span className="about-mask-wrap">
                <em
                  style={motionVars({
                    '--d': '460ms',
                    '--dur': '1180ms',
                    '--ty': '74px',
                    '--s0': 0.87,
                  })}
                  className="about-word font-editorial inline-block text-[clamp(2.95rem,8.6vw,9.2rem)] font-medium italic leading-[0.86] tracking-[-0.03em] text-[#4E7372]"
                >
                  intelligence<span className="not-italic text-[#18252D]">.</span>
                </em>
              </span>
            </span>
          </h3>

          <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-12">
            <div
              style={motionVars({ '--d': '540ms', '--ry': '26px', '--rdur': '720ms' })}
              className="about-reveal-item lg:col-span-6 lg:col-start-2"
            >
              <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#4E7372]">
                03 / SHIFT IN FOCUS
              </span>
              <p className="max-w-xl text-base leading-[1.82] text-[#293A43] sm:text-lg">
                {chapters[2].narrative}
              </p>
            </div>

            <div
              data-parallax="geo"
              data-parallax-range="36"
              data-parallax-rot="24"
              aria-hidden="true"
              style={motionVars({ '--d': '380ms', '--ry': '30px', '--rdur': '860ms' })}
              className="about-reveal-item about-gpu-layer lg:col-span-5"
            >
              <div className="relative flex aspect-square max-w-[390px] items-center justify-center rounded-full border border-[#789B9A]/28 bg-[#9EADB1]/14 p-8 sm:mx-auto">
                <svg viewBox="0 0 360 360" fill="none" className="h-full w-full">
                  <g className="about-ambient-loop about-orbit-slow" style={{ transformOrigin: '180px 180px' }}>
                    <circle cx="180" cy="180" r="154" stroke="#293A43" strokeOpacity="0.18" strokeWidth="1" />
                    <circle cx="334" cy="180" r="4" fill="#4E7372" fillOpacity="0.72" />
                  </g>
                  <g className="about-ambient-loop about-orbit-reverse" style={{ transformOrigin: '180px 180px' }}>
                    <circle
                      cx="180"
                      cy="180"
                      r="112"
                      stroke="#789B9A"
                      strokeOpacity="0.52"
                      strokeWidth="1.2"
                      strokeDasharray="6 8"
                    />
                  </g>
                  <circle cx="180" cy="180" r="68" stroke="#18252D" strokeOpacity="0.24" strokeWidth="1" />
                  <path d="M 60 220 C 115 110, 245 250, 300 135" stroke="#4E7372" strokeOpacity="0.72" strokeWidth="1.5" />
                  <circle cx="122" cy="162" r="5" fill="#789B9A" />
                  <circle cx="180" cy="180" r="6" fill="#18252D" />
                  <circle cx="238" cy="196" r="5" fill="#C46D4E" fillOpacity="0.85" />
                </svg>
              </div>
            </div>
          </div>
        </article>

        {/* ══════════════════════════════════════════════════
            CHAPTER 04 — CREATION
            ══════════════════════════════════════════════════ */}
        <article
          id={chapters[3].id}
          data-about-chapter="3"
          className="relative scroll-mt-28 border-t border-[#18252D]/10 py-24 sm:py-32 lg:py-40"
        >
          <div data-reveal-group="chapter-04">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div data-parallax="badge" className="about-gpu-layer">
                <div
                  style={motionVars({ '--d': '0ms', '--rx': '-14px', '--ry': '12px', '--rdur': '600ms' })}
                  className="about-reveal-item"
                >
                  <LiquidGlassSurface
                    maxMapEdge={400}
                    config={{ blurRadius: 0.9, edgeIntensity: 0.018, rimIntensity: 0.032 }}
                    className="liquid-glass--light inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#18252D]"
                  >
                    <span className="text-[#C46D4E]">Chapter {chapters[3].number}</span>
                    <span className="text-[#18252D]/30">—</span>
                    <span>{chapters[3].label}</span>
                  </LiquidGlassSurface>
                </div>
              </div>

              <span
                style={motionVars({ '--d': '120ms', '--rx': '14px', '--ry': '0px', '--rdur': '600ms' })}
                className="about-reveal-item text-[10px] font-semibold uppercase tracking-[0.24em] text-[#293A43]/75"
              >
                04 / SELECTED BUILDS
              </span>
            </div>

            <h3 aria-label={chapters[3].headline} className="mt-10 text-[#18252D] sm:mt-12">
              <span className="flex flex-wrap items-baseline gap-x-3 sm:gap-x-5">
                <span className="about-mask-wrap">
                  <span
                    style={motionVars({ '--d': '70ms', '--dur': '800ms', '--ty': '42px' })}
                    className="about-word font-editorial inline-block text-[clamp(2rem,4.6vw,4.4rem)] font-light leading-none text-[#293A43]"
                  >
                    Ideas
                  </span>
                </span>
                <span className="about-mask-wrap">
                  <span
                    style={motionVars({ '--d': '150ms', '--dur': '720ms', '--ty': '24px' })}
                    className="about-word font-sans inline-block text-[clamp(0.8rem,1.2vw,1rem)] font-semibold uppercase tracking-[0.26em] text-[#18252D]/60"
                  >
                    into
                  </span>
                </span>
                <span className="about-mask-wrap">
                  <em
                    style={motionVars({
                      '--d': '230ms',
                      '--dur': '1080ms',
                      '--tx': '-26px',
                      '--ty': '68px',
                      '--s0': 0.88,
                    })}
                    className="about-word font-editorial inline-block text-[clamp(3rem,8.2vw,8.4rem)] font-light italic leading-[0.86] tracking-[-0.025em] text-[#C46D4E]"
                  >
                    experiments<span className="not-italic text-[#18252D]">.</span>
                  </em>
                </span>
              </span>

              <span className="mt-4 flex flex-wrap items-baseline gap-x-3 sm:mt-5 sm:justify-end sm:gap-x-5">
                <span className="about-mask-wrap">
                  <span
                    style={motionVars({ '--d': '380ms', '--dur': '760ms', '--tx': '32px', '--ty': '0px' })}
                    className="about-word font-sans inline-block text-[clamp(0.9rem,1.65vw,1.5rem)] font-bold uppercase tracking-[0.2em] text-[#18252D]/78"
                  >
                    Experiments
                  </span>
                </span>
                <span className="about-mask-wrap">
                  <span
                    style={motionVars({ '--d': '460ms', '--dur': '760ms', '--ty': '24px' })}
                    className="about-word font-editorial inline-block text-[clamp(1.65rem,3vw,2.8rem)] font-light italic leading-none text-[#293A43]"
                  >
                    into
                  </span>
                </span>
                <span className="about-mask-wrap">
                  <span
                    style={motionVars({
                      '--d': '540ms',
                      '--dur': '1140ms',
                      '--ty': '-56px',
                      '--s0': 1.07,
                    })}
                    className="about-word font-editorial inline-block text-[clamp(3.8rem,10.6vw,10.8rem)] font-bold leading-[0.82] tracking-[-0.04em] text-[#18252D]"
                  >
                    reality<span className="text-[#C46D4E]">.</span>
                  </span>
                </span>
              </span>
            </h3>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12">
              <div
                style={motionVars({ '--d': '600ms', '--ry': '24px', '--rdur': '720ms' })}
                className="about-reveal-item lg:col-span-6"
              >
                <p className="text-base leading-[1.78] text-[#293A43] sm:text-lg">
                  {chapters[3].narrative}
                </p>
              </div>
            </div>
          </div>

          <AboutProjectReferences projects={selectedWork.projects} />
        </article>

        {/* ══════════════════════════════════════════════════
            CHAPTER 05 — ASPIRATION
            ══════════════════════════════════════════════════ */}
        <article
          id={chapters[4].id}
          data-about-chapter="4"
          className="relative scroll-mt-28 border-t border-[#18252D]/10 pt-24 sm:pt-32 lg:pt-40"
        >
          <span
            aria-hidden="true"
            data-ch5-exit="glyph"
            className="pointer-events-none absolute left-0 top-12 -z-10 inline-block"
          >
            <span
              data-parallax="glyph"
              data-parallax-range="48"
              className="about-bg-glyph about-gpu-layer inline-block font-light text-[clamp(14rem,28vw,26rem)] text-[#18252D]/[0.03]"
            >
              05
            </span>
          </span>

          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
            <div data-reveal-group="chapter-05" className="lg:col-span-7">
              <div data-ch5-exit="badge" className="inline-block">
                <div data-parallax="badge" className="about-gpu-layer inline-block">
                  <div
                    style={motionVars({ '--d': '0ms', '--rx': '-14px', '--ry': '12px', '--rdur': '600ms' })}
                    className="about-reveal-item"
                  >
                    <LiquidGlassSurface
                      maxMapEdge={400}
                      config={{ blurRadius: 0.9, edgeIntensity: 0.018, rimIntensity: 0.032 }}
                      className="liquid-glass--light inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#18252D]"
                    >
                      <span className="text-[#C46D4E]">Chapter {chapters[4].number}</span>
                      <span className="text-[#18252D]/30">—</span>
                      <span>{chapters[4].label}</span>
                    </LiquidGlassSurface>
                  </div>
                </div>
              </div>

              <h3 aria-label={chapters[4].headline} className="mt-10 text-[#18252D] sm:mt-12">
                <span data-ch5-exit="intro-line" className="block">
                  <span className="about-mask-wrap block">
                    <span
                      style={motionVars({ '--d': '80ms', '--dur': '840ms', '--ty': '36px' })}
                      className="about-word font-editorial block text-[clamp(1.95rem,4.3vw,4.1rem)] font-light leading-[0.95] tracking-[0.02em] text-[#293A43]"
                    >
                      What can we
                    </span>
                  </span>
                </span>

                <span
                  data-ch5-exit="headline"
                  className="mt-2 flex flex-wrap items-baseline gap-x-4 sm:mt-1 sm:gap-x-6 sm:pl-[4%]"
                >
                  <span className="about-mask-wrap">
                    <span
                      style={motionVars({
                        '--d': '200ms',
                        '--dur': '1040ms',
                        '--ty': '76px',
                        '--s0': 0.9,
                      })}
                      className="about-word font-editorial inline-block text-[clamp(3.8rem,10.8vw,11rem)] font-bold leading-[0.82] tracking-[-0.045em] text-[#18252D]"
                    >
                      build
                    </span>
                  </span>
                  <span className="about-mask-wrap--unclipped sm:translate-y-3">
                    <em
                      style={motionVars({
                        '--d': '340ms',
                        '--dur': '1180ms',
                        '--tx': '22px',
                        '--ty': '84px',
                        '--s0': 0.82,
                      })}
                      className="about-word font-editorial inline-flex items-baseline text-[clamp(4.2rem,11.8vw,12.2rem)] font-light italic leading-[0.8] tracking-[-0.03em] text-[#C46D4E]"
                    >
                      next
                      <span
                        style={motionVars({
                          '--d': '520ms',
                          '--dur': '1020ms',
                          '--ty': '36px',
                          '--s0': 0.78,
                          '--r0': '14deg',
                          '--r1': '3deg',
                        })}
                        className="about-word ml-0.5 inline-block font-normal not-italic text-[1.12em] text-[#302119]"
                      >
                        ?
                      </span>
                    </em>
                  </span>
                </span>
              </h3>

              <div data-ch5-exit="narrative">
                <div
                  style={motionVars({ '--d': '480ms', '--ry': '26px', '--rdur': '720ms' })}
                  className="about-reveal-item mt-10 max-w-xl border-l border-[#18252D]/16 pl-5 sm:mt-12 sm:pl-6"
                >
                  <p className="text-base leading-[1.8] text-[#293A43] sm:text-lg">
                    {chapters[4].narrative}
                  </p>
                </div>
              </div>

              <div data-ch5-exit="closing">
                <div
                  style={motionVars({ '--d': '580ms', '--rx': '-14px', '--ry': '18px', '--rdur': '720ms' })}
                  className="about-reveal-item mt-8 flex items-center gap-4"
                >
                  <span aria-hidden="true" className="h-px w-8 bg-[#C46D4E]/70" />
                  <p className="font-editorial text-2xl font-light italic tracking-[-0.01em] text-[#302119] sm:text-3xl">
                    {chapters[4].closingStatement}
                  </p>
                </div>

                <div
                  style={motionVars({ '--d': '680ms', '--ry': '20px', '--rdur': '680ms' })}
                  className="about-reveal-item mt-9"
                >
                  <a
                    ref={ctaRef}
                    href={contactHref}
                    onClick={(e) => handleAnchorClick(e, contactHref)}
                    className="about-glass-interactive liquid-glass liquid-glass--light liquid-glass--hover liquid-glass-halo group inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#18252D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C46D4E]"
                  >
                    <span aria-hidden="true" className="about-glass-sheen" />
                    <span className="relative z-10">{chapters[4].cta.label}</span>
                    <span className="relative z-10 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#18252D] text-[#F7F1E7] transition-transform duration-300 ease-[cubic-bezier(0.14,1,0.26,1)] group-hover:scale-110 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </div>
            </div>

            <div data-ch5-exit="portrait" className="lg:col-span-5">
              <AboutPortrait
                src={hero.portrait.src}
                alt={hero.portrait.alt}
                name={brand.name}
                location={hero.location}
              />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
