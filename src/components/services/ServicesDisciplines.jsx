'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Target,
  Sparkles,
  Code2,
  Megaphone,
  Layers,
  BarChart3,
  ShoppingCart,
  Zap,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  ShieldCheck,
} from 'lucide-react';

export const DISCIPLINES_DATA = [
  {
    id: '01',
    name: 'Website Design & Development',
    tag: 'WEBSITE DESIGN & DEVELOPMENT',
    headlineMain: 'Fast custom websites',
    headlineAccent: 'built to get enquiries.',
    description:
      'We design and build custom websites in Next.js and Tailwind CSS, with no page-builder bloat. Every page loads fast on mobile, is structured for search, and makes contacting you effortless.',
    deliverables: [
      {
        title: 'Custom Next.js web builds',
        description: 'Clean, plugin-free code tested on mid-range phones over 4G.',
      },
      {
        title: 'Mobile-first enquiry flows',
        description: 'Short forms, clear calls to action, and one-tap WhatsApp or call buttons.',
      },
      {
        title: 'Technical SEO & CMS ready',
        description: 'Metadata, sitemaps, Schema.org markup, and optional headless CMS editing.',
      },
    ],
    slug: '/services/web-design-development',
    ctaText: 'Explore Web Design & Dev',
    image: '/images/services/service-web-development.webp',
    gridDescription: 'Fast Next.js websites built to convert visits into enquiries.',
    icon: Code2,
  },
  {
    id: '02',
    name: 'SEO & AI Search Visibility',
    tag: 'SEO & AI SEARCH',
    headlineMain: 'Get found on Google',
    headlineAccent: 'and AI search.',
    description:
      'We fix technical SEO blockers, improve Google Search and Maps visibility, add accurate Schema.org markup, and write clear answer blocks that AI tools can quote.',
    deliverables: [
      {
        title: 'Technical SEO & indexing fixes',
        description: 'Clean crawl paths, redirects, canonicals, and mobile Core Web Vitals.',
      },
      {
        title: 'Google Search & Maps visibility',
        description: 'Service pages and Google Business Profile tuned for buyer intent.',
      },
      {
        title: 'Schema.org & AI search readiness',
        description: 'Structured data and direct answers built for Google AI Overviews and ChatGPT.',
      },
    ],
    slug: '/services/seo-services',
    ctaText: 'Explore SEO Services',
    image: '/images/services/service-seo-geo.webp',
    gridDescription: 'Technical SEO, Maps visibility, and AI search readiness.',
    icon: Megaphone,
  },
  {
    id: '03',
    name: 'Brand Identity & Positioning',
    tag: 'BRAND IDENTITY',
    headlineMain: 'Look clear, credible,',
    headlineAccent: 'and distinct.',
    description:
      'We define your market position and core message, design a logo and visual identity, set colour and typography rules, and document guidelines your team can reuse.',
    deliverables: [
      {
        title: 'Positioning & core messaging',
        description: 'Plain-language messaging that explains who you help and why you differ.',
      },
      {
        title: 'Logo system & visual marks',
        description: 'Responsive logos and icons tested across web, mobile, and print.',
      },
      {
        title: 'Colours, type & brand guidelines',
        description: 'Exact hex, font, and layout rules so every touchpoint looks consistent.',
      },
    ],
    slug: '/services/branding',
    ctaText: 'Explore Branding',
    image: '/images/services/service-brand-strategy.webp',
    gridDescription: 'Clear positioning, logo systems, and practical guidelines.',
    icon: Target,
  },
  {
    id: '04',
    name: 'Social Media & Paid Growth',
    tag: 'SOCIAL MEDIA & ADS',
    headlineMain: 'Content and ads that',
    headlineAccent: 'bring real leads.',
    description:
      'We plan consistent creative and short-form video, then run tracked Meta and LinkedIn campaigns that send buyers to fast landing pages and WhatsApp enquiry flows.',
    deliverables: [
      {
        title: 'Branded content & reels direction',
        description: 'Monthly calendars, original creative, and short-form video guidance.',
      },
      {
        title: 'Meta & LinkedIn lead campaigns',
        description: 'Targeted ad campaigns tied to fast pages or direct WhatsApp chats.',
      },
      {
        title: 'Lead & cost-per-enquiry tracking',
        description: 'Pixel and analytics setup so monthly reports show real enquiries, not likes.',
      },
    ],
    slug: '/services/social-media-marketing',
    ctaText: 'Explore Social Media',
    image: '/images/services/service_digital_marketing.webp',
    gridDescription: 'Consistent creative and tracked ad campaigns tied to leads.',
    icon: Zap,
  },
];

