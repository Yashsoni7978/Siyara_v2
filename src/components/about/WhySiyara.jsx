'use client';

import React from 'react';

const STANDARDS = [
  {
    id: '01 /',
    title: 'Built from scratch',
    description:
      'We write clean Next.js code instead of stacking heavy themes and plugins that slow your site down.',
  },
  {
    id: '02 /',
    title: 'Search comes first',
    description:
      'Page structure, speed, schema, and local SEO are built in from day one, not patched on after launch.',
  },
  {
    id: '03 /',
    title: 'Direct communication',
    description:
      'You talk straight to the people designing and coding your project. No account managers relaying messages.',
  },
  {
    id: '04 /',
    title: 'You own everything',
    description:
      'Your domain, code repository, hosting, and analytics stay in your name. Zero lock-in.',
  },
];

export default function WhySiyara() {
  return (
    <section
      id="standards"
      aria-label="Four Principles"
      className="relative py-20 lg:py-24 bg-[#042119] text-[#F3EFE4] border-y border-white/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#DFC17B] uppercase mb-3">
            Our Standards
          </div>
          <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[46px] font-medium text-[#FFFFFF] leading-[1.1] tracking-tight">
            Four principles behind{' '}
            <span className="font-lora italic font-normal text-[#DFC17B]">every build.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {STANDARDS.map((item) => (
            <div
              key={item.id}
              className="border border-white/10 bg-[#062C22]/60 rounded-xl p-6 flex flex-col justify-between hover:border-[#DFC17B]/35 transition-colors duration-200"
            >
              <div>
                <div className="font-roboto text-xs font-semibold tracking-[0.14em] text-[#DFC17B] mb-3">
                  {item.id}
                </div>
                <h3 className="font-roboto text-lg font-semibold text-white mb-2.5">
                  {item.title}
                </h3>
                <p className="font-roboto text-xs sm:text-sm text-[#C5D2CE] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
