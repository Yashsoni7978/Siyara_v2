'use client';

import React from 'react';
import Link from 'next/link';

const STEPS = [
  {
    id: '01',
    title: 'Brief',
    description: 'Review your goals, current site, and enquiry targets.',
  },
  {
    id: '02',
    title: 'Strategy',
    description: 'Map pages, keywords, offers, and tracking upfront.',
  },
  {
    id: '03',
    title: 'Design',
    description: 'Clear layouts built around how buyers compare and enquire.',
  },
  {
    id: '04',
    title: 'Build',
    description: 'Clean Next.js code tested on real mobile devices.',
  },
  {
    id: '05',
    title: 'Launch',
    description: 'Redirects, Schema.org, and analytics verified live.',
  },
  {
    id: '06',
    title: 'Scale',
    description: 'Ongoing SEO, content, social media, and CRO.',
  },
];

export default function ServicesProcess() {
  return (
    <section
      id="process"
      aria-label="Our Process"
      className="relative py-20 lg:py-24 bg-[#F8F6F0] text-[#042119]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#B08D3E] uppercase mb-3">
            Our Process
          </div>
          <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[46px] font-medium text-[#042119] leading-[1.1] tracking-tight">
            How we take a project{' '}
            <span className="font-lora italic font-normal text-[#8C6A20]">
              from brief to launch.
            </span>
          </h2>
        </div>

        {/* 6-Step Horizontal Timeline */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-12">
          {STEPS.map((step) => (
            <div
              key={step.id}
              className="border-t border-[#042119]/15 pt-5 flex flex-col justify-between"
            >
              <div>
                <div className="font-roboto text-xs font-semibold tracking-[0.14em] text-[#B08D3E] mb-2">
                  {step.id}
                </div>
                <h3 className="font-roboto text-base font-semibold text-[#042119] mb-1.5">
                  {step.title}
                </h3>
                <p className="font-roboto text-xs text-[#42524C] leading-relaxed mb-3">
                  {step.description}
                </p>
              </div>

              <Link
                href="/contact"
                className="font-roboto text-[11px] font-semibold text-[#0B5A43] hover:text-[#042119] transition-colors inline-flex items-center gap-1"
              >
                <span>Details →</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
