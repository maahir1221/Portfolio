'use client';

import React, { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';
import { WorkThresholdContent } from '@/components/WorkThresholdContent';
import { InteractiveWorkBackdrop } from '@/components/InteractiveWorkBackdrop';
import { StackingProjectCard } from '@/components/StackingProjectCard';

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function SelectedWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const introWrapRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<Array<HTMLDivElement | null>>([]);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const sentinelRefs = useRef<Array<HTMLDivElement | null>>([]);
  const { projects } = PORTFOLIO_CONFIG.selectedWork;

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const introWrap = introWrapRef.current;
    if (!section || !introWrap) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Stage 2: Choreographed Work Introduction + First Tile Entrance
        // Fires only after Hero's expanding cream circle has completed full coverage.
        const eyebrow = introWrap.querySelector<HTMLElement>('[data-work-intro="eyebrow"]');
        const lines = introWrap.querySelectorAll<HTMLElement>('[data-work-intro="line"]');
        const desc = introWrap.querySelector<HTMLElement>('[data-work-intro="desc"]');
        const indexWrap = introWrap.querySelector<HTMLElement>('[data-work-intro="index-wrap"]');
        const indexItems = introWrap.querySelectorAll<HTMLElement>('[data-work-intro="index-item"]');
        const cta = introWrap.querySelector<HTMLElement>('[data-work-intro="cta"]');
        const firstCardSlot = slotRefs.current[0];

        if (eyebrow) gsap.set(eyebrow, { opacity: 0, y: 18 });
        if (lines.length > 0) gsap.set(lines, { opacity: 0, y: 24 });
        if (desc) gsap.set(desc, { opacity: 0, y: 16 });
        if (indexWrap) gsap.set(indexWrap, { opacity: 0, y: 22 });
        if (indexItems.length > 0) gsap.set(indexItems, { opacity: 0, y: 12 });
        if (cta) gsap.set(cta, { opacity: 0, y: 14 });
        if (firstCardSlot) gsap.set(firstCardSlot, { opacity: 0, y: 26 });

        const introTl = gsap.timeline({
          scrollTrigger: {
            trigger: introWrap,
            start: 'top top+=1',
            toggleActions: 'play none none reverse',
          },
        });

        if (eyebrow) {
          introTl.to(
            eyebrow,
            {
              opacity: 1,
              y: 0,
              duration: 0.38,
              ease: 'power3.out',
              clearProps: 'transform',
            },
            0,
          );
        }
        if (lines.length > 0) {
          introTl.to(
            lines,
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.065,
              ease: 'power3.out',
              clearProps: 'transform',
            },
            0.04,
          );
        }
        if (indexWrap) {
          introTl.to(
            indexWrap,
            { opacity: 1, y: 0, duration: 0.48, ease: 'power3.out', clearProps: 'transform' },
            0.1,
          );
        }
        if (desc) {
          introTl.to(
            desc,
            { opacity: 1, y: 0, duration: 0.44, ease: 'power3.out', clearProps: 'transform' },
            0.14,
          );
        }
        if (indexItems.length > 0) {
          introTl.to(
            indexItems,
            {
              opacity: 1,
              y: 0,
              duration: 0.38,
              stagger: 0.05,
              ease: 'power3.out',
              clearProps: 'transform',
            },
            0.16,
          );
        }
        if (firstCardSlot) {
          introTl.to(
            firstCardSlot,
            {
              opacity: 1,
              y: 0,
              duration: 0.54,
              ease: 'power3.out',
              clearProps: 'transform',
            },
            0.2,
          );
        }
        if (cta) {
          introTl.to(
            cta,
            { opacity: 1, y: 0, duration: 0.38, ease: 'power3.out', clearProps: 'transform' },
            0.26,
          );
        }

        // 2. Scroll-Driven Sticky Stacking Depth (reversible on upward scroll)
        const getStickyTop = (slotIndex: number) => {
          const slot = slotRefs.current[slotIndex];
          if (!slot) return 120 + slotIndex * 48;
          return parseFloat(getComputedStyle(slot).top) || 120 + slotIndex * 48;
        };

        // Sentinel 0 spans the approach of Card 1 (02 CYBERTRACE) -> docks over Card 0 (01 SURAKSHIT)
        const sentinel0 = sentinelRefs.current[0];
        const card0 = cardRefs.current[0];
        const card1 = cardRefs.current[1];

        if (sentinel0 && card0 && card1) {
          const tlStack1 = gsap.timeline({
            scrollTrigger: {
              trigger: sentinel0,
              start: 'bottom bottom',
              end: () => `bottom ${Math.round(getStickyTop(1))}px`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          tlStack1
            .fromTo(
              card0,
              { scale: 1 },
              { scale: 0.935, ease: 'none' },
              0,
            )
            .fromTo(
              card1,
              { y: 30 },
              { y: 0, ease: 'power2.out', duration: 0.45 },
              0,
            );
        }

        // Sentinel 1 spans the approach of Card 2 (03 CAMPUSBUS) -> docks over Card 1 (02 CYBERTRACE)
        const sentinel1 = sentinelRefs.current[1];
        const card2 = cardRefs.current[2];

        if (sentinel1 && card1 && card2) {
          const tlStack2 = gsap.timeline({
            scrollTrigger: {
              trigger: sentinel1,
              start: 'bottom bottom',
              end: () => `bottom ${Math.round(getStickyTop(2))}px`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          tlStack2
            .fromTo(
              card1,
              { scale: 1 },
              { scale: 0.968, ease: 'none' },
              0,
            )
            .fromTo(
              card2,
              { y: 30 },
              { y: 0, ease: 'power2.out', duration: 0.45 },
              0,
            );
        }
      }, section);

      const refreshOnFonts = () => ScrollTrigger.refresh();
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(refreshOnFonts);
      }

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-label="Selected Work"
      className="relative z-10 -mt-[104svh] w-full bg-[#F7F1E7] text-[#302119]"
    >
      <InteractiveWorkBackdrop />

      <div className="relative z-10">
        {/* Compact Work intro keeps SURAKSHIT rising directly inside the Hero cream-circle reveal */}
        <div
          ref={introWrapRef}
          className="flex flex-col justify-center px-5 pb-12 pt-[11svh] sm:px-8 sm:pb-14 lg:px-14 lg:pb-16"
        >
          <WorkThresholdContent animated />
        </div>

        {/* Scroll-Driven Sticky Stacking Cards Arena */}
        <div
          id="work-showcase"
          className="relative mx-auto w-full max-w-[1360px] scroll-mt-24 px-5 sm:px-8 lg:px-14 [--card-h:clamp(430px,63svh,600px)] [--stack-base:clamp(78px,10.5svh,104px)] [--stack-step:48px] sm:[--stack-step:56px]"
        >
          {projects.map((project, index) => {
            const stickyTop =
              index === 0
                ? 'var(--stack-base)'
                : `calc(var(--stack-base) + var(--stack-step) * ${index})`;
            const scrollMarginClass =
              index === 0
                ? 'scroll-mt-24'
                : index === 1
                  ? 'scroll-mt-36'
                  : 'scroll-mt-48';

            return (
              <React.Fragment key={project.id}>
                <div
                  id={`project-${project.id}`}
                  ref={(el) => {
                    slotRefs.current[index] = el;
                  }}
                  data-stack-card={project.id}
                  style={{ top: stickyTop, zIndex: (index + 1) * 10 }}
                  className={`sticky w-full ${scrollMarginClass}`}
                >
                  <StackingProjectCard
                    project={project}
                    cardRef={(el) => {
                      cardRefs.current[index] = el;
                    }}
                  />
                </div>

                {index < projects.length - 1 && (
                  <div
                    ref={(el) => {
                      sentinelRefs.current[index] = el;
                    }}
                    aria-hidden="true"
                    className="pointer-events-none h-[36svh] w-full"
                  />
                )}
              </React.Fragment>
            );
          })}

          {/* Real flow buffer so all 3 sticky cards stay docked cleanly before natural release */}
          <div aria-hidden="true" className="pointer-events-none h-[34svh] w-full" />
        </div>
      </div>
    </section>
  );
}
