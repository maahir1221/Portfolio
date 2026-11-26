import React from 'react';
import { ArrowDown } from 'lucide-react';

export function WorkThresholdContent() {
  return (
    <div className="mx-auto w-full max-w-[1699px]">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E38C70]">
        01 / Selected Work
      </p>
      <h2 className="font-display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4.4rem)] font-extrabold leading-[1.04] tracking-[-0.025em] text-[#F5EBDD]">
        Engineering intelligent systems &amp; crafted interfaces.
      </h2>
      <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#D9C3A5]/80 sm:text-base">
        Selected software engineering and AI/ML case studies will live here once the
        homepage choreography is approved.
      </p>
      <div className="mt-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#C7A77D]">
        <ArrowDown size={14} className="text-[#E38C70]" aria-hidden="true" />
        <span>Continue scrolling</span>
      </div>
    </div>
  );
}
