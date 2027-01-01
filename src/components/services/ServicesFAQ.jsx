'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const METRICS = [
  { value: '6×', label: 'Avg. Enquiry Lift' },
  { value: '50+', label: 'Projects Delivered' },
  { value: '150+', label: 'Pages Ranked' },
  { value: '98+', label: 'Mobile Speed' },
];

const FAQS = [
  {
    q: 'What does your core website build include?',
    a: 'Every core build includes custom Next.js and Tailwind CSS development, mobile-first layout, on-page SEO structure, Schema.org markup, GA4 and WhatsApp click tracking, and full handover of your GitHub repository and hosting.',
  },
  {
    q: 'Do you handle monthly SEO, content creation, and social media management?',
    a: 'Yes. Alongside website builds, we run monthly technical and local SEO, blog and landing copywriting, content creation, social media management (SMM), and social media optimization (SMO) so your search and social channels support each other.',
  },
  {
    q: 'Who actually works on our project?',
    a: 'You communicate directly with the people designing, coding, and managing SEO or social media for your account. We do not pass your project to junior freelancers or separate account managers.',
  },
  {
    q: 'Can you redesign an existing site without losing Google rankings?',
    a: 'Yes. We audit every current URL, keep or improve high-performing titles and headings, set up 1-to-1 permanent 301 redirects for any changed slugs, and monitor indexing in Google Search Console after launch.',
  },
  {
    q: 'Can we start with just a website and add SEO or social media later?',
    a: 'Yes. Many clients start with a 2 to 4 week website sprint so their foundation is fast and ready for conversions, then add monthly SEO, content creation, SMM, or SMO once the new site is live.',
  },
  {
    q: 'How long does a typical website build or SEO campaign take to show results?',
    a: 'Custom websites launch in 2 to 5 weeks. Paid campaigns and WhatsApp routing start generating enquiries within days of launch, while technical and local SEO typically show steady ranking and lead growth over 60 to 120 days.',
  },
];

export default function ServicesFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faqs"
      aria-label="Metrics and Service FAQs"
      className="relative bg-[#F3EFE6] text-[#042119]"
    >
      {/* Top Metrics Strip */}
      <div className="border-y border-[#042119]/10 py-10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {METRICS.map((item) => (
              <div key={item.label} className="flex items-baseline gap-3">
                <span className="font-roboto text-3xl sm:text-4xl font-semibold text-[#042119] tracking-tight leading-none">
                  {item.value}
                </span>
                <span className="font-roboto text-xs sm:text-sm text-[#42524C]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2-Column FAQ */}
      <div className="py-20 lg:py-24 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-4 lg:self-start relative z-10 text-[#042119]">
            <h2 className="font-roboto text-3xl sm:text-4xl font-medium text-[#042119] leading-[1.12] tracking-tight mb-4">
              Answers before{' '}
              <span className="font-lora italic font-normal text-[#8C6A20]">we build.</span>
            </h2>
            <p className="font-roboto text-sm text-[#35443E] leading-relaxed mb-5">
              Plain answers on what is included, who does the work, and how we protect your
              existing search traffic.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-roboto text-xs sm:text-sm font-semibold text-[#042119] hover:text-[#0B5A43] transition-colors group"
            >
              <span>Message us</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Right Column: Clean white interactive accordion cards */}
          <div className="lg:col-span-8 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={item.q}
                  className="rounded-xl bg-white border border-[#042119]/10 shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-roboto text-sm sm:text-base font-semibold text-[#042119]">
                      {item.q}
                    </span>
                    <span className="font-roboto text-lg font-medium text-[#8C6A20] shrink-0 leading-none">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-0">
                      <p className="font-roboto text-xs sm:text-sm text-[#42524C] leading-relaxed">
                        {item.a}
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
  );
}