export default function ServicesDisciplines() {
  const [activeIdx, setActiveIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const easeCustom = [0.16, 1, 0.3, 1];

  const active = DISCIPLINES_DATA[activeIdx];

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % DISCIPLINES_DATA.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + DISCIPLINES_DATA.length) % DISCIPLINES_DATA.length);
  };

  return (
    <section
      id="disciplines"
      aria-label="Four Focused Services"
      className="relative pt-20 sm:pt-24 lg:pt-28 pb-16 sm:pb-20 bg-[#F4EFE6] text-[#080B0A] overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* ========================================================================= */}
        {/* SECTION 03: HEADER & HORIZONTAL DISCIPLINE SELECTOR                      */}
        {/* ========================================================================= */}
        
        {/* Eyebrow */}
        <div className="flex items-center gap-2.5 mb-6">
          <span className="text-xs sm:text-sm font-roboto font-semibold tracking-[0.22em] text-[#C99742] uppercase">
            — OUR DISCIPLINES —
          </span>
        </div>

        {/* Section Header: Headline (Left) & Context Callout (Right) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-16 mb-12 sm:mb-16">
          <div>
            <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[46px] font-normal text-[#080B0A] leading-[1.12] tracking-tight">
              Four Focused Services.<br />
              <span className="font-lora italic text-[#C99742]">One Measurable Goal.</span>
            </h2>
          </div>

          <div className="lg:border-l lg:border-[#080B0A]/15 lg:pl-8 max-w-md">
            <p className="font-lora text-xs sm:text-sm text-[#4A504D] leading-relaxed">
              We build the website, make it findable on Google and AI search, shape the brand around it, and run the campaigns that send buyers to it.
            </p>
          </div>
        </div>

        {/* Horizontal Discipline Selector Bar */}
        <div className="relative mb-16 sm:mb-20">
          {/* Subtle Continuous Connecting Line (Desktop) */}
          <div 
            aria-hidden="true"
            className="hidden lg:block absolute top-[22px] left-[5%] right-[5%] h-[1.5px] bg-[#080B0A]/10 z-0" 
          />

          {/* Selector Items: Scrollable on mobile, grid on desktop */}
          <div className="flex lg:grid lg:grid-cols-8 gap-3 sm:gap-4 overflow-x-auto pb-4 lg:pb-0 no-scrollbar relative z-10">
            {DISCIPLINES_DATA.map((discipline, idx) => {
              const isSelected = activeIdx === idx;
              const IconComponent = discipline.icon;

              return (
                <button
                  key={discipline.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="group flex flex-col items-center text-center shrink-0 w-[110px] sm:w-[130px] lg:w-auto cursor-pointer focus:outline-none"
                  aria-pressed={isSelected}
                >
                  {/* Icon Node */}
                  <div
                    className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 mb-2.5 ${
                      isSelected
                        ? 'bg-[#E5C378] text-[#080B0A] shadow-md scale-105 ring-4 ring-[#E5C378]/25'
                        : 'bg-[#EFE9DC] text-[#4A504D] group-hover:bg-[#E5DEC9] group-hover:text-[#080B0A]'
                    }`}
                  >
                    <IconComponent className="w-5 h-5 stroke-[1.8]" />
                  </div>

                  {/* Discipline Title */}
                  <span
                    className={`text-[11px] sm:text-xs font-roboto leading-tight transition-colors duration-200 line-clamp-2 px-1 ${
                      isSelected
                        ? 'font-bold text-[#080B0A]'
                        : 'font-medium text-[#4A504D] group-hover:text-[#080B0A]'
                    }`}
                  >
                    {discipline.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SECTION 04: FEATURED SERVICE (2-COLUMN INTERACTIVE PRESENTATION)           */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT COLUMN: Large Luxury Abstract Visual Card */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-2xl bg-[#063C2D] border border-[#D4AF37]/25 flex flex-col justify-end p-6 sm:p-8">
              
              {/* Background Visual with Framer Motion Crossfade */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: easeCustom }}
                  className="absolute inset-0"
                >
                  <Image
                    src={active.image}
                    alt={`${active.name} luxury abstract artwork`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover object-center"
                  />
                  {/* Atmospheric dark gradient overlay for text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#063C2D]/95 via-[#063C2D]/50 to-transparent pointer-events-none" />
                </motion.div>
              </AnimatePresence>

              {/* Inside Overlay: Headline & Interactive Controls */}
              <div className="relative z-10 text-[#F3EFE4]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: easeCustom }}
                  >
                    <span className="text-[11px] font-roboto font-bold tracking-[0.24em] text-[#E5C378] uppercase block mb-2">
                      {active.tag}
                    </span>
                    <h3 className="font-lora text-2xl sm:text-3xl lg:text-[34px] font-normal leading-tight tracking-tight mb-6">
                      {active.headlineMain}{' '}
                      <span className="italic text-[#E5C378]">{active.headlineAccent}</span>
                    </h3>
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Pagination & Arrow Controls */}
                <div className="flex items-center justify-between pt-4 border-t border-white/15">
                  <span className="text-xs font-roboto font-bold tracking-[0.2em] text-[#E5C378]">
                    {active.id} —
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous discipline"
                      className="w-8 h-8 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 text-[#F3EFE4] flex items-center justify-center transition-all duration-200"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next discipline"
                      className="w-8 h-8 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 text-[#F3EFE4] flex items-center justify-center transition-all duration-200"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT COLUMN: Service Description, Deliverables & CTA */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3">
              <span className="text-xs font-roboto font-bold tracking-[0.22em] text-[#C99742] uppercase">
                — FEATURED SERVICE —
              </span>
            </div>

            {/* Title */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: easeCustom }}
              >
                <h3 className="font-lora text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#080B0A] leading-[1.12] tracking-tight mb-4">
                  {active.name}
                </h3>

                {/* Description */}
                <p className="font-lora text-sm sm:text-base text-[#3A403D] leading-relaxed mb-8 max-w-xl">
                  {active.description}
                </p>

                {/* Key Deliverables */}
                <div className="space-y-4 mb-9">
                  {active.deliverables.map((item, idx) => (
                    <div key={item.title} className="flex items-start gap-3.5">
                      <div className="mt-1 shrink-0 text-[#C99742]">
                        <CheckCircle2 className="w-4 h-4 stroke-[2]" />
                      </div>
                      <div>
                        <h4 className="font-roboto font-bold text-sm text-[#080B0A] leading-snug">
                          {item.title}
                        </h4>
                        <p className="font-lora text-xs sm:text-[13px] text-[#4A504D] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <div>
                  <Link
                    href={active.slug}
                    className="inline-flex items-center justify-center min-h-[46px] gap-2 px-8 py-3.5 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] text-xs sm:text-sm font-roboto font-bold tracking-[0.14em] rounded-full transition-all duration-300 shadow-lg hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] hover:-translate-y-0.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
                  >
                    <span>{active.ctaText}</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}

