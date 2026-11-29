'use client';

import React, { useRef } from 'react';
import { MapPin } from 'lucide-react';
import { useLiquidGlass } from '@/components/LiquidGlassSurface';

interface AboutPortraitProps {
  src: string;
  alt: string;
  name: string;
  location: string;
}

/**
 * Natural, unboxed editorial portrait integration for Chapter 05 (Aspiration).
 * Combines a dramatic expanding arch clip-path reveal + counter-settling cutout zoom,
 * reactive scroll parallax between orbital background ring and cutout subject,
 * and a staggered Liquid Glass identity tag entrance.
 */
export function AboutPortrait({ src, alt, name, location }: AboutPortraitProps) {
  const badgeRef = useRef<HTMLDivElement>(null);

  // Decorative non-interactive identity marker (no cursor-proximity halo)
  useLiquidGlass(badgeRef, { refract: true, interactive: false, maxMapEdge: 480 });

  return (
    <div
      data-reveal-group="portrait"
      className="relative mx-auto w-full max-w-[440px] lg:mx-0 lg:ml-auto"
    >
      {/* Translucent Champagne Arch Backdrop & Fine Orbital Rings */}
      <div className="about-portrait-clip relative mx-auto aspect-[4/5] w-full overflow-hidden rounded-t-[240px] rounded-b-[28px]">
        <div
          aria-hidden="true"
          data-parallax="geo"
          data-parallax-range="16"
          className="about-ambient-loop about-breathe-soft about-gpu-layer absolute -inset-3"
          style={{
            background:
              'radial-gradient(28rem 26rem at 50% 42%, rgba(232, 214, 185, 0.9), rgba(217, 154, 145, 0.24) 58%, rgba(247, 241, 231, 0.25) 100%)',
          }}
        />

        <svg
          aria-hidden="true"
          data-parallax="geo"
          data-parallax-range="22"
          viewBox="0 0 400 500"
          fill="none"
          className="about-gpu-layer absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="200" cy="215" r="158" stroke="#18252D" strokeOpacity="0.11" strokeWidth="1" />
          <g className="about-ambient-loop about-orbit-slow" style={{ transformOrigin: '200px 215px' }}>
            <circle
              cx="200"
              cy="215"
              r="124"
              stroke="#C46D4E"
              strokeOpacity="0.3"
              strokeWidth="1.1"
              strokeDasharray="4 7"
            />
            <circle cx="324" cy="215" r="3" fill="#C46D4E" fillOpacity="0.65" />
          </g>
          <line x1="200" y1="24" x2="200" y2="476" stroke="#18252D" strokeOpacity="0.06" strokeWidth="1" />
        </svg>

        {/* Natural Portrait Cutout with Soft Lower Horizon Blend & Depth Parallax */}
        <div
          data-parallax="geo"
          data-parallax-range="12"
          className="about-gpu-layer absolute inset-x-0 bottom-0 top-[6%] flex items-end justify-center"
          style={{
            maskImage:
              'linear-gradient(to bottom, black 0%, black 80%, rgba(0,0,0,0.6) 92%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, black 0%, black 80%, rgba(0,0,0,0.6) 92%, transparent 100%)',
          }}
        >
          <img
            src={src}
            alt={alt}
            width={896}
            height={1194}
            loading="lazy"
            decoding="async"
            className="about-portrait-img max-h-full w-auto max-w-full object-contain object-bottom select-none"
            draggable={false}
          />
        </div>
      </div>

      {/* Subtle Floating Liquid Glass Identity Tag (staggered delayed arrival) */}
      <div
        ref={badgeRef}
        style={
          {
            '--d': '520ms',
            '--rx': '-18px',
            '--ry': '18px',
            '--rs0': 0.96,
            '--rdur': '760ms',
          } as React.CSSProperties
        }
        className="about-reveal-item about-glass-interactive liquid-glass liquid-glass--light mt-4 inline-flex items-center gap-3 rounded-full px-4 py-2 text-xs font-medium text-[#18252D] sm:absolute sm:-left-6 sm:bottom-8 sm:mt-0"
      >
        <span aria-hidden="true" className="about-glass-sheen" />
        <MapPin size={13} className="relative z-10 shrink-0 text-[#C46D4E]" aria-hidden="true" />
        <span className="relative z-10 font-semibold">{name}</span>
        <span className="relative z-10 text-[#18252D]/35">·</span>
        <span className="relative z-10 text-[#293A43]/85">{location}</span>
      </div>
    </div>
  );
}
