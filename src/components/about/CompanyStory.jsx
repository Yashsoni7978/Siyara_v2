'use client';

import React from 'react';
import Image from 'next/image';

const COMPANY_FACTS = [
  { label: 'Based in:', value: 'Jaipur, Rajasthan' },
  { label: 'Registered:', value: 'Udyam / MSME Certified (2026)' },
  { label: 'What we do:', value: 'Websites, SEO & AI Search, Content Marketing, SMM/SMO & Automation' },
];

export default function CompanyStory() {
  return (
    <section
      id="our-story"
      aria-label="Our Story"
      className="relative py-20 lg:py-28 bg-[#F8F6F0] text-[#042119] border-t border-[#042119]/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column (5 cols): Architectural workspace photo + 3-row company facts */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#042119]/10 bg-[#E9E2D3] shadow-md">
              <Image
                src="/images/about-conference-room.webp"
                alt="Siyara Innovations meeting and workspace room in Jaipur"
                fill
                sizes="(max-width: 768px) 100vw, 520px"
                className="object-cover object-center"
              />
            </div>

            <dl className="mt-6 divide-y divide-[#042119]/10 border-y border-[#042119]/10">
              {COMPANY_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="py-3.5 flex items-baseline justify-between gap-4 text-xs sm:text-sm"
                >
                  <dt className="font-roboto font-medium text-[#5A6762] shrink-0">{fact.label}</dt>
                  <dd className="font-roboto font-semibold text-[#042119] text-right">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column (7 cols): Our Story */}
          <div className="lg:col-span-7">
            <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#B08D3E] uppercase mb-3">
              Our Story
            </div>
            <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#042119] leading-[1.12] tracking-tight mb-6">
              Why we started{' '}
              <span className="font-lora italic font-normal text-[#8C6A20]">
                Siyara Innovations.
              </span>
            </h2>

            <div className="space-y-5 font-roboto text-sm sm:text-base text-[#35443E] leading-relaxed">
              <p>
                We started Siyara Innovations in Jaipur after seeing the same problem everywhere.
                Good local and global businesses were paying agencies for slow templates, waiting
                days for basic edits, and getting monthly SEO reports full of clicks that never
                turned into actual enquiries.
              </p>
              <p>
                Most agencies split web design, SEO, content creation, and social media across
                different teams that never talk to each other. Your Instagram says one thing, your
                website says another, and neither one is built to turn views into enquiries.
              </p>
              <p>
                We built Siyara to keep it all under one roof. Clean Next.js development, local and
                technical SEO, content marketing, social media management (SMM), social media
                optimization (SMO), and lead tracking all work together toward the same goal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
