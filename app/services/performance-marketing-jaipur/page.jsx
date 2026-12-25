import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  MessageCircle,
  Target,
  Search,
  Share2,
  Layout,
  Activity,
  Filter,
  ShieldCheck,
} from 'lucide-react';
import JsonLd, {
  buildBreadcrumbs,
  buildServiceSchema,
  buildFaqSchema,
} from '../../../src/components/common/JsonLd';
import { siteConfig } from '@/data/siteConfig';

export const metadata = {
  title: 'Google & Meta Ads Agency in Jaipur',
  description:
    'Performance marketing, Google Search Ads, and Meta Lead Ads in Jaipur with dedicated landing pages, call tracking, and direct ad-account ownership.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/services/performance-marketing-jaipur',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/services/performance-marketing-jaipur',
    siteName: 'Siyara Innovations',
    title: 'Google & Meta Ads Agency in Jaipur | Siyara Innovations',
    description:
      'Performance marketing, Google Search Ads, and Meta Lead Ads in Jaipur with dedicated landing pages, call tracking, and direct ad-account ownership.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Google & Meta Ads Agency in Jaipur · Siyara Innovations',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Google & Meta Ads Agency in Jaipur | Siyara Innovations',
    description:
      'Performance marketing, Google Search Ads, and Meta Lead Ads in Jaipur with dedicated landing pages, call tracking, and direct ad-account ownership.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

const deliverables = [
  {
    icon: Search,
    title: '1. High-Intent Google Search & Call Ads',
    desc: 'Target local buyers actively searching for your service in Jaipur, with exact-match keywords and call-only extensions.',
  },
  {
    icon: Share2,
    title: '2. Meta Lead & Retargeting Campaigns',
    desc: 'Instagram and Facebook campaigns built with clear offers, instant lead forms, and website visitor retargeting.',
  },
  {
    icon: Layout,
    title: '3. Dedicated Fast-Loading Landing Pages',
    desc: 'Never send paid clicks to a slow homepage. We pair campaigns with focused landing pages built to convert mobile traffic.',
  },
  {
    icon: Activity,
    title: '4. GA4, Meta Pixel & WhatsApp Tracking',
    desc: 'Track real phone calls, form submissions, and WhatsApp clicks so every rupee of ad spend ties back to actual enquiries.',
  },
  {
    icon: Filter,
    title: '5. Negative Keyword & Junk-Lead Filtering',
    desc: 'Weekly search-term audits and qualifying form questions that cut irrelevant clicks and low-intent leads.',
  },
  {
    icon: ShieldCheck,
    title: '6. Direct Ad-Account Ownership & Reporting',
    desc: 'You pay Google and Meta directly from your own ad account and receive plain-English weekly cost-per-lead reports.',
  },
];

const sectors = [
  'Clinics & Healthcare',
  'Coaching & Schools',
  'Hotels & Wedding Venues',
  'Real Estate',
  'D2C & Jewellery Brands',
];

const faqs = [
  {
    q: 'Do we pay Google and Meta directly, or does the ad budget go through your agency?',
    a: 'You pay Google and Meta directly from your own company ad account and card. You see every rupee spent in real time, and we charge a separate transparent management fee.',
  },
  {
    q: 'What minimum monthly ad budget works for local lead generation in Jaipur?',
    a: 'For most Jaipur local service categories, ₹15,000 - ₹30,000/month in direct ad spend is enough to gather reliable data and generate steady calls or WhatsApp enquiries.',
  },
  {
    q: 'Do you build landing pages for our Google and Meta ad campaigns?',
    a: 'Yes. Sending paid traffic to a slow generic homepage wastes ad spend. We design fast Next.js landing pages matched directly to each ad group.',
  },
  {
    q: 'How do you track whether ads are generating real phone calls and WhatsApp leads?',
    a: 'We configure GA4 events, Google Ads conversion tags, Meta Pixel events, and UTM parameters on every WhatsApp and form CTA.',
  },
];

export default function PerformanceMarketingJaipurPage() {
  const pageUrl = 'https://www.siyaradigitals.com/services/performance-marketing-jaipur';

  const serviceSchema = {
    ...buildServiceSchema({
      name: 'Performance Marketing, Google Ads and Meta Ads in Jaipur',
      serviceType: 'Performance Marketing & Paid Lead Generation',
      description:
        'Performance marketing, Google Search Ads, and Meta Lead Ads in Jaipur with dedicated landing pages, call tracking, and direct ad-account ownership.',
      url: pageUrl,
    }),
    areaServed: [
      { '@type': 'City', name: 'Jaipur' },
      { '@type': 'State', name: 'Rajasthan' },
      { '@type': 'Country', name: 'India' },
    ],
  };

  const breadcrumbsSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Services', url: 'https://www.siyaradigitals.com/services' },
    { name: 'Google & Meta Ads Agency in Jaipur', url: pageUrl },
  ]);

  const faqSchema = buildFaqSchema(faqs);

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [serviceSchema, breadcrumbsSchema, faqSchema].filter(Boolean),
  };

  return (
    <div className="min-h-screen bg-[#070A09] text-[#F3EFE3] pt-32 pb-24">
      <JsonLd schema={schemaGraph} />

      {/* 1. HERO */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto mb-16 sm:mb-20">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#063C2D]/60 border border-[#0C6B52]/40 mb-6">
            <Target className="w-3.5 h-3.5 text-[#D9B45F]" />
            <span className="text-[11px] font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase">
              Google Search Ads &amp; Meta Lead Ads · Jaipur
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#F3EFE3] leading-[1.08] tracking-tight mb-6">
            Performance Marketing, Google Ads and Meta Ads in Jaipur
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#ECE7D8]/85 leading-relaxed mb-8 font-light max-w-3xl">
            Paid lead generation built around real enquiries, not vanity clicks. You pay Google and Meta directly from your own ad account, and we manage targeting, landing pages, conversion tracking, and weekly cost-per-lead optimization.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <Link
              href="/free-audit"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-xl"
            >
              <span>Audit My Current Ads &amp; Site</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase transition-all duration-300 bg-[#0D1412] hover:bg-[#152D24] border border-[#D9B45F]/40 hover:border-[#D9B45F] text-[#F3EFE4] rounded-full"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. 6 CORE DELIVERABLES */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto mb-16 sm:mb-20">
        <div className="mb-10">
          <span className="text-[11px] font-sans font-semibold tracking-[0.22em] text-[#D9B45F] uppercase block mb-3">
            01 : CORE DELIVERABLES
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            6 Pillars of Our Paid Campaigns
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {deliverables.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 sm:p-7 rounded-2xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#063C2D]/60 border border-[#D9B45F]/30 flex items-center justify-center mb-5 text-[#D9B45F]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl text-[#F3EFE3] mb-3">{item.title}</h3>
                <p className="font-sans text-sm text-[#9D9B91] leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. BEST-FIT JAIPUR SECTORS & LINKS */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto mb-16 sm:mb-20">
        <div className="p-8 sm:p-10 rounded-3xl bg-[#0D1412] border border-[#0C6B52]/35">
          <span className="text-[11px] font-sans font-semibold tracking-[0.22em] text-[#D9B45F] uppercase block mb-3">
            02 : BEST-FIT JAIPUR SECTORS
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] mb-5">
            Where Paid Search &amp; Meta Ads Work Best in Jaipur
          </h2>
          <div className="flex flex-wrap gap-2.5 mb-7">
            {sectors.map((sector) => (
              <span
                key={sector}
                className="px-4 py-2 rounded-full bg-[#063C2D]/50 border border-[#0C6B52]/40 text-xs font-sans text-[#ECE7D8]"
              >
                {sector}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] text-xs font-semibold tracking-[0.14em] uppercase text-[#F3EFE4]"
            >
              <span>View Agency Pricing</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services/google-business-profile-jaipur"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#070A09] hover:bg-[#152D24] border border-[#D9B45F]/40 text-xs font-semibold tracking-[0.14em] uppercase text-[#F3EFE4]"
            >
              <span>Pair With Google Business Profile SEO</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#070A09] hover:bg-[#152D24] border border-[#0C6B52]/50 text-xs font-semibold tracking-[0.14em] uppercase text-[#F3EFE4]"
            >
              <span>Contact Our Team</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. FAQs */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto">
        <div className="mb-10">
          <span className="text-[11px] font-sans font-semibold tracking-[0.22em] text-[#D9B45F] uppercase block mb-3">
            03 : FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            Performance Marketing FAQs
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="p-6 rounded-2xl bg-[#0D1412] border border-[#0C6B52]/30"
            >
              <h3 className="font-serif text-lg text-[#F3EFE3] mb-2.5">{faq.q}</h3>
              <p className="font-sans text-sm text-[#9D9B91] font-light leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
