'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Plus, Minus } from 'lucide-react';

export default function IndustriesFAQ({ faqs }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="industry-faqs"
      aria-label="Industry FAQs"
      className="relative py-20 lg:py-28 bg-[#F3EFE6] text-[#042119]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-4 lg:self-start relative z-10 text-[#042119]">
            <p className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#9A782D] uppercase mb-3">
              Common Questions
            </p>
            <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#042119] leading-[1.1] tracking-tight mb-4">
              Answers before{' '}
              <span className="font-lora italic font-normal text-[#8C6A20]">we build.</span>
            </h2>
            <p className="font-roboto text-sm text-[#35443E] leading-relaxed mb-6">
              How our sector playbooks adapt to your buyer journey, local market, and enquiry
              workflow.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-roboto text-xs sm:text-sm font-semibold text-[#042119] hover:text-[#0B5A43] transition-colors group"
            >
              <span>Discuss your sector</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-8 space-y-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? 'bg-white border-[#042119]/20 shadow-xs'
                      : 'bg-white/70 border-[#042119]/10 hover:bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-roboto text-sm sm:text-base font-semibold text-[#042119]">
                      {faq.q}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#042119] text-[#DFC17B]'
                          : 'bg-[#F3EFE6] text-[#042119]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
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
  );
}
