'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const PROJECTS = [
  {
    sector: 'Real Estate',
    title: 'Shri Property',
    subtitle: 'Digital presence & lead growth',
    href: '/work/shri-property',
    image: '/images/about-work-real-estate.webp',
    alt: 'Shri Property real estate digital presence and lead growth by Siyara Innovations',
  },
  {
    sector: 'Hospitality & Wellness',
    title: 'Aranya Resort',
    subtitle: 'Brand identity & booking UX',
    href: '/work/aranya-resort',
    image: '/images/about-work-wellness.webp',
    alt: 'Aranya Resort brand identity and hospitality website by Siyara Innovations',
  },
  {
    sector: 'Food & Beverage',
    title: 'Noor',
    subtitle: 'Website & digital marketing',
    href: '/work/noor',
    image: '/images/about-work-food-beverage.webp',
    alt: 'Noor food and beverage website and marketing by Siyara Innovations',
  },
];

export default function SelectedWork() {
  return (
    <div id="selected-work" className="mb-16">
      <div className="mb-8 sm:mb-10">
        <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#B08D3E] uppercase mb-2.5">
          Selected Work
        </div>
        <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#042119] leading-[1.12] tracking-tight">
          Selected work from our studio.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROJECTS.map((project) => (
          <Link
            key={project.href}
            href={project.href}
            className="group rounded-2xl bg-white border border-[#042119]/10 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#E5DEC9]">
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </div>

            <div className="p-5 flex items-center justify-between gap-3">
              <div>
                <div className="font-roboto text-[11px] font-semibold tracking-[0.12em] text-[#9A782D] uppercase mb-0.5">
                  {project.sector}
                </div>
                <div className="font-roboto text-base font-semibold text-[#042119] group-hover:text-[#0B5A43] transition-colors">
                  {project.title}
                </div>
                <div className="font-roboto text-xs text-[#42524C] mt-0.5">
                  {project.subtitle}
                </div>
              </div>

              <ArrowUpRight className="w-4 h-4 text-[#042119]/60 group-hover:text-[#042119] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
