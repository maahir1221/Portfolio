import React from 'react';

interface MonogramProps {
  className?: string;
  tone?: 'dark' | 'light';
}

/**
 * Editorial monogram for Maahir Bhavsar: crisp geometric 'M' paired
 * with a warm terracotta accent dot, adapting ink contrast smoothly
 * between the dark espresso hero and bright warm ivory sections.
 */
export function Monogram({ className = '', tone = 'dark' }: MonogramProps) {
  const letterFill = tone === 'light' ? '#302119' : '#F5EBDD';
  const dotFill = tone === 'light' ? '#C46D4E' : '#E38C70';

  return (
    <svg
      viewBox="0 0 36 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 24V4H8.6L14.8 14.8L21 4H26.6V24H21.4V12.6L16.1 21.8H13.5L8.2 12.6V24H3Z"
        fill={letterFill}
        className="transition-colors duration-300"
      />
      <circle
        cx="31.5"
        cy="21.5"
        r="3"
        fill={dotFill}
        className="transition-colors duration-300"
      />
    </svg>
  );
}
