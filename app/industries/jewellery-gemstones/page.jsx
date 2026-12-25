import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  MessageCircle,
  Gem,
  Eye,
  ShoppingBag,
  Globe,
  Webhook,
  MapPin,
  Sparkles,
} from 'lucide-react';
import JsonLd, { buildBreadcrumbs, buildServiceSchema, buildFaqSchema } from '../../../src/components/common/JsonLd';
import { siteConfig } from '@/data/siteConfig';

export const metadata = {
  title: 'Jewellery & Gemstone Web Agency Jaipur',
  description:
    'Luxury jewellery & gemstone websites, D2C e-commerce, and international SEO/GEO in Jaipur by Siyara Innovations. Built for Johari Bazar & export brands.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/industries/jewellery-gemstones',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/industries/jewellery-gemstones',
    siteName: 'Siyara Innovations',
    title: 'Jewellery & Gemstone Web Agency Jaipur | Siyara Innovations',
    description:
      'Luxury jewellery & gemstone websites, D2C e-commerce, and international SEO/GEO in Jaipur by Siyara Innovations. Built for Johari Bazar & export brands.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Jewellery & Gemstone Web Agency Jaipur · Siyara Innovations',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jewellery & Gemstone Web Agency Jaipur | Siyara Innovations',
    description:
      'Luxury jewellery & gemstone websites, D2C e-commerce, and international SEO/GEO in Jaipur by Siyara Innovations. Built for Johari Bazar & export brands.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

const deliverables = [
  {
    icon: Eye,
    title: '1. Luxury Visual Catalogues & Zoom Galleries',
    desc: 'Fast-loading WebP showcases engineered for macro gemstone clarity without slowing down mobile LCP on 4G networks.',
  },
  {
    icon: ShoppingBag,
    title: '2. D2C E-Commerce & B2B Export Portals',
    desc: 'Razorpay/UPI, COD, GST invoicing, and inquiry-first wholesale or export quote workflows tailored for Indian and global buyers.',
  },
  {
    icon: Globe,
    title: '3. International & Local SEO + GEO',
    desc: 'Ranking for high-intent buyer searches across India, US, UK, and UAE—plus clean schema for ChatGPT and Perplexity discovery.',
  },
  {
    icon: Webhook,
    title: '4. WhatsApp Catalogue & Custom CRM Sync',
    desc: 'Capturing bridal and wholesale inquiries directly into a structured CRM pipeline with instant WhatsApp follow-ups.',
  },
  {
    icon: MapPin,
    title: '5. Google Business Profile & Showroom Map Pack',
    desc: 'Dominating local Jaipur searches for Johari Bazar, MI Road, Vaishali Nagar, and C-Scheme showrooms.',
  },
  {
    icon: Sparkles,
    title: '6. Brand Identity & Packaging Systems',
    desc: 'Cohesive typography, certification badges, and editorial lookbooks that justify premium pricing.',
  },
];

const workflowSteps = [
  {
    step: '01',
    title: 'Catalogue & Buyer Audit',
    desc: 'We review your SKU structure, bridal vs. wholesale buyer journeys, and current search rankings across local and export markets.',
  },
  {
    step: '02',
    title: 'Luxury UI & Speed Build',
    desc: 'We design clean WebP/AVIF visual catalogues and inquiry or checkout flows tested on mid-range mobile devices.',
  },
  {
    step: '03',
    title: 'SEO, GEO & CRM Integration',
    desc: 'We configure Product and LocalBusiness Schema.org markup, WhatsApp webhooks, and custom CRM pipeline routing.',
  },
  {
    step: '04',
    title: 'Launch & Showroom Growth',
    desc: 'We sync your Google Business Profile, verify Search Console indexing, and track bridal, D2C, and export enquiries.',
  },
];

const faqs = [
  {
    q: 'Can you build an inquiry-only jewellery catalogue without public prices?',
    a: 'Yes. Many Polki, Kundan, bridal, and B2B gemstone exporters prefer an inquiry-first catalogue. We build filterable collection pages with macro zoom, certification details, and one-tap WhatsApp or CRM quote requests without exposing public pricing.',
  },
  {
    q: 'How do you keep high-resolution gemstone photos fast on mobile networks?',
    a: 'We convert and serve macro photography in compressed WebP/AVIF formats with responsive srcSet sizing, lazy loading for below-the-fold galleries, and fixed aspect ratios so mobile pages stay fast without losing visual detail.',
  },
  {
    q: 'Can you integrate WhatsApp lead capture and a custom CRM for our sales team?',
    a: 'Yes. Every enquiry from your website, D2C checkout, or bridal appointment form can route straight into a custom Next.js + PostgreSQL CRM with instant WhatsApp alerts and follow-up reminders.',
  },
  {
    q: 'Do you help Jaipur jewellery exporters rank for international wholesale buyers?',
    a: 'Yes. We structure export-focused collection pages, clean server-rendered HTML, Schema.org markup, and GEO signals so international buyers in the US, UK, and UAE find your brand on Google Search and AI answer tools.',
  },
];

export default function JewelleryGemstonesIndustryPage() {
  const pageUrl = 'https://www.siyaradigitals.com/industries/jewellery-gemstones';

  const breadcrumbsSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Industries', url: 'https://www.siyaradigitals.com/industries' },
    { name: 'Jewellery & Gemstones', url: pageUrl },
  ]);

  const serviceSchema = {
    ...buildServiceSchema({
      name: 'Web Design, E-Commerce & SEO for Jewellery & Gemstone Brands in Jaipur',
      serviceType: 'Jewellery Website Design, E-Commerce & SEO',
      description:
        'Luxury jewellery & gemstone websites, D2C e-commerce, and international SEO/GEO in Jaipur by Siyara Innovations. Built for Johari Bazar & export brands.',
      url: pageUrl,
    }),
    areaServed: [
      { '@type': 'City', name: 'Jaipur' },
      { '@type': 'Country', name: 'India' },
      'Worldwide',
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
              JEWELLERY &amp; GEMSTONES · JAIPUR &amp; EXPORT
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#F3EFE3] leading-[1.15] mb-5 sm:mb-6 break-words">
            Web Design, E-Commerce &amp; SEO for Jewellery &amp; Gemstone Brands in Jaipur
          </h1>

          <p className="font-sans text-sm sm:text-lg text-[#9D9B91] max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-light">
            Jaipur jewellers, gemstone exporters, and D2C Polki, Kundan, and silver brands need luxury catalogues that load fast on mobile, capture international wholesale inquiries, and support UPI or global checkout without template bloat.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 hover:-translate-y-0.5 min-h-[44px] bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-xl hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <span>Scope Your Jewellery Website</span>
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
            Six capabilities built for jewellery &amp; gemstone brands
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
            From showroom catalogue to global &amp; local enquiries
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
            Questions from Jaipur jewellery &amp; export brands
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
              Clear ₹ bands for D2C e-commerce, custom websites, SEO, and CRM integrations.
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
              Route bridal and wholesale catalogue enquiries straight into a custom CRM with WhatsApp alerts.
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
              Rank showrooms across Johari Bazar, MI Road, Vaishali Nagar, and C-Scheme in the Map Pack.
            </p>
          </Link>

          <Link
            href="/insights/website-development-cost-jaipur-2027"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors mb-2">
              Website Development Cost in Jaipur (2027)
            </h3>
            <p className="text-xs text-[#9D9B91] font-light leading-relaxed">
              Compare 2027 ₹ pricing for custom catalogues, D2C stores, and maintenance costs.
            </p>
          </Link>
        </div>
      </section>

      {/* 6. CLOSING CTA */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#063C2D] via-[#071E18] to-[#070A09] border border-[#D9B45F]/40 text-center relative overflow-hidden shadow-2xl">
          <Gem className="w-8 h-8 text-[#D9B45F] mx-auto mb-4" />
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal mb-4">
            Ready to showcase your collection online without slowing down mobile?
          </h2>
          <p className="font-sans text-xs sm:text-base text-[#ECE7D8]/80 max-w-xl mx-auto mb-8 font-light leading-relaxed">
            Share your current site or catalogue goals, and we will reply with a clear scope and timeline.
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
