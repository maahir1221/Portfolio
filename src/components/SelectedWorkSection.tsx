'use client';

import React, { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONFIG, ProjectShowcaseItem } from '@/data/portfolio';
import { WorkThresholdContent } from '@/components/WorkThresholdContent';
import { ProjectCover } from '@/components/ProjectCover';
import { useLiquidGlass } from '@/components/LiquidGlassSurface';
import { InteractiveWorkBackdrop } from '@/components/InteractiveWorkBackdrop';

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Lightweight Liquid Glass pill (`refract: false`, `cursorLight: true`) so
 * status & tech stack capsules share the navbar's glass rim & cursor reflection
 * without creating 12+ expensive SVG displacement passes over the animated mesh.
 */
function GlassStatusPill({
  children,
  dot = false,
  accent = false,
}: {
  children: React.ReactNode;
  dot?: boolean;
  accent?: boolean;
}) {
  const pillRef = useRef<HTMLSpanElement>(null);
  useLiquidGlass(pillRef, { refract: false, cursorLight: true });

  return (
    <span
      ref={pillRef}
      data-pill-reveal="true"
      className={`liquid-glass-chip--light inline-flex items-center gap-2 rounded-full px-4.5 py-2 text-[13px] font-medium tracking-[0.01em] ${
        accent ? 'text-[#A85337]' : 'text-[#302119]'
      }`}
    >
      {dot && <span className="h-2 w-2 rounded-full bg-[#C46D4E]" aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
}

function TechGlassPill({ label }: { label: string }) {
  const chipRef = useRef<HTMLSpanElement>(null);
  useLiquidGlass(chipRef, { refract: false, cursorLight: true });

  return (
    <span
      ref={chipRef}
      data-pill-reveal="true"
      className="liquid-glass-chip--light rounded-full px-4.5 py-2 text-[13.5px] font-medium tracking-[0.01em] text-[#302119]"
    >
      {label}
    </span>
  );
}

function ProjectRow({ project }: { project: ProjectShowcaseItem }) {
  const isMediaLeft = project.layout === 'media-left';
  const isCoolContrast = project.coverVariant === 'cybertrace';

  return (
    <article
      id={`project-${project.id}`}
      data-project-row={project.id}
      className="mx-auto grid w-full max-w-[1699px] scroll-mt-24 grid-cols-1 items-center gap-12 border-t border-[#302119]/12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:px-14 lg:py-28"
    >
      {/* Text Column */}
      <div
        className={`lg:col-span-5 ${
          isMediaLeft ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        {/* 1. Project Number & Category */}
        <div className="flex items-center gap-4">
          <span
            data-reveal="number"
            className={`font-display inline-block text-6xl font-extrabold leading-none tracking-[-0.03em] sm:text-7xl ${
              isCoolContrast ? 'text-[#557A79]' : 'text-[#C46D4E]'
            }`}
          >
            {project.number}
          </span>
          <span
            data-reveal="rule"
            className="h-px flex-1 origin-left bg-[#302119]/16"
            aria-hidden="true"
          />
          <span
            data-reveal="category"
            className="text-xs font-semibold tracking-[0.08em] text-[#493326]/75"
          >
            {project.category}
          </span>
        </div>

        {/* 2. Large Project Title */}
        <h3
          data-reveal="title"
          className="font-display mt-6 text-[clamp(2.25rem,3.35vw,3.55rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#302119]"
        >
          {project.fullTitle ?? project.title}
        </h3>

        {/* 3. Concise Description */}
        <p
          data-reveal="desc"
          className="mt-5 text-base leading-[1.68] text-[#493326]/88 sm:text-[18px]"
        >
          {project.description}
        </p>

        {/* 4. Status / Achievement (Liquid Glass Pills) */}
        {(project.status || project.achievement) && (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.status && <GlassStatusPill dot>{project.status}</GlassStatusPill>}
            {project.achievement && (
              <GlassStatusPill accent>{project.achievement}</GlassStatusPill>
            )}
          </div>
        )}

        {/* 6. Technology Stack (Spacious Liquid Glass Capsules) */}
        {project.technologies && project.technologies.length > 0 && (
          <div
            className="mt-7 flex flex-wrap gap-3"
            aria-label="Technologies used"
          >
            {project.technologies.map((tech) => (
              <TechGlassPill key={tech} label={tech} />
            ))}
          </div>
        )}

        {project.action && (
          <div data-reveal="action" className="mt-8">
            <a
              href={project.action.href}
              target={project.action.href.startsWith('http') ? '_blank' : undefined}
              rel={project.action.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group inline-flex items-center gap-2 rounded-full border border-[#302119]/18 bg-[#302119] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#F7F1E7] transition-colors duration-200 hover:bg-[#C46D4E]"
            >
              <span>{project.action.label}</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        )}
      </div>

      {/* 5. Prominent Liquid Glass Visual Panel */}
      <div
        data-reveal="visual"
        className={`lg:col-span-7 ${
          isMediaLeft ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <ProjectCover project={project} />
      </div>
    </article>
  );
}

export function SelectedWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const introWrapRef = useRef<HTMLDivElement>(null);
  const { projects } = PORTFOLIO_CONFIG.selectedWork;

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const introWrap = introWrapRef.current;
    if (!section || !introWrap) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Choreographed Work Introduction Entrance (triggers cleanly once #work enters viewport)
        const eyebrow = introWrap.querySelector<HTMLElement>('[data-work-intro="eyebrow"]');
        const lines = introWrap.querySelectorAll<HTMLElement>('[data-work-intro="line"]');
        const desc = introWrap.querySelector<HTMLElement>('[data-work-intro="desc"]');
        const indexWrap = introWrap.querySelector<HTMLElement>('[data-work-intro="index-wrap"]');
        const indexItems = introWrap.querySelectorAll<HTMLElement>('[data-work-intro="index-item"]');
        const cta = introWrap.querySelector<HTMLElement>('[data-work-intro="cta"]');

        if (eyebrow) gsap.set(eyebrow, { opacity: 0, y: 18 });
        if (lines.length > 0) gsap.set(lines, { opacity: 0, y: 28 });
        if (desc) gsap.set(desc, { opacity: 0, y: 20 });
        if (indexWrap) gsap.set(indexWrap, { opacity: 0, y: 24 });
        if (indexItems.length > 0) gsap.set(indexItems, { opacity: 0, y: 16 });
        if (cta) gsap.set(cta, { opacity: 0, y: 16 });

        const introTl = gsap.timeline({
          scrollTrigger: {
            trigger: introWrap,
            start: 'top 15%',
            once: true,
          },
        });

        if (eyebrow) {
          introTl.to(eyebrow, {
            opacity: 1,
            y: 0,
            duration: 0.52,
            ease: 'power3.out',
            clearProps: 'transform',
          });
        }
        if (lines.length > 0) {
          introTl.to(
            lines,
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.08,
              ease: 'back.out(1.2)',
              clearProps: 'transform',
            },
            0.08,
          );
        }
        if (desc) {
          introTl.to(
            desc,
            { opacity: 1, y: 0, duration: 0.58, ease: 'power3.out', clearProps: 'transform' },
            0.28,
          );
        }
        if (indexWrap) {
          introTl.to(
            indexWrap,
            { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', clearProps: 'transform' },
            0.2,
          );
        }
        if (indexItems.length > 0) {
          introTl.to(
            indexItems,
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.075,
              ease: 'power3.out',
              clearProps: 'transform',
            },
            0.3,
          );
        }
        if (cta) {
          introTl.to(
            cta,
            { opacity: 1, y: 0, duration: 0.52, ease: 'power3.out', clearProps: 'transform' },
            0.46,
          );
        }

        // 2. Choreographed Project Showcase Entrances (once: true so reverse scrolling never hides text)
        const rows = section.querySelectorAll<HTMLElement>('[data-project-row]');
        rows.forEach((row) => {
          const numberEl = row.querySelector<HTMLElement>('[data-reveal="number"]');
          const ruleEl = row.querySelector<HTMLElement>('[data-reveal="rule"]');
          const categoryEl = row.querySelector<HTMLElement>('[data-reveal="category"]');
          const titleEl = row.querySelector<HTMLElement>('[data-reveal="title"]');
          const descEl = row.querySelector<HTMLElement>('[data-reveal="desc"]');
          const pills = row.querySelectorAll<HTMLElement>('[data-pill-reveal="true"]');
          const actionEl = row.querySelector<HTMLElement>('[data-reveal="action"]');
          const visualEl = row.querySelector<HTMLElement>('[data-reveal="visual"]');
          const diagramParts = row.querySelectorAll<HTMLElement>(
            '[data-diagram="grid"], [data-diagram="ring"], [data-diagram="accent"], [data-diagram="node"]',
          );

          if (numberEl) gsap.set(numberEl, { opacity: 0, y: 26 });
          if (ruleEl) gsap.set(ruleEl, { scaleX: 0, opacity: 0 });
          if (categoryEl) gsap.set(categoryEl, { opacity: 0, y: 12 });
          if (titleEl) gsap.set(titleEl, { opacity: 0, y: 28 });
          if (descEl) gsap.set(descEl, { opacity: 0, y: 22 });
          if (pills.length > 0) gsap.set(pills, { opacity: 0, y: 16 });
          if (actionEl) gsap.set(actionEl, { opacity: 0, y: 16 });
          if (visualEl) gsap.set(visualEl, { opacity: 0, y: 30 });
          if (diagramParts.length > 0) gsap.set(diagramParts, { opacity: 0 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: 'top 84%',
              once: true,
              invalidateOnRefresh: true,
            },
          });

          if (numberEl) {
            tl.to(
              numberEl,
              {
                opacity: 1,
                y: 0,
                duration: 0.58,
                ease: 'back.out(1.25)',
                clearProps: 'transform',
              },
              0,
            );
          }
          if (ruleEl) {
            tl.to(
              ruleEl,
              { scaleX: 1, opacity: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform' },
              0.06,
            );
          }
          if (categoryEl) {
            tl.to(
              categoryEl,
              { opacity: 1, y: 0, duration: 0.48, ease: 'power2.out', clearProps: 'transform' },
              0.1,
            );
          }
          if (titleEl) {
            tl.to(
              titleEl,
              {
                opacity: 1,
                y: 0,
                duration: 0.66,
                ease: 'back.out(1.2)',
                clearProps: 'transform',
              },
              0.12,
            );
          }
          if (descEl) {
            tl.to(
              descEl,
              { opacity: 1, y: 0, duration: 0.58, ease: 'power3.out', clearProps: 'transform' },
              0.22,
            );
          }
          if (pills.length > 0) {
            tl.to(
              pills,
              {
                opacity: 1,
                y: 0,
                duration: 0.46,
                stagger: 0.04,
                ease: 'back.out(1.2)',
                clearProps: 'transform',
              },
              0.3,
            );
          }
          if (actionEl) {
            tl.to(
              actionEl,
              { opacity: 1, y: 0, duration: 0.46, ease: 'power3.out', clearProps: 'transform' },
              0.42,
            );
          }
          if (visualEl) {
            tl.to(
              visualEl,
              { opacity: 1, y: 0, duration: 0.72, ease: 'power3.out', clearProps: 'transform' },
              0.14,
            );
          }
          if (diagramParts.length > 0) {
            tl.to(
              diagramParts,
              {
                opacity: 1,
                duration: 0.55,
                stagger: 0.09,
                ease: 'power2.out',
              },
              0.34,
            );
          }
        });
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
      className="relative z-10 -mt-[100svh] w-full bg-[#F7F1E7] pb-20 text-[#302119] lg:pb-28"
    >
      <InteractiveWorkBackdrop sectionRef={sectionRef} />

      <div className="relative z-10">
        {/* 100svh intro aligns 1:1 with HeroSection's bright circular portal handoff */}
        <div
          ref={introWrapRef}
          className="flex min-h-[100svh] flex-col justify-center px-5 py-24 sm:px-8 lg:px-14"
        >
          <WorkThresholdContent animated />
        </div>

        {/* Alternating Editorial Project Showcases */}
        <div id="work-showcase" className="w-full scroll-mt-24">
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
