import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, MessageCircle, MapPin, Globe2 } from 'lucide-react';
import JsonLd, {
  buildBreadcrumbs,
  buildServiceSchema,
  buildFaqSchema,
} from '../../src/components/common/JsonLd';
import { siteConfig } from '@/data/siteConfig';

export const metadata = {
  title: 'Digital Marketing Agency in Rajasthan',
  description:
    'Siyara Innovations is a Jaipur-based web development, SEO, GEO, and AI automation agency serving brands across Udaipur, Jodhpur, Ajmer, Kota & Pushkar.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/digital-marketing-agency-rajasthan',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/digital-marketing-agency-rajasthan',
    siteName: 'Siyara Innovations',
    title: 'Digital Marketing Agency in Rajasthan | Siyara Innovations',
    description:
      'Siyara Innovations is a Jaipur-based web development, SEO, GEO, and AI automation agency serving brands across Udaipur, Jodhpur, Ajmer, Kota & Pushkar.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Digital Marketing Agency in Rajasthan · Siyara Innovations',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Marketing Agency in Rajasthan | Siyara Innovations',
    description:
      'Siyara Innovations is a Jaipur-based web development, SEO, GEO, and AI automation agency serving brands across Udaipur, Jodhpur, Ajmer, Kota & Pushkar.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

const rajasthanMarkets = [
  {
    city: 'Jaipur (HQ — Jhotwara & Mansarovar)',
    focus: 'Clinics, Jewellery & Gemstones, Real Estate, Coaching & B2B Agencies',
    desc: 'Our home base in Jaipur for custom Next.js builds, Map Pack SEO, and in-person strategy sessions.',
  },
  {
    city: 'Udaipur',
    focus: 'Luxury Hotels, Heritage Resorts & Destination Wedding Venues',
    desc: 'Direct-booking hotel websites and high-intent destination wedding SEO that reduces OTA commission dependency.',
  },
  {
    city: 'Jodhpur',
    focus: 'Handicrafts, Furniture Exporters & Boutique Hospitality',
    desc: 'International B2B export catalogues, fast mobile storefronts, and global search visibility.',
  },
  {
    city: 'Ajmer & Pushkar',
    focus: 'Resorts, Clinics, Educational Trusts & Local Services',
    desc: 'Regional Google Business Profile optimization and fast enquiry websites for hospitality and healthcare.',
  },
  {
    city: 'Kota',
    focus: 'Coaching Institutes, Hostels & EdTech Admissions',
    desc: 'High-speed admission funnels, parent enquiry WhatsApp workflows, and counselor CRMs.',
  },
  {
    city: 'Bikaner & Alwar',
    focus: 'Manufacturing, Industrial Suppliers & Regional Retail',
    desc: 'Clean B2B product catalogues, technical SEO, and lead capture systems for industrial growth.',
  },
];

const faqs = [
  {
    q: 'Do you work with businesses outside Jaipur in Udaipur, Jodhpur, or Kota?',
    a: 'Yes. While Siyara Innovations is headquartered in Jaipur, we serve businesses across Udaipur, Jodhpur, Ajmer, Pushkar, Kota, Bikaner, Alwar, and pan-India with structured remote onboarding and milestone reporting.',
  },
  {
    q: 'How do you handle project onboarding and reporting for outstation Rajasthan clients?',
    a: 'Every project starts with a video discovery call, a written itemized scope, a live staging URL you can review on your phone, and weekly progress updates on WhatsApp and Google Meet.',
  },
  {
    q: 'Which Rajasthan industries does Siyara Innovations specialize in?',
    a: 'We specialize in healthcare clinics, hotels and wedding resorts, jewellery and gemstone exporters, coaching institutes, interior designers, real estate developers, and B2B manufacturers.',
  },
  {
    q: 'Can you manage multi-city SEO and Google Business Profiles across Rajasthan?',
    a: 'Yes. We structure dedicated city and locality landing pages alongside multi-location Google Business Profile optimization and UTM call/click tracking.',
  },
];

export default function DigitalMarketingAgencyRajasthanPage() {
  const pageUrl = 'https://www.siyaradigitals.com/digital-marketing-agency-rajasthan';

  const serviceSchema = buildServiceSchema({
    name: 'Web Development, SEO & Digital Marketing Agency in Rajasthan',
    description:
      'Siyara Innovations is a Jaipur-based web development, SEO, GEO, and AI automation agency serving brands across Udaipur, Jodhpur, Ajmer, Kota & Pushkar.',
    url: pageUrl,
    serviceType: 'Web Development, SEO & Digital Marketing',
  });

  const breadcrumbsSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Digital Marketing Agency Rajasthan', url: pageUrl },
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
            <Globe2 className="w-3.5 h-3.5 text-[#D9B45F]" />
            <span className="text-[11px] font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase">
              Jaipur HQ · Serving All of Rajasthan
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#F3EFE3] leading-[1.08] tracking-tight mb-6">
            Web Development, SEO &amp; Digital Marketing Agency in Rajasthan
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#ECE7D8]/85 leading-relaxed mb-8 font-light max-w-3xl">
            Headquartered in Jaipur, Siyara Innovations partners with ambitious businesses across Rajasthan—delivering fast custom Next.js websites, technical SEO &amp; AI-search (GEO), Google Business Profile management, and custom WhatsApp-connected CRMs.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <Link
              href="/free-audit"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-xl"
            >
              <span>Request Free Audit</span>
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

      {/* 2. 6 RAJASTHAN MARKETS */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto mb-16 sm:mb-20">
        <div className="mb-10">
          <span className="text-[11px] font-sans font-semibold tracking-[0.22em] text-[#D9B45F] uppercase block mb-3">
            01 — REGIONAL COVERAGE
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            6 Rajasthan Markets We Serve
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rajasthanMarkets.map((market) => (
            <div
              key={market.city}
              className="p-6 sm:p-7 rounded-2xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/40 transition-colors"
            >
              <div className="flex items-center gap-2 text-[#D9B45F] mb-3">
                <MapPin className="w-4 h-4 shrink-0" />
                <span className="text-xs font-sans font-semibold tracking-wider uppercase">
                  {market.city}
                </span>
              </div>
              <h3 className="font-serif text-lg text-[#F3EFE3] mb-2.5">{market.focus}</h3>
              <p className="font-sans text-sm text-[#9D9B91] font-light leading-relaxed">
                {market.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CORE SERVICES & INDUSTRY LINKS */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto mb-16 sm:mb-20">
        <div className="mb-8">
          <span className="text-[11px] font-sans font-semibold tracking-[0.22em] text-[#D9B45F] uppercase block mb-3">
            02 — SERVICES &amp; VERTICALS
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            Explore Core Services, Industries &amp; Pricing
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: 'Web Design & Next.js Development', href: '/services/web-design-development' },
            { title: 'Technical SEO & GEO Services', href: '/services/seo-services' },
            { title: 'Website Redesign & Migration', href: '/services/website-redesign-jaipur' },
            { title: 'Google Business Profile Jaipur', href: '/services/google-business-profile-jaipur' },
            { title: 'AI Automation & Custom CRM', href: '/services/ai-automation-crm' },
            { title: 'Hotels, Resorts & Venues', href: '/industries/hotels-resorts' },
            { title: 'Jewellery & Gemstones', href: '/industries/jewellery-gemstones' },
            { title: 'Coaching & Education', href: '/industries/coaching-education' },
            { title: 'Transparent Agency Pricing', href: '/pricing' },
            { title: 'Technical Case Studies', href: '/case-studies' },
            { title: 'Free 5-Min Video Audit', href: '/free-audit' },
            { title: 'Contact Siyara Innovations', href: '/contact' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="p-4 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors flex items-center justify-between group"
            >
              <span className="font-sans text-sm text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors">
                {item.title}
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#D9B45F] shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      {/* 4. FAQs */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto">
        <div className="mb-10">
          <span className="text-[11px] font-sans font-semibold tracking-[0.22em] text-[#D9B45F] uppercase block mb-3">
            03 — FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            Rajasthan Agency FAQs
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
