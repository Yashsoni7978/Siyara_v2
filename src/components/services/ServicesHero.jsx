'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';

export default function ServicesHero() {
  return (
    <section
      id="services-hero"
      aria-label="Services Hero"
      className="relative pt-32 pb-24 lg:pt-36 lg:pb-28 bg-[#042119] text-[#F3EFE4] overflow-hidden"
    >
      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(223, 193, 123, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(223, 193, 123, 0.45) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Soft ambient emerald glow on the right */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 w-[660px] h-[660px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at center, rgba(25, 168, 120, 0.22) 0%, rgba(6, 44, 34, 0.12) 45%, transparent 72%)',
        }}
      />

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* LEFT COLUMN (6 cols) */}
          <div className="lg:col-span-6 flex flex-col items-start">
            {/* Eyebrow pill (no star/sparkle icons) */}
            <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#062C22]/90 border border-[#DFC17B]/30 mb-6">
              <span className="font-roboto text-[11px] font-semibold tracking-[0.18em] text-[#DFC17B] uppercase">
                Our Services · Siyara Innovations
              </span>
            </div>

            <h1 className="font-roboto text-4xl sm:text-5xl lg:text-[54px] font-medium text-[#FFFFFF] leading-[1.06] tracking-tight mb-5">
              Four services built to bring in{' '}
              <span className="font-lora italic font-normal text-[#DFC17B]">
                consistent enquiries.
              </span>
            </h1>

            <p className="font-roboto text-sm sm:text-base lg:text-[17px] text-[#C5D2CE] font-normal leading-relaxed max-w-xl mb-8">
              Custom Next.js websites, technical SEO, content marketing, social media management,
              and lead automation built under one roof.
            </p>

            {/* CTA Pair */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto mb-7">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#DFC17B] hover:bg-[#E7CE93] text-[#042119] font-roboto text-xs sm:text-sm font-bold tracking-[0.04em] transition-all duration-200 shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC17B]"
              >
                <span>Book a Discovery Call</span>
                <ArrowRight className="w-4 h-4 stroke-[2.2]" />
              </Link>

              <a
                href="#core-services"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#062C22]/85 hover:bg-[#09382C] border border-white/15 hover:border-[#DFC17B]/45 text-[#F3EFE4] font-roboto text-xs sm:text-sm font-medium tracking-[0.04em] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC17B]"
              >
                <span>Explore Services</span>
                <ArrowDown className="w-4 h-4 stroke-[2]" />
              </a>
            </div>

            {/* Inline Proof Line */}
            <p className="font-roboto text-xs text-[#9BB0A5] tracking-wide">
              Custom Next.js &nbsp;·&nbsp; Technical SEO &amp; AI Search &nbsp;·&nbsp; Content
              &amp; SMM &nbsp;·&nbsp; Automation
            </p>
          </div>

          {/* RIGHT COLUMN (6 cols): 2x2 Real-Photo Collage */}
          <div className="lg:col-span-6 relative">
            <div className="flex justify-end mb-3">
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#062C22]/95 border border-[#DFC17B]/35 font-roboto text-[10px] font-semibold tracking-[0.14em] text-[#DFC17B] uppercase shadow-lg">
                4 Core Services
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* 1. Website Design & Next.js */}
              <div className="relative aspect-[4/3] rounded-xl border border-white/15 shadow-2xl overflow-hidden bg-[#062C22]">
                <Image
                  src="/images/about-story-workspace.webp"
                  alt="Website Design and Next.js engineering workspace"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 280px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#042119]/90 via-[#042119]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                  <div>
                    <div className="font-roboto text-xs font-semibold text-white">
                      Website Design &amp; Next.js
                    </div>
                    <div className="font-roboto text-[10px] text-[#DFC17B] mt-0.5">
                      98+ Core Web Vitals
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. SEO & AI Search (GEO) with minimal SVG ranking curve */}
              <div className="relative aspect-[4/3] rounded-xl border border-white/15 shadow-2xl overflow-hidden bg-[#062C22]">
                <Image
                  src="/images/blog/website-project-scope-planning.webp"
                  alt="SEO and AI Search strategy planning"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 280px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#042119]/90 via-[#042119]/25 to-transparent" />
                <div className="absolute top-2.5 right-2.5 px-2.5 py-1.5 rounded-lg bg-[#042119]/85 border border-white/15 backdrop-blur-md">
                  <svg viewBox="0 0 64 24" className="w-12 h-5" aria-hidden="true">
                    <path
                      d="M 2 20 C 18 19, 28 13, 40 12 C 50 11, 56 5, 62 2"
                      fill="none"
                      stroke="#19A878"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <circle cx="62" cy="2" r="2.5" fill="#DFC17B" />
                  </svg>
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="font-roboto text-xs font-semibold text-white">
                    SEO &amp; AI Search (GEO)
                  </div>
                  <div className="font-roboto text-[10px] text-[#DFC17B] mt-0.5">
                    Search &amp; Map Visibility
                  </div>
                </div>
              </div>

              {/* 3. Content & Social Media */}
              <div className="relative aspect-[4/3] rounded-xl border border-white/15 shadow-2xl overflow-hidden bg-[#062C22]">
                <Image
                  src="/images/services/service-content-studio-photo.webp"
                  alt="Content creation and social media marketing production"
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#042119]/90 via-[#042119]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="font-roboto text-xs font-semibold text-white">
                    Content &amp; Social Media
                  </div>
                  <div className="font-roboto text-[10px] text-[#DFC17B] mt-0.5">
                    +140% Organic Reach
                  </div>
                </div>
              </div>

              {/* 4. AI Automation & Custom CRM */}
              <div className="relative aspect-[4/3] rounded-xl border border-white/15 shadow-2xl overflow-hidden bg-[#062C22]">
                <Image
                  src="/images/services/service-automation-crm-photo.webp"
                  alt="AI automation and custom CRM workflow setup"
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#042119]/90 via-[#042119]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="font-roboto text-xs font-semibold text-white">
                    AI Automation &amp; Custom CRM
                  </div>
                  <div className="font-roboto text-[10px] text-[#DFC17B] mt-0.5">
                    5.2× Lead Response
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gentle convex bottom curve transitioning into warm ivory (#F8F6F0) */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none"
      >
        <svg
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className="w-full h-8 sm:h-12 lg:h-14 block"
        >
          <path d="M0,56 L0,20 Q720,64 1440,20 L1440,56 Z" fill="#F8F6F0" />
        </svg>
      </div>
    </section>
  );
}
