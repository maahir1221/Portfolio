'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ProjectShowcaseItem } from '@/data/portfolio';
import { useLiquidGlass } from '@/components/LiquidGlassSurface';
import { ProjectVisualStage } from '@/components/StackingProjectCard';

interface AboutEditorialProjectProps {
  project: ProjectShowcaseItem;
  className?: string;
  aspectClass?: string;
  featured?: boolean;
  cardDelayMs?: number;
  screenDelayMs?: number;
  textDelayMs?: number;
  entryX?: string;
  entryY?: string;
}

/**
 * Interactive Liquid Glass project showcase reference inside Chapter 04 (Creation).
 * Coordinates card entrance, solid `.liquid-glass-screen` wipe + internal image parallax,
 * staggered editorial metadata arrival, directional arrow travel, and hover glass sheen.
 */
function AboutEditorialProjectCard({
  project,
  className = '',
  aspectClass = 'aspect-[16/10]',
  featured = false,
  cardDelayMs = 0,
  screenDelayMs = 110,
  textDelayMs = 240,
  entryX = '0px',
  entryY = '34px',
}: AboutEditorialProjectProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);

  useLiquidGlass(cardRef, {
    refract: true,
    interactive: true,
    haloSize: featured ? 205 : 170,
    maxMapEdge: 720,
    config: {
      blurRadius: 0.7,
      edgeIntensity: 0.02,
      rimIntensity: 0.036,
      cornerBoost: 0.068,
      rippleEffect: 0.12,
      warp: false,
    },
  });

  const isDarkStage = project.coverVariant !== 'campusbus';

  return (
    <Link
      ref={cardRef}
      href={project.href}
      style={
        {
          '--d': `${cardDelayMs}ms`,
          '--rx': entryX,
          '--ry': entryY,
          '--rs0': 0.985,
          '--rdur': '860ms',
        } as React.CSSProperties
      }
      aria-label={`${project.number} ${project.title} — ${project.subtitle}. View project case study.`}
      className={`about-reveal-item about-glass-interactive liquid-glass-card liquid-glass-halo group block w-full overflow-hidden p-3 sm:p-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C46D4E] ${className}`.trim()}
    >
      {/* Lightweight transform-only hover specular sweep */}
      <span aria-hidden="true" className="about-glass-sheen" />

      <div
        className={`flex flex-col gap-5 ${
          featured ? 'lg:grid lg:grid-cols-12 lg:items-center lg:gap-7' : ''
        }`}
      >
        {/* Solid, opaque project display cleanly inset inside the clear glass enclosure */}
        <div
          style={{ '--sd': `${screenDelayMs}ms` } as React.CSSProperties}
          className={`about-project-screen-reveal liquid-glass-screen overflow-hidden rounded-[18px] sm:rounded-[20px] ${aspectClass} ${
            featured ? 'lg:col-span-7' : 'w-full'
          } ${isDarkStage ? 'bg-[#18252D]' : 'bg-[#F7F1E7]'}`}
        >
          {/* Subtle inner depth parallax inside solid enclosure (desktop scrub) */}
          <div
            data-project-stage-parallax
            className="about-project-stage-inner h-full w-full"
          >
            <div className="about-project-stage-zoom h-full w-full">
              <ProjectVisualStage project={project} className="h-full w-full" />
            </div>
          </div>
        </div>

        {/* Coordinated separate text column arrival after visual stage */}
        <div
          style={{ '--td': `${textDelayMs}ms` } as React.CSSProperties}
          className={`about-project-copy-reveal ${
            featured ? 'px-1.5 pb-1.5 lg:col-span-5 lg:px-2 lg:py-3' : 'px-1.5 pb-1.5'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C46D4E]">
              {project.number} · {project.category}
            </span>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#18252D]/14 bg-[#FFFFFF]/70 text-[#18252D] transition-all duration-300 ease-[cubic-bezier(0.14,1,0.26,1)] group-hover:scale-110 group-hover:border-[#18252D] group-hover:bg-[#18252D] group-hover:text-[#F7F1E7]">
              <ArrowUpRight
                size={14}
                strokeWidth={2}
                className="transition-transform duration-300 ease-[cubic-bezier(0.14,1,0.26,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </div>

          <h4 className="font-editorial mt-3 text-3xl font-semibold tracking-[-0.02em] text-[#18252D] sm:text-4xl">
            {project.title}
          </h4>

          <p className="mt-1 text-sm font-semibold text-[#293A43]">{project.subtitle}</p>

          <p className="mt-3 text-sm leading-[1.68] text-[#293A43]/85">
            {project.description}
          </p>

          {(project.status || project.achievement) && (
            <div className="mt-4 flex flex-wrap gap-2">
              {project.status && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#18252D]/12 bg-[#FFFFFF]/65 px-3 py-1 text-[11px] font-medium text-[#18252D]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#789B9A]" aria-hidden="true" />
                  {project.status}
                </span>
              )}
              {project.achievement && (
                <span className="inline-flex items-center rounded-full border border-[#C46D4E]/22 bg-[#FFFFFF]/65 px-3 py-1 text-[11px] font-semibold text-[#C46D4E]">
                  {project.achievement}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

interface AboutProjectReferencesProps {
  projects: readonly ProjectShowcaseItem[];
}

/**
 * Asymmetric editorial composition for Chapter 04 (Creation), showcasing
 * SURAKSHIT, CYBERTRACE, and CAMPUSBUS linking to /work/[slug] with distinct
 * coordinated entrances.
 */
export function AboutProjectReferences({ projects }: AboutProjectReferencesProps) {
  const surakshit = projects.find((p) => p.id === 'surakshit') ?? projects[0];
  const cybertrace = projects.find((p) => p.id === 'cybertrace') ?? projects[1];
  const campusbus = projects.find((p) => p.id === 'campusbus') ?? projects[2];

  return (
    <div className="mt-14 space-y-10 lg:mt-20 lg:space-y-14">
      {/* Row 1: Featured SURAKSHIT spread rising cleanly */}
      {surakshit && (
        <div data-reveal-group="project-surakshit">
          <AboutEditorialProjectCard
            project={surakshit}
            featured
            aspectClass="aspect-[16/10]"
            cardDelayMs={20}
            screenDelayMs={110}
            textDelayMs={250}
            entryY="38px"
          />
        </div>
      )}

      {/* Row 2: Staggered asymmetric duo — CYBERTRACE from left-up, CAMPUSBUS delayed right-up */}
      <div
        data-reveal-group="projects-secondary"
        className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10"
      >
        {cybertrace && (
          <div className="lg:col-span-6">
            <AboutEditorialProjectCard
              project={cybertrace}
              aspectClass="aspect-[16/10]"
              cardDelayMs={40}
              screenDelayMs={140}
              textDelayMs={280}
              entryX="-18px"
              entryY="36px"
            />
          </div>
        )}

        {campusbus && (
          <div className="lg:col-span-5 lg:col-start-8 lg:mt-16">
            <AboutEditorialProjectCard
              project={campusbus}
              aspectClass="aspect-[4/3]"
              cardDelayMs={180}
              screenDelayMs={280}
              textDelayMs={420}
              entryX="18px"
              entryY="44px"
            />
          </div>
        )}
      </div>
    </div>
  );
}
