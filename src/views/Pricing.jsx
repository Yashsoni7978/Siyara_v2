'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, MessageCircle, Check, X } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

const WEBSITE_ROWS = [
  { name: 'Custom Corporate / Service Site', inr: 'From ₹35,000', usd: 'From $450' },
  { name: 'Website Redesign & Migration', inr: 'From ₹30,000', usd: 'From $380' },
  { name: 'E-Commerce / Custom Store', inr: 'From ₹75,000', usd: 'From $950' },
  { name: 'Multi-Language / Global Site', inr: 'From ₹60,000', usd: 'From $750' },
  { name: 'Landing Page / Micro-Campaign', inr: 'From ₹15,000', usd: 'From $200' },
];

const APP_ROWS = [
  { name: 'Custom Web Application / Platform', inr: 'From ₹30,000', usd: 'From $390' },
  { name: 'Custom Client CRM / Portal', inr: 'From ₹45,000', usd: 'From $600' },
  { name: 'Automated Lead Workflows', inr: 'From ₹15,000', usd: 'From $200' },
  { name: 'WhatsApp Triage & Chat Setup', inr: 'From ₹10,000', usd: 'From $130' },
  { name: 'Third-Party API Integration', inr: 'From ₹12,000', usd: 'From $160' },
];

const SEO_ROWS = [
  { name: 'Local SEO & Map Optimization', inr: 'From ₹10,000 / mo', usd: 'From $130 / mo' },
  { name: 'Full SEO (Technical + Content)', inr: 'From ₹18,000 / mo', usd: 'From $230 / mo' },
  { name: 'AI Search Optimization (GEO)', inr: 'From ₹15,000 / mo', usd: 'From $190 / mo' },
  { name: 'Technical SEO Setup (One-Time)', inr: 'From ₹15,000', usd: 'From $200' },
];

const CONTENT_ROWS = [
  { name: 'Content Strategy & Editorial', inr: 'From ₹10,000 / mo', usd: 'From $130 / mo' },
  { name: 'Articles, Case Studies & Copy', inr: 'Included', usd: 'Included' },
  { name: 'Visual Assets & Custom Media', inr: 'Included', usd: 'Included' },
  { name: 'Content Distribution & SMM', inr: 'Included', usd: 'Included' },
];

const SOCIAL_ROWS = [
  { name: 'Social Media Management (SMM)', inr: 'From ₹6,000 / mo', usd: 'From $80 / mo' },
  { name: 'Social Media Optimization (SMO)', inr: 'Included', usd: 'Included' },
  { name: 'Organic Reels & Post Creation', inr: 'Included', usd: 'Included' },
  { name: 'Profile Search Discoverability', inr: 'Included', usd: 'Included' },
];

const MILESTONES = [
  {
    title: '30% Kickoff',
    body: 'Discovery, sitemap approval, wireframes, and technical architecture setup.',
  },
  {
    title: '30% Mid-Build Review',
    body: 'Working Next.js development, responsive staging, and content review.',
  },
  {
    title: '40% Launch & Handover',
    body: 'Core Web Vitals audit, technical SEO verification, and asset transfer.',
  },
];

const SCOPE_FACTORS = [
  'Number of custom pages',
  'CRM / API complexity',
  'E-commerce inventory',
  'Custom automations',
];

const FREQUENCY_FACTORS = [
  'Monthly content volume',
  'Social post frequency',
  'Local map locations',
  'Keyword target count',
];

