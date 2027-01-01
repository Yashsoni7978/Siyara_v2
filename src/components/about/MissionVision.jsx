'use client';

import React from 'react';
import Image from 'next/image';

const PHILOSOPHY_ROWS = [
  {
    title: 'How we think',
    description:
      'A website should pay for itself. If it does not help a buyer trust you and reach out, it is not finished.',
  },
  {
    title: 'Where we are headed',
    description:
      'Becoming the go-to technical and growth partner for service businesses that outgrow basic templates.',
  },
  {
    title: 'Our promise',
    description:
      'Clear timelines, honest pricing, clean code, and straight answers if something is not worth spending money on.',
  },
];

const MILESTONES = [
  {
    id: '01 /',
    title: 'Started in Jaipur',
    body: "Built in Jaipur's tech community and registered under Udyam / MSME in 2026.",
  },
  {
    id: '02 /',
    title: 'Beyond just websites',
    body: 'Expanded into technical SEO, AI search (GEO), content creation, social media management & optimization, and custom CRM automation.',
  },
  {
    id: '03 /',
    title: 'Local and global',
    body: 'Structured for smooth remote delivery with founders in India, the Middle East, Europe, and North America.',
  },
];

export default function MissionVision() {
  return (
    <section
      id="roots"
      aria-label="Jaipur Roots and Milestones"
      className="relative py-20 lg:py-28 bg-[#042119] text-[#F3EFE4] border-y border-white/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column (5 cols): Sandstone Jaipur Architecture Photo */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-[#062C22]">
              <Image
                src="/images/about/jaipur-sandstone-architecture.webp"
                alt="Contemporary Jaipur sandstone architecture with warm natural geometric shadows"
                fill
                sizes="(max-width: 768px) 100vw, 520px"
                className="object-cover object-center"
              />
            </div>
            <p className="font-roboto text-xs text-[#9BB0A5] tracking-wide mt-3.5">
              Headquartered in Jaipur · Working with clients across India, UAE, UK &amp; USA
            </p>
          </div>

          {/* Right Column (7 cols): Philosophy */}
          <div className="lg:col-span-7">
            <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#DFC17B] uppercase mb-3">
              Roots &amp; Direction
            </div>
            <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#FFFFFF] leading-[1.1] tracking-tight mb-8">
              Built in Jaipur.{' '}
              <span className="font-lora italic font-normal text-[#DFC17B]">
                Working everywhere.
              </span>
            </h2>

            <div className="divide-y divide-white/12 border-y border-white/12">
              {PHILOSOPHY_ROWS.map((row) => (
                <div
                  key={row.title}
                  className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8"
                >
                  <h3 className="font-roboto text-base sm:text-lg font-semibold text-[#DFC17B] sm:w-44 shrink-0">
                    {row.title}
                  </h3>
                  <p className="font-roboto text-sm text-[#D5E0DA] leading-relaxed">
                    {row.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3-Column Milestones Row */}
        <div className="mt-14 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {MILESTONES.map((item) => (
            <div key={item.id}>
              <div className="font-roboto text-xs font-semibold tracking-[0.14em] text-[#DFC17B] mb-2">
                {item.id}
              </div>
              <h3 className="font-roboto text-base sm:text-lg font-semibold text-white mb-2">
                {item.title}
              </h3>
              <p className="font-roboto text-xs sm:text-sm text-[#C5D2CE] leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
