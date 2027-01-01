'use client';

import React, { useEffect } from 'react';
import ServicesHero from '../components/services/ServicesHero.jsx';
import ServicesDisciplines from '../components/services/ServicesDisciplines.jsx';
import ServicesCapabilities from '../components/services/ServicesCapabilities.jsx';
import ServicesDeliverables from '../components/services/ServicesDeliverables.jsx';
import ServicesEngagement from '../components/services/ServicesEngagement.jsx';
import ServicesProcess from '../components/services/ServicesProcess.jsx';
import ServicesFAQ from '../components/services/ServicesFAQ.jsx';
import ServicesCTA from '../components/services/ServicesCTA.jsx';

export default function Services() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#042119] text-[#F3EFE4] selection:bg-[#063C2D] selection:text-[#DFC17B]">
      {/* 01. ASYMMETRIC SPLIT HERO (DARK EMERALD #042119) */}
      <ServicesHero />

      {/* 02. FOUR FOCUSED SERVICES (WARM IVORY #F8F6F0) */}
      <ServicesDisciplines />

      {/* 03. SPECIALIZED CAPABILITIES (DEEP EMERALD #042119) */}
      <ServicesCapabilities />

      {/* 04. DELIVERABLES BREAKDOWN (WARM IVORY #F8F6F0) */}
      <ServicesDeliverables />

      {/* 05. ENGAGEMENT MODELS (DEEP EMERALD #042119) */}
      <ServicesEngagement />

      {/* 06. OUR PROCESS 6-STEP TIMELINE (WARM IVORY #F8F6F0) */}
      <ServicesProcess />

      {/* 07. METRICS STRIP & FAQS (SOFT SAND #F3EFE6) */}
      <ServicesFAQ />

      {/* 08. BOTTOM CTA (DARK EMERALD #042119) */}
      <ServicesCTA />
    </div>
  );
}
