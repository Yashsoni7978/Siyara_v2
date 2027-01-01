'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const CORE_SERVICES = [
  {
    index: '01 /',
    title: 'Website Design & Next.js',
    metric: '98+ Core Web Vitals',
    description:
      'Fast custom websites built in Next.js and Tailwind CSS with no page-builder bloat, clean mobile UX, and clear enquiry forms.',
    tags: ['Custom Next.js', '98+ Speed', 'Conversion UX'],
    ctaLabel: 'Explore Website Work',
    href: '/services/web-design-development',
    image: '/images/about-story-workspace.webp',
    alt: 'Custom Next.js website design and engineering desk',
    variant: 'dark',
  },
  {
    index: '02 /',
    title: 'SEO & AI Search (GEO)',
    metric: 'Top 3 Local & Search',
    description:
      'Technical SEO fixes, Google Business Profile optimization, Schema.org markup, and structured answers built for Google and AI search.',
    tags: ['Technical SEO', 'Local SEO', 'Schema', 'GEO'],
    ctaLabel: 'Explore SEO Services',
    href: '/services/seo-services',
    image: '/images/blog/website-project-scope-planning.webp',
    alt: 'Technical SEO and AI search optimization workspace',
    variant: 'white',
  },
  {
    index: '03 /',
    title: 'Content & Social Media (SMM/SMO)',
    metric: '+140% Organic Reach',
    description:
      'Content creation, short-form video, profile optimization, and consistent social media management that turn attention into enquiries.',
    tags: ['Content Creation', 'SMM', 'SMO', 'Reels'],
    ctaLabel: 'Explore Social Media',
    href: '/services/social-media-marketing',
    image: '/images/services/service-content-studio-photo.webp',
    alt: 'Content marketing and social media production setup',
    variant: 'white',
  },
  {
    index: '04 /',
    title: 'AI Automation & Custom CRM',
    metric: '5.2× Lead Response',
    description:
      'WhatsApp Business lead routing, custom PostgreSQL CRMs, and automated follow-up workflows so no enquiry slips through.',
    tags: ['WhatsApp Routing', 'Custom CRM', 'Lead Flows'],
    ctaLabel: 'Explore Automation',
    href: '/services/ai-automation-crm',
    image: '/images/services/service-automation-crm-photo.webp',
    alt: 'AI automation and custom CRM workflow studio',
    variant: 'champagne',
  },
];

export default function ServicesDisciplines() {
  return (
    <section
      id="core-services"
      aria-label="Four Focused Services"
      className="relative py-20 lg:py-24 bg-[#F8F6F0] text-[#042119]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#B08D3E] uppercase mb-3">
              Our Core Services
            </div>
            <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[46px] font-medium text-[#042119] leading-[1.1] tracking-tight">
              Four focused services.
            </h2>
          </div>

          <p className="font-roboto text-sm sm:text-base text-[#42524C] max-w-md leading-relaxed">
            We do not split your growth across disconnected freelancers. Your website, search
            rankings, social media, and lead tracking are built to work together.
          </p>
        </div>

        {/* 4-Column Interactive Photo-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 items-stretch">
          {CORE_SERVICES.map((card) => {
            const isDark = card.variant === 'dark';
            const isChampagne = card.variant === 'champagne';

            const surfaceClass = isDark
              ? 'bg-[#062C22] text-[#F3EFE4] border-[#062C22]'
              : isChampagne
              ? 'bg-[#F5EBD4] text-[#042119] border-[#DFC17B]/50'
              : 'bg-white text-[#042119] border-[#042119]/10';

            return (
              <div
                key={card.index}
                className={`rounded-2xl border overflow-hidden flex flex-col shadow-sm hover:shadow-xl transition-shadow duration-200 ${surfaceClass}`}
              >
                {/* Top Real Photo Header */}
                <div className="relative h-44 bg-[#042119] overflow-hidden shrink-0">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 310px"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#042119]/65 via-transparent to-[#042119]/30" />

                  {/* Top-Left Gold Index Tag */}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#042119]/80 backdrop-blur-sm border border-[#DFC17B]/35 font-roboto text-[10px] font-semibold tracking-wider text-[#DFC17B]">
                    {card.index}
                  </span>

                  {/* Bottom-Right Dark-Glass Metric Badge */}
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-[#042119]/85 backdrop-blur-sm border border-white/15 font-roboto text-[10px] font-semibold text-[#F3EFE4]">
                    {card.metric}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      className={`font-roboto text-lg font-semibold leading-snug mb-2.5 ${
                        isDark ? 'text-white' : 'text-[#042119]'
                      }`}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={`font-roboto text-xs sm:text-[13px] leading-relaxed mb-4 ${
                        isDark ? 'text-[#C5D2CE]' : 'text-[#42524C]'
                      }`}
                    >
                      {card.description}
                    </p>

                    {/* Subtle Capability Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2.5 py-1 rounded-full font-roboto text-[10px] font-medium ${
                            isDark
                              ? 'bg-white/10 text-[#E6ECE9]'
                              : isChampagne
                              ? 'bg-white/75 text-[#3F3A2E] border border-[#DFC17B]/40'
                              : 'bg-[#F8F6F0] text-[#42524C] border border-[#042119]/8'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Full-width clickable pill button */}
                  <Link
                    href={card.href}
                    className={`inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-full font-roboto text-xs font-bold tracking-[0.03em] transition-colors duration-200 ${
                      isDark
                        ? 'bg-[#DFC17B] hover:bg-[#E7CE93] text-[#042119]'
                        : 'bg-[#042119] hover:bg-[#062C22] text-[#F3EFE4]'
                    }`}
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
