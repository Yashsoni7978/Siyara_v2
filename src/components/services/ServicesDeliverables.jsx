'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

const DELIVERABLE_TABS = [
  {
    id: 'website',
    tabLabel: '01 Website & Next.js',
    title: 'Website Design & Next.js',
    summary:
      'Built from scratch to replace slow templates, pass mobile speed checks, and turn visitors into calls and form enquiries.',
    timeline: '2 to 5 weeks',
    bestFor: 'Service firms outgrowing slow templates',
    deliverables: [
      'Custom Next.js codebase',
      'Mobile-first responsive UI',
      '95+ Core Web Vitals tuning',
      'WhatsApp & enquiry form tracking',
      'On-page SEO & schema setup',
      '100% repository ownership',
    ],
  },
  {
    id: 'seo',
    tabLabel: '02 SEO & AI Search',
    title: 'SEO & AI Search (GEO)',
    summary:
      'Fixes technical crawl blockers, ranks service and city pages on Google, and structures answers for AI search tools.',
    timeline: '60 to 120 days for compounding gains',
    bestFor: 'Businesses relying on local & high-intent search',
    deliverables: [
      'Technical crawl & speed fixes',
      'Service & city landing pages',
      'Local SEO & Google Business Profile',
      'Structured JSON-LD schema',
      'AI search (GEO) answer formatting',
      'Monthly enquiry & ranking tracking',
    ],
  },
  {
    id: 'social',
    tabLabel: '03 Content & Social Media',
    title: 'Content & Social Media (SMM/SMO)',
    summary:
      'Aligns your Instagram, LinkedIn, video reels, and website articles so attention turns into real business enquiries.',
    timeline: 'Monthly ongoing cadence',
    bestFor: 'Brands building consistent visibility & trust',
    deliverables: [
      'Monthly content calendar',
      'Short-form video & reel direction',
      'Instagram & LinkedIn management (SMM)',
      'Profile & bio optimization (SMO)',
      'SEO blog & landing page copy',
      'Monthly reach-to-lead reporting',
    ],
  },
  {
    id: 'automation',
    tabLabel: '04 Automation & CRM',
    title: 'AI Automation & Custom CRM',
    summary:
      'Connects your website forms, WhatsApp messages, and ad leads into one clean pipeline with fast automated follow-ups.',
    timeline: '2 to 4 weeks',
    bestFor: 'Teams losing leads across spreadsheets & chats',
    deliverables: [
      'Instant WhatsApp lead routing',
      'Automated follow-up sequences',
      'Custom CRM pipeline setup',
      'Enquiry qualification forms',
      'Calendar & booking sync',
      'Central lead dashboard',
    ],
  },
];

export default function ServicesDeliverables() {
  const [activeId, setActiveId] = useState('website');
  const active = DELIVERABLE_TABS.find((t) => t.id === activeId) || DELIVERABLE_TABS[0];

  return (
    <section
      id="deliverables"
      aria-label="What You Actually Get"
      className="relative py-20 lg:py-28 bg-[#F8F6F0] text-[#042119]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-2xl mb-10">
          <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#B08D3E] uppercase mb-3">
            Deliverables
          </div>
          <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[46px] font-medium text-[#042119] leading-[1.1] tracking-tight">
            What you actually get{' '}
            <span className="font-lora italic font-normal text-[#8C6A20]">in every build.</span>
          </h2>
        </div>

        {/* 4-Tab Switcher */}
        <div
          role="tablist"
          aria-label="Select a service to view deliverables"
          className="flex flex-wrap gap-2.5"
        >
          {DELIVERABLE_TABS.map((tab) => {
            const isSelected = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(tab.id)}
                className={`px-5 py-3 rounded-full font-roboto text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#042119] text-[#DFC17B] shadow-md'
                    : 'bg-white text-[#042119] border border-[#042119]/10 hover:border-[#042119]/30'
                }`}
              >
                {tab.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Tab Content Panel */}
        <div
          role="tabpanel"
          className="bg-white border border-[#042119]/10 rounded-2xl p-6 sm:p-8 lg:p-10 mt-8 shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left (5 cols) */}
            <div className="lg:col-span-5">
              <h3 className="font-roboto text-2xl font-semibold text-[#042119] leading-snug mb-3">
                {active.title}
              </h3>
              <p className="font-roboto text-sm text-[#42524C] leading-relaxed mb-6">
                {active.summary}
              </p>

              <dl className="divide-y divide-[#042119]/10 border-y border-[#042119]/10 mb-7">
                <div className="py-3.5 flex items-baseline justify-between gap-4 text-xs sm:text-sm">
                  <dt className="font-roboto font-medium text-[#5A6762]">Typical Timeline</dt>
                  <dd className="font-roboto font-semibold text-[#042119] text-right">
                    {active.timeline}
                  </dd>
                </div>
                <div className="py-3.5 flex items-baseline justify-between gap-4 text-xs sm:text-sm">
                  <dt className="font-roboto font-medium text-[#5A6762]">Best For</dt>
                  <dd className="font-roboto font-semibold text-[#042119] text-right">
                    {active.bestFor}
                  </dd>
                </div>
              </dl>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#042119] hover:bg-[#062C22] text-[#F3EFE4] font-roboto text-xs sm:text-sm font-bold tracking-[0.03em] transition-colors"
              >
                <span>Discuss This Service</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Right (7 cols): 2-column checklist of 6 concrete deliverables */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {active.deliverables.map((item) => (
                <div
                  key={item}
                  className="rounded-xl bg-[#F8F6F0] border border-[#042119]/8 p-4 flex items-start gap-3"
                >
                  <span className="w-5 h-5 rounded-full bg-[#DFC17B]/25 text-[#8C6A20] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                  <span className="font-roboto text-xs sm:text-sm font-medium text-[#042119] leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