const BUNDLES = [
  {
    id: '01 / LAUNCH READY',
    title: 'Website + Local SEO Setup',
    inr: 'From ₹42,000',
    usd: 'From $540',
    cadence: 'one-time',
    summary:
      'For local service businesses that need a fast site and proper Google Maps visibility from day one.',
    bullets: [
      'Custom Next.js business website',
      'Google Business Profile optimization',
      'On-page & local schema setup',
      'WhatsApp & call tracking',
    ],
    ctaLabel: 'Scope Launch Bundle',
    featured: false,
  },
  {
    id: '02 / MONTHLY VISIBILITY',
    badge: 'MOST POPULAR',
    title: 'SEO + Content + Social (SMM/SMO)',
    inr: 'From ₹22,000 / mo',
    usd: 'From $280 / mo',
    cadence: 'monthly',
    summary:
      'For brands that want search rankings, monthly content creation, and consistent Instagram/LinkedIn presence handled together.',
    bullets: [
      'Technical & local SEO',
      'Monthly content creation & copy',
      'Full SMM & SMO management',
      'Unified monthly enquiry report',
    ],
    ctaLabel: 'Start Growth Bundle',
    featured: true,
  },
  {
    id: '03 / FULL SYSTEM',
    title: 'Website + Custom CRM + Automation',
    inr: 'From ₹58,000',
    usd: 'From $740',
    cadence: 'one-time',
    summary: 'For teams tired of losing leads in spreadsheets and WhatsApp chats.',
    bullets: [
      'Custom Next.js website',
      'Custom lead tracking CRM',
      'Automated WhatsApp follow-ups',
      'Enquiry form & calendar routing',
    ],
    ctaLabel: 'Scope Full System',
    featured: false,
  },
];

const DIRECT_COSTS = [
  {
    title: 'Domain & Hosting',
    body: 'Your domain registrar and Vercel/server hosting stay under your own billing.',
  },
  {
    title: 'Paid Ad Spend',
    body: 'Google Ads and Meta Ads budgets are paid directly to Google or Meta from your card.',
  },
  {
    title: 'WhatsApp Business API',
    body: 'Official API conversation fees are billed directly by your provider.',
  },
  {
    title: 'Third-Party SaaS',
    body: 'Paid email tools, stock licenses, or external plugins if your project requires them.',
  },
  {
    title: 'Taxes (GST)',
    body: '18% GST applies to all Indian invoices. International invoices are billed in USD.',
  },
  {
    title: 'Optional Care Plan',
    body: 'Post-launch updates and backups are optional, never a forced monthly lock-in.',
  },
];

const TYPICAL_TIMELINES = [
  { label: 'Business Website:', value: '2 – 4 weeks' },
  { label: 'E-Commerce / Web App:', value: '4 – 8 weeks' },
  { label: 'SEO & AI Search:', value: 'Monthly (3-month min.)' },
  { label: 'Content & SMM/SMO:', value: 'Monthly (no long lock-in)' },
];

