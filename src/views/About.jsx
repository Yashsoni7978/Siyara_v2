'use client';

import React, { useEffect } from 'react';
import AboutHero from '../components/about/AboutHero.jsx';
import OurStory from '../components/about/OurStory.jsx';
import CompanyStory from '../components/about/CompanyStory.jsx';
import WhySiyara from '../components/about/WhySiyara.jsx';
import AboutComparison from '../components/about/AboutComparison.jsx';
import MissionVision from '../components/about/MissionVision.jsx';
import SelectedWork from '../components/about/SelectedWork.jsx';
import FAQ from '../components/about/FAQ.jsx';
import AboutCTA from '../components/about/AboutCTA.jsx';

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#042119] text-[#F3EFE4] selection:bg-[#063C2D] selection:text-[#DFC17B]">
      {/* 01. HERO (DARK EMERALD #042119) */}
      <AboutHero />

      {/* 02. MANIFESTO & METRICS (WARM IVORY #F8F6F0) */}
      <OurStory />

      {/* 03. COMPANY STORY (WARM IVORY #F8F6F0) */}
      <CompanyStory />

      {/* 04. FOUR PRINCIPLES (DEEP EMERALD #042119) */}
      <WhySiyara />

      {/* 05. HOW WE COMPARE (WARM IVORY #F8F6F0) */}
      <AboutComparison />

      {/* 06. JAIPUR ROOTS & MILESTONES (DEEP EMERALD #042119) */}
      <MissionVision />

      {/* 07. SELECTED WORK & FAQS (SOFT SAND #F3EFE6) */}
      <section
        aria-label="Selected Work and Frequently Asked Questions"
        className="py-20 lg:py-24 bg-[#F3EFE6] text-[#042119]"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          <SelectedWork />
          <FAQ />
        </div>
      </section>

      {/* 08. BOTTOM CTA (DEEP EMERALD #042119) */}
      <AboutCTA />
    </div>
  );
}
