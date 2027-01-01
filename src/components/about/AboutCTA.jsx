'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

export default function AboutCTA() {
  return (
    <section
      id="contact"
      aria-label="Start a Conversation"
      className="relative py-16 sm:py-20 bg-[#042119] text-[#F3EFE4] border-b border-white/10 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div>
            <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#DFC17B] uppercase mb-3">
              Start a Conversation
            </div>
            <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[46px] font-medium text-[#FFFFFF] leading-[1.1] tracking-tight mb-3">
              Ready to fix your website{' '}
              <span className="font-lora italic font-normal text-[#DFC17B]">or start fresh?</span>
            </h2>
            <p className="font-roboto text-sm sm:text-base text-[#C5D2CE] max-w-xl">
              Tell us what you need your site to do and we will reply with honest scope and next
              steps.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#DFC17B] hover:bg-[#E7CE93] text-[#042119] font-roboto text-xs sm:text-sm font-bold tracking-[0.04em] transition-all duration-200 shadow-lg hover:-translate-y-0.5"
            >
              <span>Book a Call</span>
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
  );
}
