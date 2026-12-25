import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  MessageCircle,
  GraduationCap,
  BookOpen,
  MapPin,
  Webhook,
  ShieldCheck,
  Search,
  Building2,
} from 'lucide-react';
import JsonLd, { buildBreadcrumbs, buildServiceSchema, buildFaqSchema } from '../../../src/components/common/JsonLd';
import { siteConfig } from '@/data/siteConfig';

export const metadata = {
  title: 'Coaching & School Web Agency Jaipur',
  description:
    'Admission-funnel websites, Google Map Pack SEO, and WhatsApp lead CRMs for coaching institutes & schools in Jaipur by Siyara Innovations.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/industries/coaching-education',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/industries/coaching-education',
    siteName: 'Siyara Innovations',
    title: 'Coaching & School Web Agency Jaipur | Siyara Innovations',
    description:
      'Admission-funnel websites, Google Map Pack SEO, and WhatsApp lead CRMs for coaching institutes & schools in Jaipur by Siyara Innovations.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Coaching & School Web Agency Jaipur · Siyara Innovations',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Coaching & School Web Agency Jaipur | Siyara Innovations',
    description:
      'Admission-funnel websites, Google Map Pack SEO, and WhatsApp lead CRMs for coaching institutes & schools in Jaipur by Siyara Innovations.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

const deliverables = [
  {
    icon: BookOpen,
    title: '1. Course & Batch Admission Websites',
    desc: 'Clean, mobile-first pages for fee inquiries, scholarship tests, demo-class bookings, and faculty profiles.',
  },
  {
    icon: MapPin,
    title: '2. Locality-Targeted Google Business Profile SEO',
    desc: 'Ranking in Jaipur Map Pack results across Jhotwara, Mansarovar, Vaishali Nagar, Gopalpura, Malviya Nagar, and Vidyadhar Nagar.',
  },
  {
    icon: Webhook,
    title: '3. Counselor CRM & WhatsApp Lead Automation',
    desc: 'Routing demo-class and admission inquiries directly to counselors with stale-lead reminders and call tracking.',
  },
  {
    icon: ShieldCheck,
    title: '4. Parent-Friendly Speed & Trust Signals',
    desc: 'Verified student results, clear batch schedules, and structured FAQ pages that answer parent questions immediately.',
  },
  {
    icon: Search,
    title: '5. Local SEO & GEO Content Silos',
    desc: 'Course-specific and exam-specific pages structured for Google Search and AI Overviews.',
  },
  {
    icon: Building2,
    title: '6. Multi-Branch & Franchise Scalability',
    desc: 'Unified brand structure supporting multiple Jaipur branches with dedicated location pages and GBP listings.',
  },
];

const workflowSteps = [
  {
    step: '01',
    title: 'Admission Funnel Audit',
    desc: 'We review your current course pages, demo-class forms, and how parents or students search in your Jaipur catchment.',
  },
  {
    step: '02',
    title: 'Course & Branch Pages',
    desc: 'We design fast mobile-first course pages, batch schedules, and dedicated branch pages ready before admissions peak.',
  },
  {
    step: '03',
    title: 'GBP, SEO & Counselor CRM',
    desc: 'We optimize your Google Business Profiles, add structured FAQs, and route admission leads directly to counselors.',
  },
  {
    step: '04',
    title: 'Batch-Season Reporting',
    desc: 'We track Map Pack calls, demo-class bookings, and cost per admission enquiry across every branch.',
  },
];

const faqs = [
  {
    q: 'How can a coaching institute rank in the top 3 Google Maps results in its Jaipur locality?',
    a: 'Locking the exact primary category, listing all courses in the GBP Services tab, targeting specific Jaipur localities like Gopalpura, Mansarovar, or Jhotwara, and earning steady student/parent reviews with timely replies drives top-3 Map Pack placement.',
  },
  {
    q: 'Can you connect admission inquiry forms directly to our counselors on WhatsApp and a CRM?',
    a: 'Yes. Demo-class bookings and fee enquiries can route straight into a custom counselor CRM with instant WhatsApp notifications, daily follow-up queues, and stale-lead alerts.',
  },
  {
    q: 'Do you build websites for multi-branch coaching institutes or K-12 schools?',
    a: 'Yes. We build clean multi-branch architectures with dedicated location pages, branch-specific Google Maps embeds, and matching Google Business Profile links.',
  },
  {
    q: 'How long does it take to launch an admission-ready website before a new academic session?',
    a: 'A focused coaching or school website typically launches in 2 to 5 weeks depending on course count and branch pages, with GBP and CRM integrations ready before admissions open.',
  },
];

export default function CoachingEducationIndustryPage() {
  const pageUrl = 'https://www.siyaradigitals.com/industries/coaching-education';

  const breadcrumbsSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Industries', url: 'https://www.siyaradigitals.com/industries' },
    { name: 'Coaching & Education', url: pageUrl },
  ]);

  const serviceSchema = {
    ...buildServiceSchema({
      name: 'Websites, Local SEO & Admission Funnels for Coaching Institutes & Schools',
      serviceType: 'Education Website Design, Local SEO & Admission CRM',
      description:
        'Admission-funnel websites, Google Map Pack SEO, and WhatsApp lead CRMs for coaching institutes & schools in Jaipur by Siyara Innovations.',
      url: pageUrl,
    }),
    areaServed: [
      { '@type': 'City', name: 'Jaipur' },
      { '@type': 'State', name: 'Rajasthan' },
      { '@type': 'Country', name: 'India' },
    ],
  };

  const faqSchema = buildFaqSchema(faqs);

  const fullSchema = {
    '@context': 'https://schema.org',
    '@graph': [breadcrumbsSchema, serviceSchema, faqSchema],
  };

  return (
    <div className="bg-[#070A09] text-[#F3EFE3] min-h-screen pt-24 sm:pt-32 pb-20 sm:pb-24 selection:bg-[#071E18] selection:text-[#D9B45F]">
      <JsonLd schema={fullSchema} />

      {/* 1. HERO SECTION */}
      <section className="relative px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto mb-16 sm:mb-20">
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-[600px] h-[320px] bg-gradient-to-b from-[#18A982]/15 via-[#071E18]/30 to-transparent blur-3xl pointer-events-none rounded-full" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D9B45F]/30 bg-[#071E18]/60 backdrop-blur-md mb-5 sm:mb-6">
            <span className="w-2 h-2 rounded-full bg-[#D9B45F] animate-pulse" />
            <span className="text-[10px] sm:text-xs font-semibold tracking-[0.18em] sm:tracking-[0.2em] text-[#D9B45F] uppercase">
              COACHING &amp; EDUCATION · JAIPUR &amp; INDIA
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#F3EFE3] leading-[1.15] mb-5 sm:mb-6 break-words">
            Websites, Local SEO &amp; Admission Funnels for Coaching Institutes &amp; Schools
          </h1>

          <p className="font-sans text-sm sm:text-lg text-[#9D9B91] max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-light">
            Built for Jaipur coaching centres, tuition institutes, K–12 schools, and test-prep academies looking to fill batches year-round through Google Maps, organic search, and fast counselor follow-ups.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 hover:-translate-y-0.5 min-h-[44px] bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-xl hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <span>Plan Your Admission Funnel</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase transition-all duration-300 min-h-[44px] bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-lg hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. 6 INDUSTRY DELIVERABLES */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-6xl mx-auto mb-16 sm:mb-24">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase mb-2 block">
            CORE DELIVERABLES
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            Six capabilities built to drive student admissions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {deliverables.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 sm:p-8 rounded-2xl bg-[#0D1412] border border-[#0C6B52]/40 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#063C2D] border border-[#D9B45F]/30 flex items-center justify-center text-[#D9B45F] mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl text-[#F3EFE3] font-normal mb-3">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9D9B91] leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. 4-STEP DELIVERY WORKFLOW */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-6xl mx-auto mb-16 sm:mb-24">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase mb-2 block">
            DELIVERY WORKFLOW
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            From website audit to full-batch admissions
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {workflowSteps.map((step) => (
            <div
              key={step.step}
              className="p-6 rounded-2xl bg-[#0B110F] border border-[#D9B45F]/25"
            >
              <span className="text-xs font-mono font-bold text-[#D9B45F] block mb-3">
                {step.step}
              </span>
              <h3 className="font-serif text-lg text-[#F3EFE3] mb-2">{step.title}</h3>
              <p className="text-xs sm:text-sm text-[#9D9B91] leading-relaxed font-light">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FREQUENTLY ASKED QUESTIONS */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto mb-16 sm:mb-24">
        <div className="text-center mb-10 sm:mb-12">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase mb-2 block">
            COMMON QUESTIONS
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] font-normal">
            Questions from coaching institutes &amp; schools
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="p-5 sm:p-6 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30">
              <h3 className="font-serif text-base sm:text-lg text-[#F3EFE3] font-normal mb-2">
                {faq.q}
              </h3>
              <p className="text-xs sm:text-sm text-[#9D9B91] leading-relaxed font-light">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. RELATED SERVICES, PRICING & GUIDES */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto mb-16 sm:mb-24">
        <div className="text-center mb-8">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase mb-2 block">
            RELATED RESOURCES
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] font-normal">
            Pricing, services &amp; guides
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/pricing"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors mb-2">
              Transparent Agency Pricing &amp; Packages
            </h3>
            <p className="text-xs text-[#9D9B91] font-light leading-relaxed">
              Compare ₹ bands for institute websites, local SEO, and counselor CRM setups.
            </p>
          </Link>

          <Link
            href="/services/google-business-profile-jaipur"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors mb-2">
              Google Business Profile SEO Jaipur
            </h3>
            <p className="text-xs text-[#9D9B91] font-light leading-relaxed">
              Rank branches in Jhotwara, Mansarovar, Gopalpura, and Vaishali Nagar Map Packs.
            </p>
          </Link>

          <Link
            href="/services/ai-automation-crm"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors mb-2">
              AI Automation &amp; Custom CRM
            </h3>
            <p className="text-xs text-[#9D9B91] font-light leading-relaxed">
              Route demo-class and scholarship enquiries straight to your admission counselors.
            </p>
          </Link>

          <Link
            href="/insights/google-business-profile-optimization-jaipur-2027"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors mb-2">
              Google Business Profile Optimization in Jaipur (2027)
            </h3>
            <p className="text-xs text-[#9D9B91] font-light leading-relaxed">
              Our 6-step GBP checklist for categories, review replies, and UTM tracking.
            </p>
          </Link>
        </div>
      </section>

      {/* 6. CLOSING CTA */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#063C2D] via-[#071E18] to-[#070A09] border border-[#D9B45F]/40 text-center relative overflow-hidden shadow-2xl">
          <GraduationCap className="w-8 h-8 text-[#D9B45F] mx-auto mb-4" />
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal mb-4">
            Ready to fill your next batch with steady local enquiries?
          </h2>
          <p className="font-sans text-xs sm:text-base text-[#ECE7D8]/80 max-w-xl mx-auto mb-8 font-light leading-relaxed">
            Message us on WhatsApp with your institute name or website link, and we will share clear next steps before admissions open.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 hover:-translate-y-0.5 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-xl hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <span>Request a Proposal</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase transition-all duration-300 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-lg hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
