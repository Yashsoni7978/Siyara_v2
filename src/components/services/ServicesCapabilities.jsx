'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const CAPABILITIES = [
  {
    num: '01 /',
    title: 'E-Commerce & D2C Stores',
    description: 'Fast Shopify and Next.js stores built for clean mobile checkout.',
    href: '/services/ecommerce-development-jaipur',
  },
  {
    num: '02 /',
    title: 'Google Business Profile & Local SEO',
    description: 'Map pack rankings and local visibility for city-based searches.',
    href: '/services/google-business-profile-jaipur',
  },
  {
    num: '03 /',
    title: 'Content Creation & Marketing',
    description: 'Short-form video, blogs, and landing copy that answer buyer questions.',
    href: '/insights',
  },
  {
    num: '04 /',
    title: 'Social Media Optimization (SMO)',
    description:
      'Profile structure, hooks, and search-friendly formatting across Instagram and LinkedIn.',
    href: '/services/social-media-marketing',
  },
  {
    num: '05 /',
    title: 'Website Redesign & Migration',
    description: 'Rebuilding slow sites onto Next.js without losing existing Google rankings.',
    href: '/services/website-redesign-jaipur',
  },
  {
    num: '06 /',
    title: 'Performance Marketing & Paid Ads',
    description: 'Targeted Meta and Google search campaigns tied directly to enquiry tracking.',
    href: '/services/performance-marketing-jaipur',
  },
];

export default function ServicesCapabilities() {
  return (
    <section
      id="capabilities"
      aria-label="Specialized Capabilities"
      className="relative py-20 lg:py-24 bg-[#042119] text-[#F3EFE4] border-y border-white/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#DFC17B] uppercase mb-3">
            Specialized Capabilities
          </div>
          <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[46px] font-medium text-[#FFFFFF] leading-[1.1] tracking-tight">
            Everything else your{' '}
            <span className="font-lora italic font-normal text-[#DFC17B]">
              growth system needs.
            </span>
          </h2>
        </div>

        {/* 2x3 Clickable Dark-Glass Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {CAPABILITIES.map((item) => (
            <Link
              key={item.num}
              href={item.href}
              className="group bg-[#062C22]/70 border border-white/10 hover:border-[#DFC17B]/40 rounded-xl p-6 flex flex-col justify-between transition-colors duration-200"
            >
              <div>
                <div className="font-roboto text-xs font-semibold tracking-[0.14em] text-[#DFC17B] mb-2">
                  {item.num}
                </div>
                <h3 className="font-roboto text-lg font-semibold text-white group-hover:text-[#DFC17B] transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="font-roboto text-xs sm:text-sm text-[#C5D2CE] leading-relaxed mb-5">
                  {item.description}
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 font-roboto text-xs font-semibold text-[#DFC17B] group-hover:text-white transition-colors">
                <span>View Capability</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
