'use client';

import React from 'react';

const METRICS = [
  { value: '50+', label: 'Systems Shipped' },
  { value: '6×', label: 'Avg. Enquiry Lift' },
  { value: '98+', label: 'Speed Standard (Lighthouse)' },
  { value: '4', label: 'Regions Served (India · UAE · UK · USA)' },
];

export default function OurStory() {
  return (
    <section
      id="manifesto"
      aria-label="The Studio Manifesto"
      className="relative py-20 lg:py-24 bg-[#F8F6F0] text-[#042119]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#B08D3E] uppercase mb-3">
              How We Work
            </div>
            <h2 className="font-roboto text-2xl sm:text-3xl lg:text-[38px] font-medium text-[#042119] leading-[1.15] tracking-tight mb-5">
              We write every pixel and line of Next.js code in-house, with no templates and no
              junior handoffs.
            </h2>
            <p className="font-roboto text-sm sm:text-base text-[#42524C] leading-relaxed max-w-2xl">
              We skip the extra agency layers and focus on clean engineering. Every site is built
              from raw code, structured for Google and AI search, and measured by real calls and
              form enquiries.
            </p>
          </div>

          {/* Right Column (5 cols): 2x2 Hairline-Divided Metric Grid */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 border-t border-l border-[#042119]/10">
              {METRICS.map((item) => (
                <div
                  key={item.label}
                  className="p-6 sm:p-7 border-r border-b border-[#042119]/10 bg-white/60"
                >
                  <div className="font-roboto text-3xl sm:text-4xl font-semibold text-[#042119] tracking-tight leading-none mb-2">
                    {item.value}
                  </div>
                  <div className="font-roboto text-xs text-[#42524C] leading-snug">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