export default function Pricing({ faqs }) {
  const [currency, setCurrency] = useState('INR');
  const [openFaq, setOpenFaq] = useState(0);

  const fmt = (row) => (currency === 'INR' ? row.inr : row.usd);

  return (
    <div className="bg-[#042119] text-[#F3EFE4] selection:bg-[#063C2D] selection:text-[#DFC17B]">
      {/* =================================================================== */}
      {/* SECTION 1: COMPACT EDITORIAL HEADER (DEEP EMERALD #042119)          */}
      {/* =================================================================== */}
      <section
        aria-label="Transparent Pricing"
        className="relative pt-28 pb-12 lg:pt-32 lg:pb-16 bg-[#042119] text-[#F3EFE4] border-b border-white/10 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(223, 193, 123, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(223, 193, 123, 0.45) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        <div className="max-w-[960px] mx-auto px-5 sm:px-8 relative z-10 text-center">
          <div className="font-roboto text-[11px] font-semibold tracking-[0.2em] text-[#DFC17B] uppercase mb-4">
            Transparent Pricing · Siyara Innovations
          </div>

          <h1 className="font-roboto text-3xl sm:text-5xl lg:text-[52px] font-medium text-[#FFFFFF] leading-[1.08] tracking-tight mb-4">
            Pricing for{' '}
            <span className="font-lora italic font-normal text-[#DFC17B]">
              websites, apps, SEO, and social.
            </span>
          </h1>

          <p className="font-roboto text-sm sm:text-base text-[#C5D2CE] max-w-2xl mx-auto leading-relaxed mb-7">
            Fixed starting rates and 30-30-40 milestones. We disclose our scope upfront with zero
            hidden retainers and 100% code ownership.
          </p>

          {/* INR / USD Pill Currency Toggle */}
          <div
            role="group"
            aria-label="Select currency"
            className="inline-flex items-center p-1 rounded-full bg-[#062C22] border border-white/15 mb-7"
          >
            <button
              type="button"
              onClick={() => setCurrency('INR')}
              aria-pressed={currency === 'INR'}
              className={`px-5 py-2 rounded-full font-roboto text-xs font-bold tracking-wider transition-all cursor-pointer ${
                currency === 'INR'
                  ? 'bg-[#DFC17B] text-[#042119] shadow-sm'
                  : 'text-[#F3EFE4] hover:text-[#DFC17B]'
              }`}
            >
              INR (₹)
            </button>
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              aria-pressed={currency === 'USD'}
              className={`px-5 py-2 rounded-full font-roboto text-xs font-bold tracking-wider transition-all cursor-pointer ${
                currency === 'USD'
                  ? 'bg-[#DFC17B] text-[#042119] shadow-sm'
                  : 'text-[#F3EFE4] hover:text-[#DFC17B]'
              }`}
            >
              USD ($)
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 mb-7">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#DFC17B] hover:bg-[#E7CE93] text-[#042119] font-roboto text-xs sm:text-sm font-bold tracking-[0.04em] transition-all duration-200 shadow-lg hover:-translate-y-0.5"
            >
              <span>Get a Written Quote</span>
              <ArrowRight className="w-4 h-4 stroke-[2.2]" />
            </Link>

            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#062C22]/85 hover:bg-[#09382C] border border-white/15 hover:border-[#DFC17B]/45 text-[#F3EFE4] font-roboto text-xs sm:text-sm font-medium tracking-[0.04em] transition-all duration-200 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4 text-[#DFC17B]" />
              <span>Talk on WhatsApp</span>
            </a>
          </div>

          {/* Micro Trust Banner */}
          <p className="font-roboto text-xs text-[#9BB0A5] tracking-wide">
            30-30-40 Milestone Payments &nbsp;·&nbsp; 100% IP &amp; Code Ownership &nbsp;·&nbsp;
            GST Registered (India)
          </p>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 2: ONE-TIME BUILDS (WARM IVORY #F8F6F0)                     */}
      {/* =================================================================== */}
      <section
        id="one-time-projects"
        aria-label="One-Time Builds"
        className="py-16 lg:py-20 bg-[#F8F6F0] text-[#042119]"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10">
            <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#B08D3E] uppercase mb-2.5">
              One-Time Projects
            </div>
            <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#042119] leading-[1.1] tracking-tight mb-3">
              Websites, apps, and platforms.
            </h2>
            <p className="font-roboto text-sm sm:text-base text-[#42524C] leading-relaxed">
              Fixed-scope engineering sprints with defined deliverables, timelines, and clear
              starting rates.
            </p>
          </div>

          {/* 2-Column Matrix Card Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Card 01: Featured Dark Emerald */}
            <div className="rounded-2xl bg-[#062C22] text-[#F3EFE4] border border-[#062C22] p-7 sm:p-8 flex flex-col justify-between shadow-xl">
              <div>
                <div className="font-roboto text-xs font-semibold tracking-[0.14em] text-[#DFC17B] uppercase mb-2">
                  01 / Website Design &amp; Next.js
                </div>
                <p className="font-roboto text-xs sm:text-sm text-[#C5D2CE] mb-6">
                  Custom Next.js engineering scored for speed, conversion, and SEO.
                </p>

                <div className="divide-y divide-[#DFC17B]/20 border-y border-[#DFC17B]/20 mb-6">
                  {WEBSITE_ROWS.map((row) => (
                    <div
                      key={row.name}
                      className="py-3.5 flex items-baseline justify-between gap-4 text-xs sm:text-sm"
                    >
                      <span className="font-roboto text-[#F3EFE4]">{row.name}</span>
                      <span className="font-roboto font-semibold text-[#DFC17B] whitespace-nowrap">
                        {fmt(row)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-roboto text-xs text-[#A5B8AA] leading-relaxed mb-6">
                  <strong className="text-[#DFC17B] font-semibold">Included:</strong> Next.js
                  codebase, 98+ mobile speed, on-page SEO schema, 100% source code ownership.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-full bg-[#DFC17B] hover:bg-[#E7CE93] text-[#042119] font-roboto text-xs sm:text-sm font-bold tracking-[0.04em] transition-colors"
                >
                  <span>Scope a Website</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Card 02: Crisp White */}
            <div className="rounded-2xl bg-white text-[#042119] border border-[#042119]/10 p-7 sm:p-8 flex flex-col justify-between shadow-xs">
              <div>
                <div className="font-roboto text-xs font-semibold tracking-[0.14em] text-[#8C6A20] uppercase mb-2">
                  02 / Web Apps, Custom CRMs &amp; Automation
                </div>
                <p className="font-roboto text-xs sm:text-sm text-[#42524C] mb-6">
                  Custom React platforms, client portals, and automated lead workflows.
                </p>

                <div className="divide-y divide-[#042119]/10 border-y border-[#042119]/10 mb-6">
                  {APP_ROWS.map((row) => (
                    <div
                      key={row.name}
                      className="py-3.5 flex items-baseline justify-between gap-4 text-xs sm:text-sm"
                    >
                      <span className="font-roboto text-[#042119]">{row.name}</span>
                      <span className="font-roboto font-semibold text-[#042119] whitespace-nowrap">
                        {fmt(row)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-roboto text-xs text-[#42524C] leading-relaxed mb-6">
                  <strong className="text-[#042119] font-semibold">Included:</strong> React/Node
                  architecture, database setup, WhatsApp routing, admin panel.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-full bg-[#042119] hover:bg-[#062C22] text-[#F3EFE4] font-roboto text-xs sm:text-sm font-bold tracking-[0.04em] transition-colors"
                >
                  <span>Scope a Web App</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 3: MONTHLY GROWTH RETAINERS (DEEP EMERALD #042119)          */}
      {/* =================================================================== */}
      <section
        id="monthly-retainers"
        aria-label="Monthly Growth Retainers"
        className="py-16 lg:py-20 bg-[#042119] text-[#F3EFE4] border-y border-white/10"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10">
            <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#DFC17B] uppercase mb-2.5">
              Monthly Growth Retainers
            </div>
            <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#FFFFFF] leading-[1.1] tracking-tight mb-3">
              SEO, content marketing,{' '}
              <span className="font-lora italic font-normal text-[#DFC17B]">and social.</span>
            </h2>
            <p className="font-roboto text-sm sm:text-base text-[#C5D2CE] leading-relaxed">
              Ongoing monthly growth sprints focused on search visibility, content, and consistent
              enquiries.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Card 01: SEO & AI Search */}
            <div className="rounded-2xl bg-[#062C22]/70 border border-white/10 p-7 flex flex-col justify-between">
              <div>
                <div className="font-roboto text-xs font-semibold tracking-[0.14em] text-[#DFC17B] uppercase mb-5">
                  01 / SEO &amp; AI Search (GEO)
                </div>

                <div className="divide-y divide-white/10 border-y border-white/10 mb-7">
                  {SEO_ROWS.map((row) => (
                    <div
                      key={row.name}
                      className="py-3.5 flex items-baseline justify-between gap-3 text-xs sm:text-sm"
                    >
                      <span className="font-roboto text-[#E8EDE9]">{row.name}</span>
                      <span className="font-roboto font-semibold text-[#DFC17B] whitespace-nowrap">
                        {fmt(row)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-full border border-[#DFC17B]/50 hover:bg-[#DFC17B]/10 text-[#DFC17B] font-roboto text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Start SEO</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Card 02: Content Creation (Featured) */}
            <div className="rounded-2xl bg-[#062C22] border border-[#DFC17B]/60 p-7 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <span className="font-roboto text-xs font-semibold tracking-[0.14em] text-[#DFC17B] uppercase">
                    02 / Content Creation
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#DFC17B]/15 border border-[#DFC17B]/40 font-roboto text-[9px] font-semibold tracking-wider text-[#DFC17B] uppercase">
                    Recommended for Service Brands
                  </span>
                </div>

                <div className="divide-y divide-[#DFC17B]/20 border-y border-[#DFC17B]/20 mb-7">
                  {CONTENT_ROWS.map((row) => (
                    <div
                      key={row.name}
                      className="py-3.5 flex items-baseline justify-between gap-3 text-xs sm:text-sm"
                    >
                      <span className="font-roboto text-[#F3EFE4]">{row.name}</span>
                      <span className="font-roboto font-semibold text-[#DFC17B] whitespace-nowrap">
                        {fmt(row)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-full bg-[#DFC17B] hover:bg-[#E7CE93] text-[#042119] font-roboto text-xs sm:text-sm font-bold transition-colors"
              >
                <span>Start Content</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Card 03: Social Media (SMM & SMO) */}
            <div className="rounded-2xl bg-[#062C22]/70 border border-white/10 p-7 flex flex-col justify-between">
              <div>
                <div className="font-roboto text-xs font-semibold tracking-[0.14em] text-[#DFC17B] uppercase mb-5">
                  03 / Social Media (SMM &amp; SMO)
                </div>

                <div className="divide-y divide-white/10 border-y border-white/10 mb-7">
                  {SOCIAL_ROWS.map((row) => (
                    <div
                      key={row.name}
                      className="py-3.5 flex items-baseline justify-between gap-3 text-xs sm:text-sm"
                    >
                      <span className="font-roboto text-[#E8EDE9]">{row.name}</span>
                      <span className="font-roboto font-semibold text-[#DFC17B] whitespace-nowrap">
                        {fmt(row)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-full border border-[#DFC17B]/50 hover:bg-[#DFC17B]/10 text-[#DFC17B] font-roboto text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Start Social</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 4: COMBINED GROWTH BUNDLES (WARM IVORY #F8F6F0)             */}
      {/* =================================================================== */}
      <section
        id="combined-packages"
        aria-label="Combined Growth Bundles"
        className="py-20 lg:py-28 bg-[#F8F6F0] text-[#042119]"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#B08D3E] uppercase mb-3">
              Combined Packages
            </div>
            <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#042119] leading-[1.1] tracking-tight mb-3">
              Common setups when you need{' '}
              <span className="font-lora italic font-normal text-[#8C6A20]">
                more than one service.
              </span>
            </h2>
            <p className="font-roboto text-sm sm:text-base text-[#42524C] leading-relaxed">
              Most clients pair a website build with search or social media. These are the three
              combinations we scope most often.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-12 items-stretch">
            {BUNDLES.map((bundle) => (
              <div
                key={bundle.id}
                className={`rounded-2xl p-8 flex flex-col justify-between ${
                  bundle.featured
                    ? 'bg-[#042119] text-[#F8F6F0] border border-[#DFC17B]/40 shadow-2xl'
                    : 'bg-white text-[#042119] border border-[#042119]/10 shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`font-roboto text-xs font-semibold tracking-[0.14em] ${
                        bundle.featured ? 'text-[#DFC17B]' : 'text-[#8C6A20]'
                      }`}
                    >
                      {bundle.id}
                    </span>
                    {bundle.badge && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#DFC17B]/15 border border-[#DFC17B]/40 font-roboto text-[10px] font-semibold tracking-wider text-[#DFC17B]">
                        {bundle.badge}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`font-roboto text-xl sm:text-2xl font-semibold mb-3 ${
                      bundle.featured ? 'text-white' : 'text-[#042119]'
                    }`}
                  >
                    {bundle.title}
                  </h3>

                  <div className="flex items-baseline gap-2 mb-4">
                    <span
                      className={`font-roboto text-2xl sm:text-3xl font-semibold tracking-tight ${
                        bundle.featured ? 'text-[#DFC17B]' : 'text-[#042119]'
                      }`}
                    >
                      {fmt(bundle)}
                    </span>
                    <span
                      className={`font-roboto text-xs ${
                        bundle.featured ? 'text-[#A5B8AA]' : 'text-[#5A6762]'
                      }`}
                    >
                      ({bundle.cadence})
                    </span>
                  </div>

                  <p
                    className={`font-roboto text-sm leading-relaxed mb-6 pb-6 border-b ${
                      bundle.featured
                        ? 'text-[#C5D2CE] border-white/10'
                        : 'text-[#42524C] border-[#042119]/10'
                    }`}
                  >
                    {bundle.summary}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {bundle.bullets.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            bundle.featured ? 'text-[#DFC17B]' : 'text-[#0B5A43]'
                          }`}
                        />
                        <span
                          className={`font-roboto text-xs sm:text-sm leading-snug ${
                            bundle.featured ? 'text-[#E8EDE9]' : 'text-[#2C3A35]'
                          }`}
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className={`inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-full font-roboto text-xs sm:text-sm font-bold tracking-[0.04em] transition-colors ${
                    bundle.featured
                      ? 'bg-[#DFC17B] hover:bg-[#E7CE93] text-[#042119]'
                      : 'border border-[#042119]/25 hover:bg-[#042119] text-[#042119] hover:text-[#F3EFE4]'
                  }`}
                >
                  <span>{bundle.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 5: WHAT IS BILLED DIRECTLY AT COST (DEEP EMERALD #042119)   */}
      {/* =================================================================== */}
      <section
        aria-label="Direct Third-Party Costs"
        className="py-20 lg:py-28 bg-[#042119] text-[#F3EFE4] border-y border-white/10"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#DFC17B] uppercase mb-3">
              No Hidden Markups
            </div>
            <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#FFFFFF] leading-[1.1] tracking-tight mb-3">
              What you pay directly{' '}
              <span className="font-lora italic font-normal text-[#DFC17B]">
                to third-party tools.
              </span>
            </h2>
            <p className="font-roboto text-sm sm:text-base text-[#C5D2CE] leading-relaxed">
              We do not mark up hosting, domains, or ad spend. These accounts stay in your name and
              you pay the provider directly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {DIRECT_COSTS.map((item) => (
              <div
                key={item.title}
                className="bg-[#062C22]/70 border border-white/10 rounded-xl p-6"
              >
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

      {/* =================================================================== */}
      {/* SECTION 6: MILESTONES, SCOPE FACTORS & TIMELINES (WARM IVORY)       */}
      {/* =================================================================== */}
      <section
        aria-label="Milestones and Scope Factors"
        className="py-20 lg:py-28 bg-[#F8F6F0] text-[#042119]"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#B08D3E] uppercase mb-6">
            Transparency in Practice
          </div>

          {/* 3-Column Milestone Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-[#042119]/10">
            {MILESTONES.map((m) => (
              <div key={m.title} className="border-t border-[#DFC17B] pt-4">
                <h3 className="font-roboto text-lg font-semibold text-[#042119] mb-2">{m.title}</h3>
                <p className="font-roboto text-xs sm:text-sm text-[#42524C] leading-relaxed">
                  {m.body}
                </p>
              </div>
            ))}
          </div>

          {/* 2-Column What Affects Your Final Quote */}
          <div className="pt-10">
            <h2 className="font-roboto text-2xl font-medium text-[#042119] mb-6">
              What affects your final quote
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-roboto text-xs font-semibold tracking-[0.14em] text-[#8C6A20] uppercase mb-3">
                  Scope Factors
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SCOPE_FACTORS.map((item) => (
                    <li
                      key={item}
                      className="px-4 py-3 rounded-xl bg-white border border-[#042119]/10 font-roboto text-xs sm:text-sm text-[#042119]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-roboto text-xs font-semibold tracking-[0.14em] text-[#8C6A20] uppercase mb-3">
                  Frequency Factors
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {FREQUENCY_FACTORS.map((item) => (
                    <li
                      key={item}
                      className="px-4 py-3 rounded-xl bg-white border border-[#042119]/10 font-roboto text-xs sm:text-sm text-[#042119]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 4-Column Typical Timelines */}
          <div className="mt-12 pt-10 border-t border-[#042119]/10">
            <h3 className="font-roboto text-xs font-semibold tracking-[0.14em] text-[#8C6A20] uppercase mb-5">
              Typical Timelines
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {TYPICAL_TIMELINES.map((item) => (
                <div key={item.label} className="rounded-xl bg-white border border-[#042119]/10 p-4">
                  <div className="font-roboto text-xs text-[#5A6762] mb-1">{item.label}</div>
                  <div className="font-roboto text-sm sm:text-base font-semibold text-[#042119]">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 7: GOOD FIT / NOT A FIT & FAQS (SOFT SAND #F3EFE6)          */}
      {/* =================================================================== */}
      <section
        aria-label="Fit and Pricing FAQs"
        className="py-20 lg:py-28 bg-[#F3EFE6] text-[#042119] border-t border-[#042119]/8"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* 2-Column Comparative Board */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="rounded-2xl bg-white border border-[#042119]/10 p-6 sm:p-8 flex items-start gap-3.5">
              <span className="w-6 h-6 rounded-full bg-[#042119] text-[#DFC17B] flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3.5 h-3.5" />
              </span>
              <div>
                <h2 className="font-roboto text-base sm:text-lg font-semibold text-[#042119] mb-1.5">
                  We are a good fit if:
                </h2>
                <p className="font-roboto text-xs sm:text-sm text-[#42524C] leading-relaxed">
                  You value speed, want real enquiries, and want direct developer access.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white/70 border border-[#042119]/10 p-6 sm:p-8 flex items-start gap-3.5">
              <span className="w-6 h-6 rounded-full bg-[#E9E2D3] text-[#42524C] flex items-center justify-center shrink-0 mt-0.5">
                <X className="w-3.5 h-3.5" />
              </span>
              <div>
                <h2 className="font-roboto text-base sm:text-lg font-semibold text-[#042119] mb-1.5">
                  We are not a fit if:
                </h2>
                <p className="font-roboto text-xs sm:text-sm text-[#42524C] leading-relaxed">
                  You want cheap templates, vanity traffic, or agency middle management.
                </p>
              </div>
            </div>
          </div>

          {/* 2-Column FAQ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 lg:self-start relative z-10 text-[#042119]">
              <h2 className="font-roboto text-3xl sm:text-4xl font-medium text-[#042119] leading-[1.12] tracking-tight mb-4">
                Pricing questions.
              </h2>
              <p className="font-roboto text-sm text-[#35443E] leading-relaxed mb-5">
                Clear answers on scope, hosting, milestones, and technical SEO before we start.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 font-roboto text-xs sm:text-sm font-semibold text-[#042119] hover:text-[#0B5A43] transition-colors group"
              >
                <span>Contact us directly via message</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-xl bg-white border border-[#042119]/10 shadow-xs"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-roboto text-sm sm:text-base font-semibold text-[#042119]">
                        {faq.q}
                      </span>
                      <span className="font-roboto text-lg font-medium text-[#8C6A20] shrink-0 leading-none">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-5 pt-0">
                        <p className="font-roboto text-xs sm:text-sm text-[#42524C] leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 6: BOTTOM CTA (DEEP FOREST EMERALD #042119)                 */}
      {/* =================================================================== */}
      <section
        aria-label="Get a Written Quote"
        className="py-14 bg-[#042119] text-[#F3EFE4] border-t border-white/10"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h2 className="font-roboto text-2xl sm:text-3xl lg:text-[38px] font-medium text-[#FFFFFF] leading-[1.12] tracking-tight">
                Get a written quote for your scope.
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#DFC17B] hover:bg-[#E7CE93] text-[#042119] font-roboto text-xs sm:text-sm font-bold tracking-[0.04em] transition-all duration-200 shadow-lg hover:-translate-y-0.5"
              >
                <span>Get a Written Quote</span>
                <ArrowRight className="w-4 h-4 stroke-[2.2]" />
              </Link>

              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#062C22]/85 hover:bg-[#09382C] border border-white/15 hover:border-[#DFC17B]/45 text-[#F3EFE4] font-roboto text-xs sm:text-sm font-medium tracking-[0.04em] transition-all duration-200 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4 text-[#DFC17B]" />
                <span>Talk on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
