'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';

export default function AboutHero() {
  return (
    <section
      id="about-hero"
      aria-label="About Siyara Innovations"
      className="relative pt-32 pb-20 lg:pt-36 lg:pb-28 bg-[#042119] text-[#F3EFE4] border-b border-white/10 overflow-hidden"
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

      {/* Soft volumetric emerald glow on the right */}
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
            <div className="mb-5">
              <div className="font-roboto text-[11px] font-semibold tracking-[0.2em] text-[#DFC17B] uppercase">
                ABOUT SIYARA INNOVATIONS · JAIPUR, INDIA
              </div>
              <div className="font-roboto text-[10px] tracking-[0.24em] text-[#8FA89C] uppercase mt-1.5">
                26.9124° N, 75.7873° E
              </div>
            </div>

            <h1 className="font-roboto text-4xl sm:text-5xl lg:text-[4rem] font-medium text-[#FFFFFF] leading-[1.06] tracking-tight mb-6">
              We build fast websites and SEO that bring{' '}
              <span className="font-lora italic font-normal text-[#DFC17B]">
                real enquiries.
              </span>
            </h1>

            <p className="font-roboto text-sm sm:text-base lg:text-[17px] text-[#C5D2CE] font-normal leading-relaxed max-w-xl mb-8">
              Custom Next.js websites, SEO, content marketing, and social media management built
              under one roof to bring in real enquiries.
            </p>

            {/* CTA Pair */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto mb-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#DFC17B] hover:bg-[#E7CE93] text-[#042119] font-roboto text-xs sm:text-sm font-bold tracking-[0.04em] transition-all duration-200 shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC17B]"
              >
                <span>Book a Call</span>
                <ArrowRight className="w-4 h-4 stroke-[2.2]" />
              </Link>

              <a
                href="#selected-work"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#062C22]/75 hover:bg-[#09382C] border border-white/20 hover:border-[#DFC17B]/50 text-[#F3EFE4] font-roboto text-xs sm:text-sm font-medium tracking-[0.04em] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC17B]"
              >
                <span>See Our Work</span>
                <ArrowDown className="w-4 h-4 stroke-[2]" />
              </a>
            </div>

            {/* Baseline Metadata */}
            <p className="font-roboto text-xs text-[#9BB0A5] tracking-wide">
              Studio in Jaipur &nbsp;·&nbsp; Global Delivery &nbsp;·&nbsp; 50+ Systems Shipped
              &nbsp;·&nbsp; 99/100 Core Web Vitals
            </p>
          </div>

          {/* RIGHT COLUMN (6 cols): Minimalist Workspace Photography (No people) */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] sm:aspect-[5/4] rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-[#062C22]">
              <Image
                src="/images/about-story-workspace.webp"
                alt="Sunlit architectural desk and studio workspace at Siyara Innovations in Jaipur"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#042119]/65 via-transparent to-[#042119]/25 pointer-events-none" />

              {/* Top Pill */}
              <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#042119]/85 border border-[#DFC17B]/35 backdrop-blur-md shadow-lg">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DFC17B] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DFC17B]" />
                </span>
                <span className="font-roboto text-[10px] font-semibold tracking-[0.14em] text-[#DFC17B] uppercase">
                  Jaipur Studio · Global Delivery
                </span>
              </div>

              {/* Middle-Left Badge */}
              <div className="hidden sm:flex absolute bottom-16 left-4 z-10 px-3.5 py-2 rounded-xl bg-[#042119]/85 border border-white/15 backdrop-blur-md shadow-xl items-center gap-2">
                <span className="font-roboto text-sm font-bold text-[#DFC17B]">50+</span>
                <span className="font-roboto text-xs text-[#F3EFE4]">Systems Shipped</span>
              </div>

              {/* Bottom-Right Badge */}
              <div className="absolute bottom-4 right-4 z-10 px-3.5 py-2 rounded-xl bg-[#042119]/90 border border-white/15 backdrop-blur-md shadow-xl flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#19A878]" aria-hidden="true" />
                <span className="font-roboto text-xs font-semibold text-[#F3EFE4]">
                  99/100 Core Web Vitals
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
