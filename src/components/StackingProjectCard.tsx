'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ProjectShowcaseItem } from '@/data/portfolio';
import { useLiquidGlass } from '@/components/LiquidGlassSurface';

interface ProjectVisualStageProps {
  project: ProjectShowcaseItem;
  className?: string;
}

/**
 * Shared project visual artwork layer used both inside stacking cards
 * and on the /work/[slug] project detail hero. Supports real project
 * screenshots when supplied via `project.image`, or art-directed bespoke
 * architectural canvases without fabricating screenshots.
 */
export function ProjectVisualStage({ project, className = '' }: ProjectVisualStageProps) {
  const isPositioned = /\b(absolute|fixed|sticky|relative)\b/.test(className);
  const rootClasses = `${isPositioned ? '' : 'relative h-full w-full '}overflow-hidden ${className}`.trim();

  if (project.image) {
    return (
      <div className={rootClasses}>
        <img
          src={project.image.src}
          alt={project.image.alt}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
        />
      </div>
    );
  }

  const isSurakshit = project.coverVariant === 'surakshit';
  const isCybertrace = project.coverVariant === 'cybertrace';
  const isCampusBus = project.coverVariant === 'campusbus';

  return (
    <div
      aria-hidden="true"
      className={rootClasses}
    >
      <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
        {isSurakshit && (
          <div
            className="relative h-full w-full"
            style={{
              background:
                'linear-gradient(135deg, #18252D 0%, #24353F 54%, #131E25 100%)',
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(36rem 24rem at 72% 46%, rgba(120, 155, 154, 0.28), transparent 66%), radial-gradient(28rem 20rem at 24% 82%, rgba(217, 154, 145, 0.18), transparent 68%)',
              }}
            />
            <svg
              viewBox="0 0 1100 540"
              fill="none"
              className="relative h-full w-full"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <radialGradient id="surakshit-radar-cone" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#789B9A" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#789B9A" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Geospatial graticule */}
              <g stroke="rgba(158, 173, 177, 0.14)" strokeWidth="1">
                <line x1="160" y1="0" x2="160" y2="540" />
                <line x1="340" y1="0" x2="340" y2="540" />
                <line x1="520" y1="0" x2="520" y2="540" />
                <line x1="700" y1="0" x2="700" y2="540" />
                <line x1="880" y1="0" x2="880" y2="540" />
                <line x1="0" y1="135" x2="1100" y2="135" />
                <line x1="0" y1="270" x2="1100" y2="270" />
                <line x1="0" y1="405" x2="1100" y2="405" />
              </g>

              {/* Topographic hazard contour arcs */}
              <g stroke="rgba(247, 241, 231, 0.16)" strokeWidth="1.25">
                <path d="M 420 490 C 520 390, 560 220, 740 160 C 890 110, 990 155, 1080 110" />
                <path d="M 480 515 C 580 420, 620 265, 775 208 C 910 158, 1010 198, 1095 160" strokeDasharray="5 7" />
              </g>

              {/* Concentric geospatial scan rings */}
              <circle cx="760" cy="255" r="225" stroke="rgba(158, 173, 177, 0.22)" strokeWidth="1.2" />
              <circle cx="760" cy="255" r="165" stroke="rgba(120, 155, 154, 0.48)" strokeWidth="1.25" strokeDasharray="6 7" />
              <circle cx="760" cy="255" r="108" stroke="rgba(217, 154, 145, 0.56)" strokeWidth="1.5" />
              <circle cx="760" cy="255" r="54" stroke="rgba(232, 214, 185, 0.72)" strokeWidth="1.5" />

              {/* Crosshair */}
              <line x1="510" y1="255" x2="1010" y2="255" stroke="rgba(247, 241, 231, 0.16)" strokeWidth="1" />
              <line x1="760" y1="18" x2="760" y2="492" stroke="rgba(247, 241, 231, 0.16)" strokeWidth="1" />

              {/* Static radar sector highlight */}
              <path d="M 760 255 L 760 30 A 225 225 0 0 1 955 142 Z" fill="url(#surakshit-radar-cone)" />
              <line x1="760" y1="255" x2="955" y2="142" stroke="#789B9A" strokeOpacity="0.82" strokeWidth="1.75" />

              {/* Hazard & relocation nodes */}
              <circle cx="760" cy="255" r="9" fill="#D99A91" />
              <circle cx="760" cy="255" r="20" stroke="#D99A91" strokeOpacity="0.48" strokeWidth="1.5" />
              <circle cx="852" cy="172" r="6" fill="#789B9A" />
              <circle cx="655" cy="318" r="6" fill="#E8D6B9" />
              <circle cx="888" cy="342" r="5.5" fill="#D99A91" />

              {/* Top-right subtle geospatial tag */}
              <text
                x="920"
                y="62"
                textAnchor="end"
                fill="rgba(247, 241, 231, 0.55)"
                fontSize="11"
                letterSpacing="2.2"
                fontFamily="var(--font-sans)"
              >
                GEOSPATIAL ML PROTOTYPE
              </text>
            </svg>
          </div>
        )}

        {isCybertrace && (
          <div
            className="relative h-full w-full"
            style={{
              background:
                'linear-gradient(140deg, #293A43 0%, #18252D 100%)',
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(34rem 24rem at 28% 36%, rgba(158, 173, 177, 0.24), transparent 66%), radial-gradient(30rem 22rem at 82% 76%, rgba(120, 155, 154, 0.22), transparent 68%)',
              }}
            />
            <svg
              viewBox="0 0 1100 540"
              fill="none"
              className="relative h-full w-full"
              preserveAspectRatio="xMidYMid slice"
            >
              {/* Structured cybersecurity editorial wireframe */}
              <g stroke="rgba(158, 173, 177, 0.18)" strokeWidth="1">
                <rect x="64" y="42" width="972" height="456" rx="18" />
                <rect x="96" y="74" width="908" height="392" rx="12" strokeDasharray="4 7" />
                <line x1="64" y1="168" x2="1036" y2="168" />
                <line x1="64" y1="364" x2="1036" y2="364" />
                <line x1="368" y1="42" x2="368" y2="498" />
                <line x1="762" y1="42" x2="762" y2="498" />
              </g>

              {/* Restrained editorial header framing lines */}
              <g stroke="rgba(247, 241, 231, 0.22)" strokeWidth="1">
                <line x1="96" y1="112" x2="220" y2="112" />
                <line x1="242" y1="112" x2="310" y2="112" strokeOpacity="0.5" />
                <line x1="326" y1="112" x2="378" y2="112" strokeOpacity="0.35" />
              </g>

              {/* Corner calibration brackets */}
              <g stroke="#9EADB1" strokeOpacity="0.78" strokeWidth="1.75">
                <path d="M 64 82 V 42 H 104" />
                <path d="M 996 42 H 1036 V 82" />
                <path d="M 64 458 V 498 H 104" />
                <path d="M 996 498 H 1036 V 458" />
              </g>

              {/* Structured interface connection line */}
              <path
                d="M 368 168 H 762 V 364"
                stroke="#D99A91"
                strokeOpacity="0.72"
                strokeWidth="1.75"
              />
              <circle cx="368" cy="168" r="6" fill="#789B9A" />
              <circle cx="762" cy="168" r="7" fill="#D99A91" />
              <circle cx="762" cy="364" r="6" fill="#F7F1E7" />

              <text
                x="910"
                y="116"
                textAnchor="end"
                fill="rgba(247, 241, 231, 0.56)"
                fontSize="11"
                letterSpacing="2.2"
                fontFamily="var(--font-sans)"
              >
                CYBERSECURITY WEB EXPERIENCE
              </text>
            </svg>
          </div>
        )}

        {isCampusBus && (
          <div
            className="relative h-full w-full"
            style={{
              background:
                'linear-gradient(135deg, #F7F1E7 0%, #EADAC1 100%)',
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(36rem 24rem at 74% 38%, rgba(120, 155, 154, 0.24), transparent 66%), radial-gradient(28rem 22rem at 22% 72%, rgba(217, 154, 145, 0.26), transparent 68%)',
              }}
            />
            <svg
              viewBox="0 0 1100 540"
              fill="none"
              className="relative h-full w-full"
              preserveAspectRatio="xMidYMid slice"
            >
              {/* Architectural coordinate grid */}
              <g stroke="rgba(24, 37, 45, 0.08)" strokeWidth="1">
                <line x1="180" y1="0" x2="180" y2="540" />
                <line x1="360" y1="0" x2="360" y2="540" />
                <line x1="540" y1="0" x2="540" y2="540" />
                <line x1="720" y1="0" x2="720" y2="540" />
                <line x1="900" y1="0" x2="900" y2="540" />
                <line x1="0" y1="135" x2="1100" y2="135" />
                <line x1="0" y1="270" x2="1100" y2="270" />
                <line x1="0" y1="405" x2="1100" y2="405" />
              </g>

              {/* Campus transit conceptual path */}
              <path
                d="M 120 375 C 295 375, 345 148, 552 148 C 725 148, 765 305, 978 205"
                stroke="rgba(24, 37, 45, 0.2)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M 120 375 C 295 375, 345 148, 552 148 C 725 148, 765 305, 978 205"
                stroke="#789B9A"
                strokeWidth="3"
                strokeDasharray="16 24"
                strokeLinecap="round"
              />

              {/* Commuter stop nodes */}
              <circle cx="120" cy="375" r="16" stroke="#789B9A" strokeOpacity="0.6" strokeWidth="1.5" />
              <circle cx="120" cy="375" r="7" fill="#789B9A" />

              <circle cx="348" cy="242" r="13" stroke="#18252D" strokeOpacity="0.34" strokeWidth="1.25" />
              <circle cx="348" cy="242" r="5.5" fill="#18252D" />

              <circle cx="552" cy="148" r="21" stroke="#D99A91" strokeOpacity="0.82" strokeWidth="1.75" />
              <circle cx="552" cy="148" r="8.5" fill="#D99A91" />

              <circle cx="772" cy="236" r="14" stroke="#789B9A" strokeOpacity="0.6" strokeWidth="1.25" />
              <circle cx="772" cy="236" r="6" fill="#789B9A" />

              <circle cx="978" cy="205" r="17" stroke="#18252D" strokeOpacity="0.45" strokeWidth="1.5" />
              <circle cx="978" cy="205" r="7" fill="#18252D" />

              <text
                x="920"
                y="62"
                textAnchor="end"
                fill="rgba(24, 37, 45, 0.56)"
                fontSize="11"
                letterSpacing="2.2"
                fontFamily="var(--font-sans)"
              >
                CONCEPT · IN DEVELOPMENT
              </text>
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

interface StackingProjectCardProps {
  project: ProjectShowcaseItem;
  cardRef: (el: HTMLAnchorElement | null) => void;
}

/**
 * Full-card clickable optical Liquid Glass project card (`refract: true` with
 * tuned edge refraction + multi-layer specular reflections).
 */
export function StackingProjectCard({ project, cardRef }: StackingProjectCardProps) {
  const glassLinkRef = useRef<HTMLAnchorElement>(null);

  useLiquidGlass(glassLinkRef, {
    refract: true,
    interactive: true,
    haloSize: 195,
    maxMapEdge: 720,
    config: {
      blurRadius: 0.7,
      edgeIntensity: 0.02,
      rimIntensity: 0.036,
      edgeDistance: 0.24,
      rimDistance: 0.9,
      cornerBoost: 0.068,
      rippleEffect: 0.12,
      warp: false,
    },
  });

  const isDarkStage = project.coverVariant !== 'campusbus';

  return (
    <Link
      ref={(node) => {
        glassLinkRef.current = node;
        cardRef(node);
      }}
      href={project.href}
      aria-label={`${project.number} ${project.title} — ${project.subtitle} (${project.category}). Open project details.`}
      className="liquid-glass-card liquid-glass-halo group relative flex h-[var(--card-h)] w-full origin-top flex-col gap-2.5 overflow-hidden p-3.5 sm:gap-3 sm:p-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C46D4E]"
    >
      {/* Top Optical Glass Header Lip — crisp readable badges inside crystal-clear glass bezel */}
      <div className="relative z-20 flex h-10 shrink-0 items-center justify-between gap-3 px-1">
        <div className="inline-flex min-w-0 items-center gap-2.5 rounded-full border border-[#FFFFFF]/80 bg-[#F7F1E7]/78 px-3.5 py-1.5 shadow-[0_2px_10px_rgba(24,37,45,0.08)] sm:gap-3">
          <span className="font-display text-xs font-extrabold tracking-[0.04em] text-[#C46D4E] sm:text-sm">
            {project.number}
          </span>
          <span className="font-display truncate text-xs font-extrabold uppercase tracking-[0.04em] text-[#18252D] sm:text-sm">
            {project.title}
          </span>
          <span className="hidden truncate text-xs font-medium text-[#293A43]/85 md:inline">
            · {project.category}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {project.status && (
            <span className="hidden rounded-full border border-[#FFFFFF]/80 bg-[#F7F1E7]/78 px-3 py-1.5 text-[11px] font-semibold tracking-[0.02em] text-[#18252D] shadow-[0_2px_10px_rgba(24,37,45,0.08)] sm:inline-flex">
              {project.status}
            </span>
          )}
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#FFFFFF]/80 bg-[#F7F1E7]/82 text-[#18252D] shadow-[0_2px_10px_rgba(24,37,45,0.08)] transition-all duration-300 group-hover:border-[#18252D] group-hover:bg-[#18252D] group-hover:text-[#F7F1E7]">
            <ArrowUpRight
              size={14}
              strokeWidth={2}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>

      {/* Solid Embedded Project Display seated cleanly with deliberate padding inside the clear glass enclosure */}
      <div
        className={`liquid-glass-screen flex-1 overflow-hidden rounded-[18px] sm:rounded-[20px] ${
          isDarkStage ? 'bg-[#18252D]' : 'bg-[#F7F1E7]'
        }`}
      >
        <ProjectVisualStage project={project} className="absolute inset-0" />

        {/* Subtle directional contrast scrim so typography reads crisply */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: isDarkStage
              ? 'linear-gradient(180deg, rgba(24, 37, 45, 0.06) 0%, rgba(24, 37, 45, 0.2) 50%, rgba(24, 37, 45, 0.82) 100%)'
              : 'linear-gradient(180deg, rgba(247, 241, 231, 0) 35%, rgba(247, 241, 231, 0.78) 100%)',
          }}
        />

        {/* Editorial Title + Category Lockup overlaid cleanly at bottom */}
        <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p
                className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                  isDarkStage ? 'text-[#9EADB1]' : 'text-[#293A43]/80'
                }`}
              >
                {project.category}
              </p>
              <h3
                className={`font-display mt-2 text-[clamp(2.25rem,4.5vw,4.35rem)] font-extrabold leading-[0.94] tracking-[-0.03em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 ${
                  isDarkStage ? 'text-[#F7F1E7]' : 'text-[#18252D]'
                }`}
              >
                {project.title}
              </h3>
              <p
                className={`mt-2 text-sm font-medium sm:text-base ${
                  isDarkStage ? 'text-[#E8D6B9]/90' : 'text-[#293A43]'
                }`}
              >
                {project.subtitle}
              </p>
              {project.achievement && (
                <p className="mt-2.5 text-xs font-semibold tracking-[0.03em] text-[#D99A91] sm:text-sm">
                  {project.achievement}
                </p>
              )}
            </div>

            <span
              className={`inline-flex w-fit items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-transform duration-300 group-hover:translate-x-1 ${
                isDarkStage ? 'text-[#F7F1E7]/85' : 'text-[#18252D]/85'
              }`}
            >
              <span>View Project</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
