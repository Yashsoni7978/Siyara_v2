'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

export default function ServicesCTA() {
  return (
    <section
      id="contact"
      aria-label="Start a Project"
      className="relative py-16 bg-[#042119] text-[#F3EFE4] border-t border-white/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#FFFFFF] leading-[1.1] tracking-tight">
              Ready for more{' '}
              <span className="font-lora italic font-normal text-[#DFC17B]">
                consistent enquiries?
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#DFC17B] hover:bg-[#E7CE93] text-[#042119] font-roboto text-xs sm:text-sm font-bold tracking-[0.04em] transition-all duration-200 shadow-lg hover:-translate-y-0.5"
            >
              <span>Book a Discovery Call</span>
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
