'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const FAQS = [
  {
    q: 'How do your design and engineering sprints work?',
    a: 'We start with a clear scope and site map, then design and code in Next.js week by week. You review live staging links at each step instead of waiting months for a big reveal.',
  },
  {
    q: 'Who will I actually be communicating with?',
    a: 'You talk directly with the people designing, coding, and setting up SEO for your site. We do not use account managers to pass messages back and forth.',
  },
  {
    q: 'Can you migrate our existing website without losing rankings?',
    a: 'Yes. We map every existing URL, keep or improve your page titles and metadata, set up 1-to-1 permanent 301 redirects for any changed slugs, and check indexing in Google Search Console.',
  },
  {
    q: 'Do we own 100% of the repository and domain?',
    a: 'Yes. Your GitHub repository, Next.js source code, Vercel hosting, domain registrar, and analytics accounts stay in your name from day one.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div id="about-faq" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Left Column */}
      <div className="lg:col-span-4 lg:self-start relative z-10 text-[#042119]">
        <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#9A782D] uppercase mb-3">
          Common Questions
        </div>
        <h2 className="font-roboto text-3xl sm:text-4xl font-medium text-[#042119] leading-[1.12] tracking-tight mb-4">
          Answers before{' '}
          <span className="font-lora italic font-normal text-[#8C6A20]">we talk.</span>
        </h2>
        <p className="font-roboto text-sm text-[#35443E] leading-relaxed mb-5">
          Plain answers on how we work, how we protect your search rankings, and what you own.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 font-roboto text-xs sm:text-sm font-semibold text-[#042119] hover:text-[#0B5A43] transition-colors group"
        >
          <span>Contact our team</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Right Column: Minimalist 4-Item Transparent Accordion */}
      <div className="lg:col-span-8 border-b border-[#042119]/15">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={faq.q} className="border-t border-[#042119]/15 py-5">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
              >
                <span className="font-roboto text-sm sm:text-base font-semibold text-[#042119] group-hover:text-[#0B5A43] transition-colors">
                  {faq.q}
                </span>
                <span className="font-roboto text-lg font-medium text-[#8C6A20] shrink-0 leading-none">
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              {isOpen && (
                <p className="font-roboto text-xs sm:text-sm text-[#42524C] leading-relaxed pt-3 pr-6">
                  {faq.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
