'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

const ENGAGEMENT_CARDS = [
  {
    id: '01 / ONE-TIME BUILD',
    title: 'Website or Redesign Sprint',
    summary:
      'For businesses that need a fast Next.js website, clean redesign, or CRM setup with a clear start and launch date.',
    bullets: [
      'Fixed scope & timeline',
      'Full source code ownership',
      'Launch-ready technical SEO',
      '30-day post-launch support',
    ],
    ctaLabel: 'Scope a Project',
    href: '/contact',
    featured: false,
  },
  {
    id: '02 / MONTHLY RETAINER',
    badge: 'MOST COMMON',
    title: 'SEO, Content & Social Growth',
    summary:
      'For businesses that already have a solid site and want steady search rankings, content creation, SMM, and SMO every month.',
    bullets: [
      'Ongoing technical & local SEO',
      'Content marketing & social media',
      'Monthly SMO & profile tuning',
      'Clear enquiry-first reporting',
    ],
    ctaLabel: 'Start Monthly Growth',
    href: '/contact',
    featured: true,
  },
  {
    id: '03 / FULL PARTNER',
    title: 'Complete Digital System',
    summary:
      'For growing service brands that want website engineering, SEO, content, social media, and lead automation handled under one roof.',
    bullets: [
      'Custom Next.js site + continuous updates',
      'Search + AI visibility (GEO)',
      'Full SMM/SMO & content production',
      'WhatsApp & CRM lead automation',
    ],
    ctaLabel: 'Book a Discovery Call',
    href: '/contact',
    featured: false,
  },
];

export default function ServicesEngagement() {
  return (
    <section
      id="engagement"
      aria-label="Ways to Work With Us"
      className="relative py-20 lg:py-28 bg-[#042119] text-[#F3EFE4] border-y border-white/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#DFC17B] uppercase mb-3">
            Engagement Models
          </div>
          <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[46px] font-medium text-[#FFFFFF] leading-[1.1] tracking-tight">
            Pick the setup that fits{' '}
            <span className="font-lora italic font-normal text-[#DFC17B]">your stage.</span>
          </h2>
        </div>

        {/* 3-Column Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-12 items-stretch">
          {ENGAGEMENT_CARDS.map((card) => (
            <div
              key={card.id}
              className={`rounded-2xl p-8 flex flex-col justify-between ${
                card.featured
                  ? 'bg-[#062C22] border border-[#DFC17B]/40 shadow-2xl'
                  : 'bg-[#062C22]/70 border border-white/10'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-roboto text-xs font-semibold tracking-[0.14em] text-[#DFC17B]">
                    {card.id}
                  </span>
                  {card.badge && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#DFC17B]/15 border border-[#DFC17B]/40 font-roboto text-[10px] font-semibold tracking-wider text-[#DFC17B]">
                      {card.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-roboto text-2xl font-semibold text-white mb-3">
                  {card.title}
                </h3>

                <p className="font-roboto text-sm text-[#C5D2CE] leading-relaxed mb-6 pb-6 border-b border-white/10">
                  {card.summary}
                </p>

                <ul className="space-y-3 mb-8">
                  {card.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#DFC17B] shrink-0 mt-0.5" />
                      <span className="font-roboto text-xs sm:text-sm text-[#E8EDE9] leading-snug">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={card.href}
                className={`inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-full font-roboto text-xs sm:text-sm font-bold tracking-[0.04em] transition-all duration-200 ${
                  card.featured
                    ? 'bg-[#DFC17B] hover:bg-[#E7CE93] text-[#042119] shadow-lg'
                    : 'bg-transparent hover:bg-white/5 text-[#F3EFE4] border border-white/20 hover:border-[#DFC17B]/50'
                }`}
              >
                <span>{card.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
