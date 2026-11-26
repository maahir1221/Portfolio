import React from 'react';

interface MonogramProps {
  className?: string;
}

/**
 * Editorial monogram for Maahir Bhavsar: crisp geometric 'M' paired
 * with a warm terracotta accent dot, echoing the reference's minimal corner mark.
 */
export function Monogram({ className = '' }: MonogramProps) {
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
        fill="#F5EBDD"
      />
      <circle cx="31.5" cy="21.5" r="3" fill="#E38C70" />
    </svg>
  );
}
