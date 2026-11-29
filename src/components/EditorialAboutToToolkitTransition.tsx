'use client';

import React, { useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Editorial Spatial Split & Centre-Outward Transition (#about Ch05 -> #toolkit):
 *
 * Driven cleanly by a single shared GSAP ScrollTrigger timeline:
 *   0–28%  Phase A: Ch05 left typography splits left progressively while portrait moves right
 *   24–42% Phase B: Outgoing halves finish parting; central champagne spine opens visually
 *   32–88% Phase C: Toolkit unfolds centre-outward (backdrop -> label -> heading -> desc -> cards)
 *   88–100% Phase D: Transition settles completely; normal Toolkit scrolling resumes cleanly
 */
export function EditorialAboutToToolkitTransition() {
  useIsomorphicLayoutEffect(() => {
    const aboutSection = document.getElementById('about');
    const ch5 = document.getElementById('chapter-aspiration');
    const toolkit = document.getElementById('toolkit');
    const toolkitStage = toolkit?.querySelector<HTMLElement>('[data-toolkit-stage]') ?? null;

    if (!aboutSection || !ch5 || !toolkit || !toolkitStage) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const exitGlyph = ch5.querySelector<HTMLElement>('[data-ch5-exit="glyph"]');
        const exitBadge = ch5.querySelector<HTMLElement>('[data-ch5-exit="badge"]');
        const exitIntro = ch5.querySelector<HTMLElement>('[data-ch5-exit="intro-line"]');
        const exitHeadline = ch5.querySelector<HTMLElement>('[data-ch5-exit="headline"]');
        const exitNarrative = ch5.querySelector<HTMLElement>('[data-ch5-exit="narrative"]');
        const exitClosing = ch5.querySelector<HTMLElement>('[data-ch5-exit="closing"]');
        const exitPortrait = ch5.querySelector<HTMLElement>('[data-ch5-exit="portrait"]');

        const toolkitBase = toolkit.querySelector<HTMLElement>('[data-toolkit-reveal="base"]');
        const toolkitBackdrop = toolkit.querySelector<HTMLElement>('[data-toolkit-reveal="backdrop"]');
        const toolkitEyebrow = toolkit.querySelector<HTMLElement>('[data-toolkit-reveal="eyebrow"]');
        const toolkitHeading = toolkit.querySelector<HTMLElement>('[data-toolkit-reveal="heading"]');
        const toolkitDesc = toolkit.querySelector<HTMLElement>('[data-toolkit-reveal="description"]');
        const toolkitCategories = toolkit.querySelector<HTMLElement>('[data-toolkit-reveal="categories"]');
        const toolkitCards = toolkit.querySelectorAll<HTMLElement>('[data-toolkit-reveal="card"]');

        const animatedNodes = [
          exitGlyph,
          exitBadge,
          exitIntro,
          exitHeadline,
          exitNarrative,
          exitClosing,
          exitPortrait,
          toolkitBase,
          toolkitBackdrop,
          toolkitEyebrow,
          toolkitHeading,
          toolkitDesc,
          toolkitCategories,
          ...Array.from(toolkitCards),
        ].filter((el): el is HTMLElement => Boolean(el));

        const toggleWillChange = (active: boolean) => {
          for (const el of animatedNodes) {
            el.style.willChange = active ? 'transform, opacity' : 'auto';
          }
        };

        const syncToolkitStaging = (progress: number) => {
          const pinToolkit = progress >= 0.3 && progress < 0.996;
          if (pinToolkit) {
            if (toolkitStage.style.position !== 'fixed') {
              toolkitStage.style.position = 'fixed';
              toolkitStage.style.inset = '0px';
              toolkitStage.style.zIndex = '18';
              toolkitStage.style.width = '100%';
              toolkitStage.style.pointerEvents = progress >= 0.88 ? 'auto' : 'none';
            } else {
              const targetPtr = progress >= 0.88 ? 'auto' : 'none';
              if (toolkitStage.style.pointerEvents !== targetPtr) {
                toolkitStage.style.pointerEvents = targetPtr;
              }
            }
          } else if (toolkitStage.style.position !== '') {
            toolkitStage.style.position = '';
            toolkitStage.style.inset = '';
            toolkitStage.style.zIndex = '';
            toolkitStage.style.width = '';
            toolkitStage.style.pointerEvents = '';
          }
        };

        // Toolkit dormant initial state positioned centered for clean outward unfold
        if (toolkitBase) gsap.set(toolkitBase, { opacity: 0 });
        if (toolkitBackdrop) {
          gsap.set(toolkitBackdrop, {
            opacity: 0,
            scaleX: 0.32,
            scaleY: 0.94,
          });
        }
        if (toolkitEyebrow) gsap.set(toolkitEyebrow, { opacity: 0, y: 14 });
        if (toolkitHeading) gsap.set(toolkitHeading, { opacity: 0, scale: 0.94, y: 16 });
        if (toolkitDesc) gsap.set(toolkitDesc, { opacity: 0, y: 16 });
        if (toolkitCategories) gsap.set(toolkitCategories, { opacity: 0 });
        if (toolkitCards.length > 0) gsap.set(toolkitCards, { opacity: 0, y: 20 });

        const getTravel = () => Math.round((window.innerHeight || 900) * 1.55);

        const tl = gsap.timeline({
          defaults: { ease: 'none', force3D: true },
          scrollTrigger: {
            trigger: aboutSection,
            start: 'bottom bottom',
            end: () => `+=${getTravel()}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.32,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onToggle: ({ isActive }) => toggleWillChange(isActive),
            onUpdate: (self) => syncToolkitStaging(self.progress),
            onLeave: () => {
              syncToolkitStaging(1);
              toggleWillChange(false);
            },
            onLeaveBack: () => {
              syncToolkitStaging(0);
              toggleWillChange(false);
            },
          },
        });

        // ── Phase A & B (0.00 -> 0.36): Coordinated Parallel Spatial Split ──
        // Left-side Chapter 05 elements move gently leftward in hierarchy:
        if (exitBadge) {
          tl.to(exitBadge, { x: -46, opacity: 0, duration: 0.22, ease: 'power2.inOut' }, 0.0);
        }
        if (exitIntro) {
          tl.to(exitIntro, { x: -58, opacity: 0, duration: 0.23, ease: 'power2.inOut' }, 0.025);
        }
        if (exitHeadline) {
          tl.to(exitHeadline, { x: -74, opacity: 0, duration: 0.25, ease: 'power2.inOut' }, 0.045);
        }
        if (exitNarrative) {
          tl.to(exitNarrative, { x: -60, opacity: 0, duration: 0.24, ease: 'power2.inOut' }, 0.075);
        }
        if (exitClosing) {
          tl.to(exitClosing, { x: -50, opacity: 0, duration: 0.24, ease: 'power2.inOut' }, 0.105);
        }
        if (exitGlyph) {
          tl.to(exitGlyph, { x: -30, opacity: 0, duration: 0.24, ease: 'power1.inOut' }, 0.04);
        }

        // Right-side Portrait moves outward towards the right in parallel with restrained scale
        if (exitPortrait) {
          tl.to(
            exitPortrait,
            {
              x: 78,
              scale: 0.94,
              opacity: 0,
              duration: 0.31,
              ease: 'power2.inOut',
            },
            0.02,
          );
        }

        // ── Phase C (0.26 -> 0.88): Centre Opens -> Toolkit Unfolds Centre-Outward ──
        if (toolkitBase) {
          tl.to(
            toolkitBase,
            {
              opacity: 1,
              duration: 0.28,
              ease: 'power1.inOut',
            },
            0.26,
          );
        }
        if (toolkitBackdrop) {
          tl.fromTo(
            toolkitBackdrop,
            {
              opacity: 0,
              scaleX: 0.32,
              scaleY: 0.94,
            },
            {
              opacity: 1,
              scaleX: 1,
              scaleY: 1,
              duration: 0.3,
              ease: 'power2.inOut',
            },
            0.26,
          );
        }
        if (toolkitEyebrow) {
          tl.to(
            toolkitEyebrow,
            {
              opacity: 1,
              y: 0,
              duration: 0.12,
              ease: 'power2.out',
            },
            0.46,
          );
        }
        if (toolkitHeading) {
          tl.to(
            toolkitHeading,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.18,
              ease: 'power2.out',
            },
            0.52,
          );
        }
        if (toolkitDesc) {
          tl.to(
            toolkitDesc,
            {
              opacity: 1,
              y: 0,
              duration: 0.14,
              ease: 'power2.out',
            },
            0.62,
          );
        }
        if (toolkitCategories) {
          tl.to(
            toolkitCategories,
            { opacity: 1, duration: 0.12, ease: 'power1.out' },
            0.69,
          );
        }
        if (toolkitCards.length > 0) {
          tl.to(
            toolkitCards,
            {
              opacity: 1,
              y: 0,
              duration: 0.16,
              stagger: 0.04,
              ease: 'power2.out',
            },
            0.71,
          );
        }

        // ── Phase D (0.88 -> 1.00): Completion hold into normal Toolkit scroll ──
        tl.to({}, { duration: 0.12 }, 0.88);
      });

      return () => {
        ctx.revert();
        toolkitStage.style.position = '';
        toolkitStage.style.inset = '';
        toolkitStage.style.zIndex = '';
        toolkitStage.style.width = '';
        toolkitStage.style.pointerEvents = '';
      };
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(toolkit, { marginTop: 0 });
    });

    return () => mm.revert();
  }, []);

  return null;
}
