'use client';

import React from 'react';
import { Check, X } from 'lucide-react';

const TYPICAL_AGENCIES = [
  'Senior pitch on the first call, then handed off to juniors',
  'Slow page builders that take 4+ seconds to load on mobile',
  'SEO treated as a separate monthly add-on after launch',
  'Confusing reports focused on impressions instead of calls',
  "Code and hosting locked inside the agency's account",
];

const SIYARA_APPROACH = [
  'Direct WhatsApp and call access to the people doing the work',
  'Fast Next.js sites built to score 95+ on mobile speed tests',
  'SEO, content marketing, SMM, and SMO planned together so your search and social channels actually feed each other',
  'Clear tracking for calls, WhatsApp clicks, and form enquiries',
  'Full ownership of your code, domain, and data from day one',
];

export default function AboutComparison() {
  return (
    <section
      id="difference"
      aria-label="How We Compare"
      className="relative py-20 lg:py-28 bg-[#F8F6F0] text-[#042119]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#B08D3E] uppercase mb-3">
            The Difference
          </div>
          <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[46px] font-medium text-[#042119] leading-[1.1] tracking-tight">
            What changes when you work{' '}
            <span className="font-lora italic font-normal text-[#8C6A20]">with us.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
          {/* Left Card: Typical Agencies */}
          <div className="bg-white border border-[#042119]/10 rounded-2xl p-7 sm:p-8 shadow-xs">
            <div className="font-roboto text-xs font-semibold tracking-[0.16em] text-[#6B7772] uppercase mb-6 pb-4 border-b border-[#042119]/10">
              What Most Businesses Deal With
            </div>

            <ul className="space-y-4">
              {TYPICAL_AGENCIES.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#F3EFE6] text-[#6B7772] flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-roboto text-sm text-[#35443E] leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Card: Siyara Innovations */}
          <div className="bg-[#042119] text-[#F8F6F0] border border-[#DFC17B]/30 rounded-2xl p-7 sm:p-8 shadow-xl">
            <div className="font-roboto text-xs font-semibold tracking-[0.16em] text-[#DFC17B] uppercase mb-6 pb-4 border-b border-white/10">
              How Siyara Works
            </div>

            <ul className="space-y-4">
              {SIYARA_APPROACH.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#DFC17B]/15 text-[#DFC17B] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-roboto text-sm text-[#E9EFEA] leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
