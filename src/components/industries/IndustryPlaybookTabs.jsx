'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const PLAYBOOKS = [
  {
    id: 'healthcare',
    tabLabel: '01 Healthcare & Clinics',
    sector: 'Healthcare & Clinics',
    href: '/industries/healthcare',
    objectionTitle: 'What patients verify before booking',
    objectionBody:
      'Patients compare doctor qualifications, clinic hygiene, distance from their locality, and whether they can book a slot in two taps on mobile without waiting on hold.',
    statValue: '+3.2×',
    statLabel: 'Monthly clinic appointments via search & WhatsApp',
    pillars: [
      {
        title: 'Conversion Architecture',
        desc: 'Clear doctor profiles, treatment breakdowns, clinic timings, and one-tap WhatsApp or call booking.',
      },
      {
        title: 'Local & Niche SEO',
        desc: 'Condition and treatment service pages paired with Physician and MedicalClinic Schema.org markup.',
      },
      {
        title: 'Lead Qualification',
        desc: 'Preferred department, branch location, and time-slot capture routed straight to your reception desk.',
      },
      {
        title: 'Performance & Trust',
        desc: '98+ Core Web Vitals on 4G, Google Reviews integration, and fast-loading clinic photography.',
      },
    ],
  },
  {
    id: 'interior',
    tabLabel: '02 Interior Design',
    sector: 'Interior Design & Architecture',
    href: '/industries/interior-design',
    objectionTitle: 'What homeowners & commercial clients verify',
    objectionBody:
      'Design buyers judge your taste in three seconds, look for real completed spaces rather than stock renders, and want to know if your studio fits their project scale and budget.',
    statValue: '98/100',
    statLabel: 'Mobile Core Web Vitals even with photo-heavy portfolios',
    pillars: [
      {
        title: 'Conversion Architecture',
        desc: 'Editorial project case studies with room-by-room walkthroughs and frictionless consultation CTAs.',
      },
      {
        title: 'Local & Niche SEO',
        desc: 'Location and typology pages for luxury residential, turnkey villa, and commercial office interiors.',
      },
      {
        title: 'Lead Qualification',
        desc: 'Enquiry forms that capture property size, city, timeline, and budget range before your first call.',
      },
      {
        title: 'Performance & Trust',
        desc: 'Compressed WebP/AVIF image pipelines so high-res architectural photography never stalls on mobile.',
      },
    ],
  },
  {
    id: 'events',
    tabLabel: '03 Events & Weddings',
    sector: 'Event Management & Weddings',
    href: '/industries/event-management',
    objectionTitle: 'What families & corporate hosts verify',
    objectionBody:
      'Clients planning destination weddings or corporate offsites look for real event execution proof, venue familiarity, and fast confirmation on date availability.',
    statValue: '+140%',
    statLabel: 'Qualified event & wedding inquiries beyond social DMs',
    pillars: [
      {
        title: 'Conversion Architecture',
        desc: 'Curated celebration lookbooks without heavy sliders, paired with clear service scopes and date-check CTAs.',
      },
      {
        title: 'Local & Niche SEO',
        desc: 'High-intent search pages for destination weddings, palace venues, and corporate event production.',
      },
      {
        title: 'Lead Qualification',
        desc: 'Event date, guest count, venue status, and budget tier captured upfront with instant WhatsApp alerts.',
      },
      {
        title: 'Performance & Trust',
        desc: 'Sub-second gallery loading on mobile data, vendor press mentions, and verified client testimonials.',
      },
    ],
  },
  {
    id: 'realestate',
    tabLabel: '04 Real Estate',
    sector: 'Real Estate & Developers',
    href: '/industries/real-estate',
    objectionTitle: 'What property buyers & investors verify',
    objectionBody:
      'Buyers tapping a search or Meta ad check RERA registration, exact location connectivity, carpet area and floor plans, and possession timelines before sharing their number.',
    statValue: '5.2×',
    statLabel: 'Higher site-visit conversion from paid & organic traffic',
    pillars: [
      {
        title: 'Conversion Architecture',
        desc: 'Dedicated project microsites with above-the-fold RERA details, unit filters, and interactive floor plans.',
      },
      {
        title: 'Local & Niche SEO',
        desc: 'Micro-market landing pages targeting 2/3/4 BHK, villa, and commercial searches in your target corridors.',
      },
      {
        title: 'Lead Qualification',
        desc: 'Preferred BHK configuration and site-visit scheduling synced directly into your sales CRM and WhatsApp.',
      },
      {
        title: 'Performance & Trust',
        desc: 'Ad-ready landing pages loading under 1.5s on mobile 4G so paid clicks do not bounce.',
      },
    ],
  },
];

export default function IndustryPlaybookTabs() {
  const [activeId, setActiveId] = useState('healthcare');
  const active = PLAYBOOKS.find((p) => p.id === activeId) || PLAYBOOKS[0];

  return (
    <section
      id="sector-playbook"
      aria-label="Inside Each Sector Playbook"
      className="relative py-20 lg:py-28 bg-[#F8F6F0] text-[#042119]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#B08D3E] uppercase mb-3">
            Sector Architecture
          </div>
          <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[46px] font-medium text-[#042119] leading-[1.1] tracking-tight">
            What actually changes{' '}
            <span className="font-lora italic font-normal text-[#8C6A20]">by industry.</span>
          </h2>
        </div>

        {/* Interactive 4-Tab Bar */}
        <div
          role="tablist"
          aria-label="Select an industry playbook"
          className="flex flex-wrap gap-2.5"
        >
          {PLAYBOOKS.map((tab) => {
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
                    : 'bg-white text-[#042119] border border-[#042119]/12 hover:border-[#042119]/35'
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left (5 cols): Core buyer objection + key deliverable stat */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full">
              <div>
                <div className="font-roboto text-[11px] font-semibold tracking-[0.16em] text-[#B08D3E] uppercase mb-2">
                  {active.sector}
                </div>
                <h3 className="font-roboto text-xl sm:text-2xl font-semibold text-[#042119] leading-snug mb-3">
                  {active.objectionTitle}
                </h3>
                <p className="font-roboto text-sm text-[#42524C] leading-relaxed mb-6">
                  {active.objectionBody}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8F6F0] border border-[#DFC17B]/40 p-5 mb-6 lg:mb-0">
                <div className="font-roboto text-3xl font-bold text-[#042119] leading-none mb-1.5">
                  {active.statValue}
                </div>
                <div className="font-roboto text-xs text-[#42524C] leading-snug mb-4">
                  {active.statLabel}
                </div>
                <Link
                  href={active.href}
                  className="inline-flex items-center gap-1.5 font-roboto text-xs font-semibold text-[#0B5A43] hover:text-[#042119] transition-colors group"
                >
                  <span>Explore {active.sector}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            {/* Right (7 cols): 2x2 Technical Pillars */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {active.pillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="rounded-xl bg-[#F8F6F0]/75 border border-[#042119]/8 p-5"
                >
                  <div className="font-roboto text-[11px] font-semibold tracking-[0.14em] text-[#B08D3E] mb-1.5">
                    0{idx + 1} /
                  </div>
                  <h4 className="font-roboto text-base font-semibold text-[#042119] mb-2">
                    {pillar.title}
                  </h4>
                  <p className="font-roboto text-xs sm:text-sm text-[#42524C] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
