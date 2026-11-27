'use client';

import React from 'react';

interface GlassNameTypographyProps {
  firstName: string;
  lastName: string;
  fullName: string;
  firstWordRef: React.RefObject<HTMLSpanElement | null>;
  lastWordRef: React.RefObject<HTMLSpanElement | null>;
}

/**
 * Oversized hero name typography in solid warm champagne/beige (#D9C3A5)
 * with subtle dimensional shadow and independent first/last word wrappers
 * for entrance & scroll choreography.
 */
export function GlassNameTypography({
  firstName,
  lastName,
  fullName,
  firstWordRef,
  lastWordRef,
}: GlassNameTypographyProps) {
  const renderWord = (word: string, kind: 'first' | 'last') =>
    word.split('').map((char, idx) => (
      <span
        key={`${kind}-${idx}`}
        data-letter={kind}
        className="solid-name-letter inline-block will-change-transform"
      >
        {char}
      </span>
    ));

  return (
    <p
      aria-label={fullName}
      className="font-display flex select-none items-baseline justify-center whitespace-nowrap text-center text-[clamp(1.45rem,6.65vw,3.5rem)] sm:text-[clamp(2.6rem,8.2vw,5.8rem)] lg:text-[clamp(3.2rem,9.1vw,10.1rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.025em] text-[#D9C3A5]"
    >
      <span ref={firstWordRef} className="inline-flex will-change-transform">
        {renderWord(firstName, 'first')}
      </span>
      <span className="inline-block w-[0.26em]" aria-hidden="true" />
      <span ref={lastWordRef} className="inline-flex will-change-transform">
        {renderWord(lastName, 'last')}
      </span>
    </p>
  );
}
