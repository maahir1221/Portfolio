'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Briefcase, Download, MapPin, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';
import { useLiquidGlass } from '@/components/LiquidGlassSurface';
import { GlassNameTypography } from '@/components/GlassNameTypography';

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function HeroSection() {
  const { hero, brand } = PORTFOLIO_CONFIG;
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const badgesRowRef = useRef<HTMLDivElement>(null);
  const headlineBlockRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const outlineTextRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const floorScrimRef = useRef<HTMLDivElement>(null);
  const firstWordRef = useRef<HTMLSpanElement>(null);
  const lastWordRef = useRef<HTMLSpanElement>(null);
  const nextPortalRef = useRef<HTMLDivElement>(null);

  const availabilityChipRef = useRef<HTMLDivElement>(null);
  const locationChipRef = useRef<HTMLDivElement>(null);
  const resumeBtnRef = useRef<HTMLButtonElement>(null);
  const resumeLinkRef = useRef<HTMLAnchorElement>(null);
  const [resumeHintOpen, setResumeHintOpen] = useState(false);

  useLiquidGlass(availabilityChipRef, { refract: false });
  useLiquidGlass(locationChipRef, { refract: false });
  useLiquidGlass(resumeBtnRef, { interactive: true, haloSize: 112 });
  useLiquidGlass(resumeLinkRef, { interactive: true, haloSize: 112 });

  useEffect(() => {
    if (!resumeHintOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setResumeHintOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [resumeHintOpen]);

  useIsomorphicLayoutEffect(() => {
    const track = scrollTrackRef.current;
    const firstWord = firstWordRef.current;
    const lastWord = lastWordRef.current;
    if (!track || !firstWord || !lastWord) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const firstLetters = firstWord.querySelectorAll<HTMLElement>('[data-letter="first"]');
        const lastLetters = lastWord.querySelectorAll<HTMLElement>('[data-letter="last"]');

        // 1. Cinematic sequential letter-by-letter entrance:
        //    Complete MAAHIR fully before starting BHAVSAR after a short beat.
        const entranceTl = gsap.timeline({
          defaults: { force3D: true },
          onComplete: () => {
            gsap.set([...firstLetters, ...lastLetters], { clearProps: 'willChange' });
          },
        });
        gsap.set([...firstLetters, ...lastLetters], { willChange: 'transform, opacity' });
        entranceTl
          .fromTo(
            firstLetters,
            { opacity: 0, y: 30, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.62,
              stagger: 0.055,
              ease: 'back.out(1.4)',
            },
          )
          .fromTo(
            lastLetters,
            { opacity: 0, y: 30, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.62,
              stagger: 0.055,
              ease: 'back.out(1.4)',
            },
            '+=0.08',
          );

        // 2. Scroll-linked scrubbed choreography across the sticky hero track.
        const scrollTl = gsap.timeline({
          defaults: { ease: 'none', force3D: true },
          scrollTrigger: {
            trigger: track,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.3,
            invalidateOnRefresh: true,
          },
        });

        // Phase A (0.04 -> 0.56): Independent left/right split of MAAHIR & BHAVSAR
        scrollTl.to(
          firstWord,
          { x: '-38vw', ease: 'power2.inOut', duration: 0.48 },
          0.04,
        );
        scrollTl.to(
          lastWord,
          { x: '38vw', ease: 'power2.inOut', duration: 0.48 },
          0.04,
        );
        scrollTl.to(
          [firstWord, lastWord],
          { opacity: 0, duration: 0.18, ease: 'power1.in' },
          0.44,
        );

        // Peripheral hero copy drifts gently out as the center takes over
        scrollTl.to(
          badgesRowRef.current,
          { y: -20, opacity: 0, duration: 0.28, ease: 'power2.out' },
          0.08,
        );
        scrollTl.to(
          headlineBlockRef.current,
          { y: -28, opacity: 0, duration: 0.3, ease: 'power2.out' },
          0.1,
        );
        scrollTl.to(
          outlineTextRef.current,
          { scale: 1.07, opacity: 0, duration: 0.3, ease: 'power2.out' },
          0.14,
        );
        scrollTl.to(
          floorScrimRef.current,
          { opacity: 0, duration: 0.24, ease: 'power1.out' },
          0.26,
        );

        // Phase B (0.18 -> 0.64): Terracotta circle expands progressively past all corners
        scrollTl.to(
          circleRef.current,
          { scale: 4.4, ease: 'power2.inOut', duration: 0.46 },
          0.18,
        );

        // Portrait swells subtly then dissolves completely BEFORE the cream portal opens
        scrollTl.to(
          portraitRef.current,
          { scale: 1.05, y: 12, ease: 'power1.inOut', duration: 0.3 },
          0.18,
        );
        scrollTl.to(
          portraitRef.current,
          { opacity: 0, ease: 'power2.in', duration: 0.18 },
          0.38,
        );

        // Phase C (0.56 -> 0.86): Cream circle completes full-viewport reveal FIRST.
        // Hero stays at full opacity until #work reaches viewport top (0.952), so no
        // root background sliver or washed-out Work foreground is ever exposed before
        // Stage 2 animates #work & SURAKSHIT cleanly in.
        scrollTl.fromTo(
          nextPortalRef.current,
          { clipPath: 'circle(0% at 50% 42%)' },
          {
            clipPath: 'circle(140% at 50% 42%)',
            ease: 'power2.inOut',
            duration: 0.3,
          },
          0.56,
        );
        scrollTl.to(
          heroSectionRef.current,
          { autoAlpha: 0, ease: 'none', duration: 0.01 },
          0.952,
        );
        scrollTl.to({}, { duration: 0.038 }, 0.962);
      }, track);

      return () => ctx.revert();
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(nextPortalRef.current, { clipPath: 'circle(0% at 50% 42%)' });
      ScrollTrigger.create({
        trigger: track,
        start: 'bottom bottom',
        onEnter: () => gsap.set(heroSectionRef.current, { autoAlpha: 0 }),
        onLeaveBack: () => gsap.set(heroSectionRef.current, { autoAlpha: 1 }),
      });
    });

    return () => mm.revert();
  }, []);

  const handleWorkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const targetEl = document.getElementById('work');
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', '#work');
    }
  };

  return (
    <div ref={scrollTrackRef} className="pointer-events-none relative z-20 h-[184svh] w-full">
      <section
        ref={heroSectionRef}
        id="top"
        aria-label="Introduction"
        className="pointer-events-auto sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#F7F1E7] px-5 pt-20 pb-5 text-[#18252D] sm:px-8 lg:px-14 lg:pt-0 lg:pb-6"
      >
        {/* Subtle warm Champagne & Dusty Rose glow harmonising with About section backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[40%] -z-10 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-90 sm:h-[780px] sm:w-[780px] lg:h-[870px] lg:w-[870px]"
          style={{
            background:
              'radial-gradient(circle, rgba(232, 214, 185, 0.78) 0%, rgba(217, 154, 145, 0.23) 38%, rgba(232, 214, 185, 0.08) 60%, rgba(247, 241, 231, 0) 80%)',
          }}
        />

        {/* Upper row: Availability (left) & Location (right) */}
        <div
          ref={badgesRowRef}
          className="relative z-30 mx-auto flex w-full max-w-[1699px] flex-wrap items-center justify-between gap-2.5 lg:pt-[15.2vh]"
        >
          {/* Availability Badge (Light Liquid Glass Chip) */}
          <div
            ref={availabilityChipRef}
            className="liquid-glass-chip--light max-w-full px-3 py-1.5 text-[11px] font-medium tracking-[0.01em] text-[#302119]/90 sm:px-3.5 sm:text-[12.5px]"
          >
            <Briefcase size={13} strokeWidth={1.8} className="shrink-0 text-[#C46D4E]" aria-hidden="true" />
            <span className="truncate">{hero.availability}</span>
          </div>

          {/* Location Badge (Light Liquid Glass Chip) */}
          <div
            ref={locationChipRef}
            className="liquid-glass-chip--light px-3 py-1.5 text-[11px] font-medium tracking-[0.01em] text-[#302119]/90 sm:px-3.5 sm:text-[12.5px]"
          >
            <MapPin size={13} strokeWidth={1.8} className="shrink-0 text-[#C46D4E]" aria-hidden="true" />
            <span>{hero.location}</span>
          </div>
        </div>

        {/* Left Headline + CTAs */}
        <div
          ref={headlineBlockRef}
          className="relative z-30 mx-auto mt-6 w-full max-w-[1699px] lg:mt-5 lg:mb-auto"
        >
          <div className="max-w-[430px]">
            <h1 className="text-[clamp(1.65rem,2.08vw,2.2rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#18252D]">
              {hero.headlineLeading}{' '}
              <span className="block sm:inline lg:block">
                <em className="font-semibold italic text-[#C46D4E]">{hero.headlineAccent}</em>{' '}
                {hero.headlineTrailing}
              </span>
            </h1>

            <div className="relative mt-6 flex flex-wrap items-center gap-3">
              {/* Primary CTA — Solid Terracotta */}
              <a
                href={hero.primaryCta.href}
                onClick={handleWorkClick}
                className="group inline-flex items-center gap-2 rounded-full bg-[#C46D4E] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.09em] text-[#F7F1E7] shadow-[0_12px_28px_rgba(196,109,78,0.28)] transition-[background-color,color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#302119] hover:text-[#F5EBDD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#302119]"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={2.2}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              {/* Secondary CTA — Light Liquid Glass */}
              {hero.secondaryCta.href ? (
                <a
                  ref={resumeLinkRef}
                  href={hero.secondaryCta.href}
                  download="Maahir-Bhavsar-Resume.pdf"
                  className="liquid-glass liquid-glass--light liquid-glass--hover liquid-glass-halo inline-flex items-center gap-2 rounded-full px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#18252D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C46D4E]"
                >
                  <span>{hero.secondaryCta.label}</span>
                  <Download size={13.5} strokeWidth={2} aria-hidden="true" />
                </a>
              ) : (
                <button
                  ref={resumeBtnRef}
                  type="button"
                  onClick={() => setResumeHintOpen((prev) => !prev)}
                  aria-expanded={resumeHintOpen}
                  className="liquid-glass liquid-glass--light liquid-glass--hover liquid-glass-halo inline-flex items-center gap-2 rounded-full px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#18252D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C46D4E] cursor-pointer"
                >
                  <span>{hero.secondaryCta.label}</span>
                  <Download size={13.5} strokeWidth={2} aria-hidden="true" />
                </button>
              )}

              {resumeHintOpen && (
                <div
                  role="status"
                  className="liquid-glass-menu absolute left-0 top-14 z-50 w-72 p-3 text-left"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs leading-relaxed text-[#F5EBDD]/85">
                      {hero.secondaryCta.setupHint}
                    </p>
                    <button
                      type="button"
                      onClick={() => setResumeHintOpen(false)}
                      aria-label="Close résumé notice"
                      className="rounded p-0.5 text-[#D9C3A5]/75 hover:text-[#F5EBDD] cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Central Visual Composition: Terracotta Circle + Outlined Text + Portrait */}
        <div className="relative mx-auto my-2 flex h-[340px] w-full items-center justify-center sm:my-4 sm:h-[430px] lg:pointer-events-none lg:static lg:my-0 lg:h-0">
          {/* Large Terracotta Circular Backdrop — expands smoothly into full-screen wipe */}
          <div
            ref={circleRef}
            aria-hidden="true"
            className="will-change-transform absolute left-1/2 top-1/2 z-[5] aspect-square w-[270px] -translate-x-1/2 -translate-y-1/2 origin-center rounded-full sm:w-[370px] lg:top-[8.4%] lg:w-[clamp(440px,min(66.5svh,38.5vw),650px)] lg:translate-y-0"
            style={{
              background:
                'radial-gradient(circle at 38% 32%, #E38C70 0%, #C46D4E 62%, #A95437 100%)',
              boxShadow:
                '0 24px 72px rgba(196, 109, 78, 0.24), inset 0 -14px 36px rgba(73, 51, 38, 0.16)',
            }}
          />

          {/* Oversized Outlined Typography Behind Portrait */}
          <div
            ref={outlineTextRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 z-[10] flex -translate-y-1/2 select-none justify-center overflow-hidden lg:top-[46.5%]"
          >
            <p className="font-display whitespace-nowrap text-center text-[clamp(1.85rem,8.25vw,9.1rem)] font-extrabold uppercase leading-none tracking-[0.02em] text-transparent [-webkit-text-stroke:1px_rgba(48,33,25,0.12)]">
              {hero.backgroundOutlineText}
            </p>
          </div>

          {/* Maahir Portrait Cutout Centered Over Circle (composited lower & side-corner feather) */}
          <div
            ref={portraitRef}
            className="will-change-transform pointer-events-none relative z-[20] flex h-full w-full items-end justify-center lg:absolute lg:left-1/2 lg:top-[8.6%] lg:h-[clamp(540px,82.5svh,805px)] lg:w-auto lg:-translate-x-1/2"
            style={{
              maskImage:
                'linear-gradient(to bottom, black 0%, black 68%, rgba(0,0,0,0.85) 78%, rgba(0,0,0,0.28) 90%, transparent 98%), radial-gradient(ellipse 62% 76% at 50% 40%, black 66%, rgba(0,0,0,0.68) 84%, transparent 98%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, black 0%, black 68%, rgba(0,0,0,0.85) 78%, rgba(0,0,0,0.28) 90%, transparent 98%), radial-gradient(ellipse 62% 76% at 50% 40%, black 66%, rgba(0,0,0,0.68) 84%, transparent 98%)',
              maskComposite: 'intersect',
              WebkitMaskComposite: 'source-in',
            }}
          >
            <img
              src={hero.portrait.src}
              alt={hero.portrait.alt}
              width={896}
              height={1194}
              decoding="async"
              fetchPriority="high"
              className="h-full w-auto max-w-full object-contain object-bottom select-none"
              draggable={false}
            />
          </div>
        </div>

        {/* Subtle Warm Ivory Floor Scrim so lower suit melts seamlessly behind name */}
        <div
          ref={floorScrimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-[22%] lg:h-[26%]"
          style={{
            background:
              'linear-gradient(to top, #F7F1E7 16%, rgba(247, 241, 231, 0.84) 52%, rgba(247, 241, 231, 0) 100%)',
          }}
        />

        {/* Bottom Oversized Signature Liquid Glass Name */}
        <div className="relative z-30 mx-auto w-full max-w-[1699px] pt-1 lg:pt-0">
          <GlassNameTypography
            firstName={brand.firstName}
            lastName={brand.lastName}
            fullName={brand.name}
            firstWordRef={firstWordRef}
            lastWordRef={lastWordRef}
          />
        </div>

        {/* Circular Clip-Path Portal transitioning smoothly to Warm Ivory before handoff to #work */}
        <div
          ref={nextPortalRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[35] bg-[#F7F1E7]"
          style={{
            clipPath: 'circle(0% at 50% 42%)',
            backgroundImage:
              'radial-gradient(46rem 32rem at 76% 28%, rgba(217, 154, 145, 0.24), transparent 64%), radial-gradient(42rem 30rem at 22% 72%, rgba(120, 155, 154, 0.18), transparent 64%), radial-gradient(36rem 26rem at 50% 18%, rgba(232, 214, 185, 0.55), transparent 70%)',
          }}
        />
      </section>
    </div>
  );
}
