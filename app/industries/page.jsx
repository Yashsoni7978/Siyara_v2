import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, MessageCircle, Star } from 'lucide-react';
import JsonLd, { buildBreadcrumbs, buildFaqSchema } from '../../src/components/common/JsonLd';
import IndustriesFAQ from '../../src/components/industries/IndustriesFAQ';
import IndustryPlaybookTabs from '../../src/components/industries/IndustryPlaybookTabs';

export const metadata = {
  title: 'Industries We Build For',
  description:
    'Specialized Next.js web design and technical SEO for doctors & clinics, interior designers, event planners, and real estate developers.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/industries',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/industries',
    siteName: 'Siyara Innovations',
    title: 'Industries We Build For | Siyara Innovations',
    description:
      'Specialized Next.js web design and technical SEO for doctors & clinics, interior designers, event planners, and real estate developers.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Industries We Build For · Siyara Innovations',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industries We Build For | Siyara Innovations',
    description:
      'Specialized Next.js web design and technical SEO for doctors & clinics, interior designers, event planners, and real estate developers.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

const INDUSTRY_CARDS = [
  {
    num: '01 /',
    title: 'Healthcare & Clinics',
    audience: 'Clinics, multi-specialty practices & dental centres',
    description:
      'Patient-first clinic platforms engineered for medical credibility, one-tap WhatsApp booking, and local Google Maps visibility.',
    capabilities: ['Patient Intake UX', 'Local Medical SEO', 'WhatsApp Routing'],
    metric: '+3.2× Patient Bookings',
    tag: 'Medical & Clinics',
    image: '/images/blog/clinic-hospital-web-design-jaipur-hero.webp',
    alt: 'Modern medical clinic consultation suite',
    ctaLabel: 'Explore Healthcare Playbook',
    href: '/industries/healthcare',
    variant: 'dark',
  },
  {
    num: '02 /',
    title: 'Interior Design & Architecture',
    audience: 'Residential studios, commercial architects & design firms',
    description:
      'Fast visual storytelling and compressed WebP project galleries crafted for residential studios and commercial architecture firms.',
    capabilities: ['Visual Portfolio Speed', 'Case Study Systems', 'Consultation Briefs'],
    metric: '98/100 Core Web Vitals',
    tag: 'Interior Studios',
    image: '/images/blog/interior-designer-website-guide-hero.webp',
    alt: 'Contemporary luxury living room interior architecture',
    ctaLabel: 'Explore Architecture Playbook',
    href: '/industries/interior-design',
    variant: 'white',
  },
  {
    num: '03 /',
    title: 'Event Management & Weddings',
    audience: 'Luxury wedding planners, corporate events & venues',
    description:
      'High-touch enquiry funnels and editorial lookbooks designed for luxury planners, venues, and experiential event teams.',
    capabilities: ['Editorial Portfolios', 'Date & Budget Capture', 'WhatsApp Quotes'],
    metric: '+140% Qualified Inquiries',
    tag: 'Events & Weddings',
    image: '/images/blog/event-planner-website-design-hero.webp',
    alt: 'Luxury evening courtyard wedding and event celebration decor',
    ctaLabel: 'Explore Events Playbook',
    href: '/industries/event-management',
    variant: 'white',
  },
  {
    num: '04 /',
    title: 'Real Estate & Developers',
    audience: 'Property developers, brokers & luxury residences',
    description:
      'Fast property microsites, mobile floor-plan filters, and CRM-connected lead funnels built for developers and brokerages.',
    capabilities: ['Interactive Unit Views', 'Floor-Plan UX', 'CRM Lead Routing'],
    metric: '5.2× Enquiry Conversion',
    tag: 'Real Estate',
    image: '/images/blog/real-estate-web-design-jaipur-hero.webp',
    alt: 'Contemporary luxury residential villa architecture at golden hour',
    ctaLabel: 'Explore Real Estate Playbook',
    href: '/industries/real-estate',
    variant: 'champagne',
  },
];

const MORE_SECTORS = [
  { label: 'Salons & Aesthetics', href: '/services' },
  { label: 'Jewellery & Luxury', href: '/industries/jewellery-gemstones' },
  { label: 'Coaching & Education', href: '/industries/coaching-education' },
  { label: 'SaaS & B2B Services', href: '/industries/saas-b2b' },
];

const SPECIALIST_ADVANTAGES = [
  {
    num: '01 /',
    title: 'Buyer-Intent Architecture',
    body: 'Patients check doctor credentials and distance, homebuyers inspect floor plans and RERA details, and design clients judge visual quality in seconds. Every layout matches real buying behaviour.',
  },
  {
    num: '02 /',
    title: 'Niche Sector SEO',
    body: 'Instead of chasing broad, low-intent keywords, we build service silos around specific treatments, property micro-markets, and studio specialties with matching Schema.org markup.',
  },
  {
    num: '03 /',
    title: 'Direct Enquiry Qualification',
    body: 'Forms capture budgets, event dates, preferred clinic slots, or unit configurations upfront and route qualified leads directly into WhatsApp or your CRM.',
  },
];

const SECTOR_OUTCOMES = [
  {
    sector: 'Healthcare & Clinics',
    metric: '3.2×',
    label: 'Monthly Patient Appointments',
    summary:
      'Replaced slow brochure pages with doctor-verified treatment silos, MedicalClinic schema, and two-tap WhatsApp booking.',
    ctaLabel: 'View Healthcare Approach',
    href: '/industries/healthcare',
  },
  {
    sector: 'Interior Design',
    metric: '4.1×',
    label: 'Qualified Consultation Requests',
    summary:
      'Built compressed WebP project case studies and budget-filtered enquiry forms that pre-qualify residential and commercial briefs.',
    ctaLabel: 'View Interiors Approach',
    href: '/industries/interior-design',
  },
  {
    sector: 'Real Estate',
    metric: '5.2×',
    label: 'Direct Site-Visit Enquiries',
    summary:
      'Engineered sub-1.5s RERA-ready project microsites with mobile floor-plan filters and instant CRM + WhatsApp routing.',
    ctaLabel: 'View Real Estate Approach',
    href: '/industries/real-estate',
  },
];

const faqs = [
  {
    q: 'Why do you focus on these four industries?',
    a: 'Each of these sectors has distinct buyer trust requirements. A patient looking for a doctor checks credentials and distance, while a homebuyer checks RERA details and floor plans. Focusing on four industries lets us build pages that match how your buyers actually decide.',
  },
  {
    q: 'Do you work with businesses outside these four industries?',
    a: 'Yes. While healthcare, interior design, events, and real estate are our main industry focus, our core web design, technical SEO, branding, and social media services work for B2B firms, D2C brands, and service businesses across India and worldwide.',
  },
  {
    q: 'How does industry-focused SEO differ from generic SEO?',
    a: 'Instead of chasing broad, low-intent keywords, we structure pages around the exact searches your buyers make, like specific treatments, project locations, or design services, and add matching Schema.org markup so Google and AI tools understand what you offer.',
  },
  {
    q: 'How long does an industry-specific website and SEO build take?',
    a: 'Focused single-location clinic, studio, or project microsites usually launch in 2 to 4 weeks. Multi-location healthcare platforms or custom real estate portals with CRM integrations typically take 4 to 6 weeks from briefing to launch.',
  },
  {
    q: 'Can you redesign our existing website without losing current Google rankings?',
    a: 'Yes. Before launching any redesign, we map every existing URL, preserve high-performing page titles and metadata, implement 1-to-1 permanent 301 redirects for any changed slugs, and verify clean indexing in Google Search Console.',
  },
  {
    q: 'Do you handle local SEO and Google Business Profile setup for our city?',
    a: 'Yes. We align your primary and secondary Google Business Profile categories, connect UTM-tracked appointment or enquiry links, structure location pages, and implement LocalBusiness Schema.org markup for your city and service areas.',
  },
];

export default function IndustriesHubPage() {
  const breadcrumbsSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Industries', url: 'https://www.siyaradigitals.com/industries' },
  ]);

  const faqSchema = buildFaqSchema(faqs);

  const fullSchema = {
    '@context': 'https://schema.org',
    '@graph': [breadcrumbsSchema, faqSchema],
  };

  const whatsappUrl =
    'https://wa.me/919587269209?text=Hi%20Siyara%20Innovations%2C%20I%20would%20like%20to%20discuss%20digital%20solutions%20for%20my%20industry.';

  return (
    <div className="bg-[#042119] text-[#F3EFE4] selection:bg-[#063C2D] selection:text-[#DFC17B]">
      <JsonLd schema={fullSchema} />

      {/* ===================================================================== */}
      {/* SECTION 1: HERO (DARK EMERALD #042119 WITH CURVED BOTTOM EDGE)        */}
      {/* ===================================================================== */}
      <section
        aria-label="Industries Hero"
        className="relative pt-32 pb-24 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32 bg-[#042119] text-[#F3EFE4] overflow-hidden"
      >
        {/* Subtle architectural grid lines */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(223, 193, 123, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(223, 193, 123, 0.45) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        {/* Soft ambient emerald glow on the right */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 w-[660px] h-[660px] rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at center, rgba(25, 168, 120, 0.22) 0%, rgba(6, 44, 34, 0.12) 45%, transparent 72%)',
          }}
        />

        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* LEFT COLUMN (6 cols) */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#062C22]/90 border border-[#DFC17B]/30 mb-6">
                <Star className="w-3 h-3 text-[#DFC17B] fill-[#DFC17B]" aria-hidden="true" />
                <span className="font-roboto text-[11px] font-semibold tracking-[0.16em] text-[#DFC17B] uppercase">
                  4 Industries We Build For · India &amp; Global
                </span>
              </div>

              <h1 className="font-roboto text-4xl sm:text-5xl lg:text-[54px] font-medium text-[#FFFFFF] leading-[1.08] tracking-tight mb-5">
                Websites and SEO built for{' '}
                <span className="font-lora italic font-normal text-[#DFC17B]">
                  high-trust industries.
                </span>
              </h1>

              <p className="font-roboto text-sm sm:text-base lg:text-[17px] text-[#C5D2CE] font-normal leading-relaxed max-w-xl mb-8">
                We build custom Next.js websites and high-intent SEO for market-leading firms that
                win clients on reputation, clarity, and fast mobile enquiry flows.
              </p>

              {/* CTA Pair */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto mb-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#DFC17B] hover:bg-[#E7CE93] text-[#042119] font-roboto text-xs sm:text-sm font-bold tracking-[0.04em] transition-all duration-200 shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC17B]"
                >
                  <span>Discuss Your Industry Project</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                </Link>

                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#062C22]/85 hover:bg-[#09382C] border border-white/15 hover:border-[#DFC17B]/45 text-[#F3EFE4] font-roboto text-xs sm:text-sm font-medium tracking-[0.04em] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC17B]"
                >
                  <span>Explore All Services</span>
                  <ArrowDown className="w-4 h-4 stroke-[2]" />
                </Link>
              </div>

              {/* Inline Proof Line */}
              <p className="font-roboto text-xs text-[#9BB0A5] tracking-wide">
                4 Specialised Playbooks &nbsp;·&nbsp; Proven Case Outcomes &nbsp;·&nbsp; 6× Average
                Enquiry Lift
              </p>
            </div>

            {/* RIGHT COLUMN (6 cols): Overlapping 4-Photo Collage + Floating Badges */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-[540px] lg:max-w-none pt-5 pb-10 sm:px-2">
                {/* Top-Right Pill Badge */}
                <div className="flex justify-end mb-3">
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#062C22]/95 border border-[#DFC17B]/35 font-roboto text-[10px] font-semibold tracking-[0.14em] text-[#DFC17B] uppercase shadow-lg">
                    <span>4 Specialized Playbooks</span>
                  </div>
                </div>

                {/* Overlapping 2x2 Real Photo Grid */}
                <div className="grid grid-cols-2 gap-3.5 sm:gap-4 items-start">
                  {/* Photo 1: Interior Design */}
                  <div className="relative aspect-[4/3] rounded-xl border border-white/15 shadow-2xl overflow-hidden bg-[#062C22]">
                    <Image
                      src="/images/blog/interior-designer-website-guide-hero.webp"
                      alt="Interior design studio portfolio showcase"
                      fill
                      priority
                      sizes="(max-width: 768px) 45vw, 260px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#042119]/75 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 font-roboto text-[10px] font-semibold tracking-wider uppercase text-[#F3EFE4]">
                      Interior Design
                    </span>
                  </div>

                  {/* Photo 2: Healthcare */}
                  <div className="relative aspect-[4/3] rounded-xl border border-white/15 shadow-2xl overflow-hidden bg-[#062C22] sm:translate-y-4">
                    <Image
                      src="/images/blog/clinic-hospital-web-design-jaipur-hero.webp"
                      alt="Healthcare clinic consultation suite"
                      fill
                      priority
                      sizes="(max-width: 768px) 45vw, 260px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#042119]/75 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 font-roboto text-[10px] font-semibold tracking-wider uppercase text-[#F3EFE4]">
                      Healthcare
                    </span>
                  </div>

                  {/* Photo 3: Events & Weddings */}
                  <div className="relative aspect-[4/3] rounded-xl border border-white/15 shadow-2xl overflow-hidden bg-[#062C22]">
                    <Image
                      src="/images/blog/event-planner-website-design-hero.webp"
                      alt="Luxury wedding and event celebration decor"
                      fill
                      sizes="(max-width: 768px) 45vw, 260px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#042119]/75 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 font-roboto text-[10px] font-semibold tracking-wider uppercase text-[#F3EFE4]">
                      Events &amp; Weddings
                    </span>
                  </div>

                  {/* Photo 4: Real Estate */}
                  <div className="relative aspect-[4/3] rounded-xl border border-white/15 shadow-2xl overflow-hidden bg-[#062C22] sm:translate-y-4">
                    <Image
                      src="/images/blog/real-estate-web-design-jaipur-hero.webp"
                      alt="Modern architectural real estate property"
                      fill
                      sizes="(max-width: 768px) 45vw, 260px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#042119]/75 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 font-roboto text-[10px] font-semibold tracking-wider uppercase text-[#F3EFE4]">
                      Real Estate
                    </span>
                  </div>
                </div>

                {/* Bottom-Left Glass Card: +184% Enquiry Velocity */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-0 sm:left-0 z-20 w-full sm:w-[205px] rounded-2xl bg-[#062C22]/95 border border-white/15 backdrop-blur-md p-3.5 shadow-2xl">
                  <div className="flex items-baseline justify-between mb-0.5">
                    <span className="font-roboto text-lg font-bold text-white">+184%</span>
                    <span className="font-roboto text-[10px] font-medium text-[#19A878]">
                      90 days
                    </span>
                  </div>
                  <div className="font-roboto text-[11px] text-[#A5B8AA] mb-1.5">
                    Enquiry Velocity
                  </div>
                  <svg viewBox="0 0 180 38" className="w-full h-8" aria-hidden="true">
                    <path
                      d="M 2 34 C 30 32, 52 24, 78 24 C 104 24, 126 12, 176 4 L 176 36 L 2 36 Z"
                      fill="rgba(25, 168, 120, 0.2)"
                    />
                    <path
                      d="M 2 34 C 30 32, 52 24, 78 24 C 104 24, 126 12, 176 4"
                      fill="none"
                      stroke="#19A878"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <circle cx="176" cy="4" r="3" fill="#DFC17B" />
                  </svg>
                </div>

                {/* Bottom-Right Glass Card: 99/100 Core Web Vitals */}
                <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-1 sm:right-2 z-20 rounded-2xl bg-[#062C22]/95 border border-white/15 backdrop-blur-md px-4 py-3 shadow-2xl flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full border-2 border-[#19A878] flex items-center justify-center font-roboto text-xs font-bold text-white">
                    99
                  </div>
                  <div>
                    <div className="font-roboto text-xs font-semibold text-white">99/100</div>
                    <div className="font-roboto text-[10px] text-[#A5B8AA]">Core Web Vitals</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Gentle convex bottom curve transitioning into warm ivory (#F8F6F0) */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none"
        >
          <svg
            viewBox="0 0 1440 56"
            preserveAspectRatio="none"
            className="w-full h-8 sm:h-12 lg:h-14 block"
          >
            <path d="M0,56 L0,20 Q720,64 1440,20 L1440,56 Z" fill="#F8F6F0" />
          </svg>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 2: FOUR INDUSTRIES WE BUILD FOR (WARM IVORY #F8F6F0)          */}
      {/* ===================================================================== */}
      <section
        id="playbooks"
        aria-label="Four industries we build for"
        className="relative py-20 lg:py-28 bg-[#F8F6F0] text-[#042119]"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Split Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div>
              <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#B08D3E] uppercase mb-3">
                Focused Expertise
              </div>
              <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[46px] font-medium text-[#042119] leading-[1.1] tracking-tight">
                Four industries we build for.
              </h2>
            </div>

            <p className="font-roboto text-sm sm:text-base text-[#42524C] max-w-md leading-relaxed">
              We do not use generic templates. Every build is structured around how your specific
              buyers search, compare options, and enquire.
            </p>
          </div>

          {/* 4-Column Editorial Photo-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {INDUSTRY_CARDS.map((card) => {
              const isDark = card.variant === 'dark';
              const isChampagne = card.variant === 'champagne';

              const bodySurface = isDark
                ? 'bg-[#062C22] text-[#F3EFE4] border-[#062C22]'
                : isChampagne
                ? 'bg-[#F5EBD4] text-[#042119] border-[#DFC17B]/40'
                : 'bg-white text-[#042119] border-[#042119]/10';

              return (
                <div
                  key={card.num}
                  className={`rounded-3xl border overflow-hidden flex flex-col shadow-sm hover:shadow-xl transition-shadow duration-200 ${bodySurface}`}
                >
                  {/* 1. Top Real-Photo Header */}
                  <div className="h-44 relative overflow-hidden bg-[#042119] shrink-0">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 310px"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#042119]/50 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#042119]/75 backdrop-blur-sm border border-white/15 font-roboto text-[10px] font-medium text-[#F3EFE4]">
                      {card.tag}
                    </span>
                  </div>

                  {/* 2. Overlapping Champagne-Gold Metric Pill */}
                  <div className="-mt-4 relative z-10 mx-5">
                    <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#DFC17B] text-[#042119] font-roboto text-xs font-bold shadow-md">
                      {card.metric}
                    </span>
                  </div>

                  {/* 3. Card Body */}
                  <div className="p-6 pt-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div
                        className={`font-roboto text-xs font-semibold tracking-[0.12em] mb-1.5 ${
                          isDark ? 'text-[#DFC17B]' : 'text-[#9A782D]'
                        }`}
                      >
                        {card.num}
                      </div>

                      <h3
                        className={`font-roboto text-lg font-semibold leading-snug mb-1.5 ${
                          isDark ? 'text-white' : 'text-[#042119]'
                        }`}
                      >
                        {card.title}
                      </h3>

                      <p
                        className={`font-roboto text-[11px] font-medium mb-3 ${
                          isDark ? 'text-[#DFC17B]/90' : 'text-[#6A5A32]'
                        }`}
                      >
                        {card.audience}
                      </p>

                      <p
                        className={`font-roboto text-xs sm:text-[13px] leading-relaxed mb-4 ${
                          isDark ? 'text-[#C5D2CE]' : 'text-[#42524C]'
                        }`}
                      >
                        {card.description}
                      </p>

                      <p
                        className={`font-roboto text-[11px] leading-relaxed mb-5 pt-3 border-t ${
                          isDark
                            ? 'text-[#A5B8AA] border-white/10'
                            : 'text-[#5C6B65] border-[#042119]/10'
                        }`}
                      >
                        {card.capabilities.join(' · ')}
                      </p>
                    </div>

                    <Link
                      href={card.href}
                      className={`inline-flex items-center gap-1.5 font-roboto text-xs font-semibold transition-colors group ${
                        isDark
                          ? 'text-[#DFC17B] hover:text-white'
                          : 'text-[#042119] hover:text-[#0B5A43]'
                      }`}
                    >
                      <span>{card.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* More Sectors Bar */}
          <div className="mt-10 rounded-xl bg-[#F3ECE0] border border-[#DFC17B]/30 px-6 py-4 flex flex-wrap items-center justify-center gap-3">
            <span className="font-roboto text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5A5343] mr-1">
              More sectors we also serve:
            </span>
            {MORE_SECTORS.map((sector) => (
              <Link
                key={sector.label}
                href={sector.href}
                className="px-3.5 py-1.5 rounded-full bg-white hover:bg-[#062C22] text-[#042119] hover:text-[#F3EFE4] border border-[#042119]/10 font-roboto text-xs font-medium transition-colors"
              >
                {sector.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 3: THE SPECIALIST ADVANTAGE (DARK EMERALD #042119)            */}
      {/* ===================================================================== */}
      <section
        aria-label="The Specialist Advantage"
        className="relative py-20 lg:py-24 bg-[#042119] text-[#F3EFE4] border-y border-white/10 overflow-hidden"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="max-w-2xl mb-12 sm:mb-14">
            <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#DFC17B] uppercase mb-3">
              The Specialist Advantage
            </div>
            <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#FFFFFF] leading-[1.1] tracking-tight">
              Why industry-specific builds{' '}
              <span className="font-lora italic font-normal text-[#DFC17B]">
                outperform templates.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SPECIALIST_ADVANTAGES.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl bg-[#062C22]/70 border border-white/10 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="font-roboto text-xs font-semibold tracking-[0.14em] text-[#DFC17B] mb-2">
                    {item.num}
                  </div>
                  <h3 className="font-roboto text-lg sm:text-xl font-semibold text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="font-roboto text-sm text-[#C5D2CE] leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 4: INSIDE EACH SECTOR PLAYBOOK (WARM IVORY #F8F6F0)           */}
      {/* ===================================================================== */}
      <IndustryPlaybookTabs />

      {/* ===================================================================== */}
      {/* SECTION 5: SECTOR OUTCOMES PROOF BAND (DEEP EMERALD #042119)          */}
      {/* ===================================================================== */}
      <section
        aria-label="Proven Sector Impact"
        className="relative py-20 lg:py-28 bg-[#042119] text-[#F3EFE4] border-y border-white/10 overflow-hidden"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="max-w-2xl mb-12 sm:mb-14">
            <div className="font-roboto text-xs font-semibold tracking-[0.2em] text-[#DFC17B] uppercase mb-3">
              Proven Sector Impact
            </div>
            <h2 className="font-roboto text-3xl sm:text-4xl lg:text-[46px] font-medium text-[#FFFFFF] leading-[1.1] tracking-tight">
              Built for measurable{' '}
              <span className="font-lora italic font-normal text-[#DFC17B]">pipeline growth.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SECTOR_OUTCOMES.map((item) => (
              <div
                key={item.sector}
                className="rounded-2xl bg-[#062C22]/70 border border-white/10 hover:border-[#DFC17B]/40 p-7 flex flex-col justify-between transition-colors duration-200"
              >
                <div>
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#042119] border border-[#DFC17B]/30 font-roboto text-[11px] font-semibold tracking-[0.12em] text-[#DFC17B] uppercase mb-6">
                    {item.sector}
                  </div>

                  <div className="mb-3">
                    <div className="font-roboto text-3xl lg:text-4xl font-semibold text-[#DFC17B] tracking-tight leading-none">
                      {item.metric}
                    </div>
                    <div className="font-roboto text-lg font-medium text-[#F3EFE4] tracking-tight mt-1.5">
                      {item.label}
                    </div>
                  </div>

                  <p className="font-roboto text-sm text-[#C5D2CE] leading-relaxed mb-8">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 font-roboto text-xs sm:text-sm font-semibold text-[#DFC17B] hover:text-white transition-colors group"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 6: INDUSTRY FAQS (SOFT SAND #F3EFE6)                          */}
      {/* ===================================================================== */}
      <IndustriesFAQ faqs={faqs} />

      {/* ===================================================================== */}
      {/* SECTION 5: BOTTOM CTA (FULL-BLEED DARK EMERALD #042119)               */}
      {/* ===================================================================== */}
      <section
        aria-label="Start Your Industry Project"
        className="relative py-20 lg:py-24 bg-[#042119] text-[#F3EFE4] border-t border-white/10 overflow-hidden"
      >
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#062C22]/90 border border-[#DFC17B]/30 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DFC17B]" aria-hidden="true" />
            <span className="font-roboto text-[11px] font-semibold tracking-[0.18em] text-[#DFC17B] uppercase">
              Tailored Sector Builds
            </span>
          </div>

          <h2 className="font-roboto text-3xl sm:text-5xl lg:text-[52px] font-medium text-[#FFFFFF] leading-[1.08] tracking-tight mb-5">
            Don&apos;t see your{' '}
            <span className="font-lora italic font-normal text-[#DFC17B]">industry listed?</span>
          </h2>

          <p className="font-roboto text-sm sm:text-base text-[#C5D2CE] max-w-xl mx-auto leading-relaxed mb-9">
            Message us on WhatsApp with your website link or business model, and we will tell you
            honestly how we can help.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#DFC17B] hover:bg-[#E7CE93] text-[#042119] font-roboto text-xs sm:text-sm font-bold tracking-[0.04em] transition-all duration-200 shadow-lg hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Discuss Your Industry on WhatsApp</span>
              <ArrowRight className="w-4 h-4 stroke-[2.2]" />
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#062C22]/85 hover:bg-[#09382C] border border-white/15 hover:border-[#DFC17B]/45 text-[#F3EFE4] font-roboto text-xs sm:text-sm font-medium tracking-[0.04em] transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Book a Discovery Call</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
