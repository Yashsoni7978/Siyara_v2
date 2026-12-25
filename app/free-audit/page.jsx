import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  MessageCircle,
  Gauge,
  Bot,
  Code2,
  MapPin,
  MousePointerClick,
  CheckCircle2,
  Video,
} from 'lucide-react';
import JsonLd, { buildBreadcrumbs, buildFaqSchema } from '../../src/components/common/JsonLd';
import { siteConfig } from '@/data/siteConfig';

export const metadata = {
  title: 'Free Website, SEO & GEO Audit Jaipur',
  description:
    'Get a free 5-minute technical SEO, Core Web Vitals, Google Maps & AI-search (GEO) video audit for your Jaipur business from Siyara Innovations.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/free-audit',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/free-audit',
    siteName: 'Siyara Innovations',
    title: 'Free Website, SEO & GEO Audit Jaipur | Siyara Innovations',
    description:
      'Get a free 5-minute technical SEO, Core Web Vitals, Google Maps & AI-search (GEO) video audit for your Jaipur business from Siyara Innovations.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Free Website, SEO & GEO Audit Jaipur · Siyara Innovations',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Website, SEO & GEO Audit Jaipur | Siyara Innovations',
    description:
      'Get a free 5-minute technical SEO, Core Web Vitals, Google Maps & AI-search (GEO) video audit for your Jaipur business from Siyara Innovations.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

const auditChecks = [
  {
    icon: Gauge,
    title: '1. Core Web Vitals & Mobile LCP',
    desc: 'We test how fast your hero headline and main image load on a 4G mobile connection, flagging oversized PNGs, render-blocking scripts, and layout shifts.',
  },
  {
    icon: Bot,
    title: '2. SSR & AI-Crawler Readability (GEO)',
    desc: 'We inspect raw server-rendered HTML to see if GPTBot, PerplexityBot, ClaudeBot, and Googlebot can read your copy, plus check robots.txt and llms.txt.',
  },
  {
    icon: Code2,
    title: '3. On-Page & @graph Schema Gaps',
    desc: 'We check title tags, H1 hierarchy, canonical URLs, redirect chains, and Schema.org JSON-LD (Organization, Service, LocalBusiness, FAQPage).',
  },
  {
    icon: MapPin,
    title: '4. Google Business Profile & Map Pack Signals',
    desc: 'We review your primary and secondary GBP categories, Jaipur locality signals, UTM tracking, and why competitors outrank you in Google Maps.',
  },
  {
    icon: MousePointerClick,
    title: '5. Conversion & WhatsApp Lead-Capture Leaks',
    desc: 'We pinpoint where mobile visitors drop off, unclear above-the-fold offers, buried contact buttons, or missing WhatsApp enquiry triggers.',
  },
];

const faqs = [
  {
    q: 'Is the website and SEO audit actually free with no obligation?',
    a: 'Yes. The 5-minute video audit and written checklist are 100% free with zero obligation. You can hand the findings to your existing developer or discuss working with Siyara Innovations if you want help fixing them.',
  },
  {
    q: 'What do I receive after requesting the 5-minute audit?',
    a: 'You receive a personalized 5-minute screen-recorded video walkthrough of your website and Google Business Profile, along with a prioritized fix list covering speed, technical SEO, AI search (GEO), and conversion leaks.',
  },
  {
    q: 'How long does it take to receive my audit report?',
    a: 'We deliver most audits within 24 to 48 business hours directly on WhatsApp or email, depending on queue volume.',
  },
  {
    q: 'Can you audit my Google Business Profile even if I don\'t have a website yet?',
    a: 'Yes. If you do not have a website yet, share your Google Maps listing link and business category, we will audit your Map Pack ranking gaps, categories, photos, and review strategy.',
  },
];

export default function FreeAuditPage() {
  const pageUrl = 'https://www.siyaradigitals.com/free-audit';

  const webPageSchema = {
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: 'Free Website, SEO & GEO Audit Jaipur | Siyara Innovations',
    description:
      'Get a free 5-minute technical SEO, Core Web Vitals, Google Maps & AI-search (GEO) video audit for your Jaipur business from Siyara Innovations.',
    isPartOf: { '@id': 'https://www.siyaradigitals.com/#website' },
    about: { '@id': 'https://www.siyaradigitals.com/#organization' },
  };

  const breadcrumbsSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Free Audit', url: pageUrl },
  ]);

  const faqSchema = buildFaqSchema(faqs);

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [webPageSchema, breadcrumbsSchema, faqSchema].filter(Boolean),
  };

  const whatsappAuditUrl =
    'https://wa.me/919587269209?text=Hi%20Siyara%20team%2C%20please%20send%20my%20free%205-minute%20Website%2C%20SEO%20%26%20GEO%20audit.%20My%20website%20URL%20is%3A%20';

  return (
    <div className="min-h-screen bg-[#070A09] text-[#F3EFE3] pt-32 pb-24">
      <JsonLd schema={schemaGraph} />

      {/* 1. HERO */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto mb-16 sm:mb-20">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#063C2D]/60 border border-[#0C6B52]/40 mb-6">
            <Video className="w-3.5 h-3.5 text-[#D9B45F]" />
            <span className="text-[11px] font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase">
              Free 5-Minute Video Teardown · Jaipur &amp; India
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#F3EFE3] leading-[1.08] tracking-tight mb-6">
            Free 5-Minute Website, Technical SEO &amp; AI-Search (GEO) Audit
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#ECE7D8]/85 leading-relaxed mb-8 font-light max-w-3xl">
            Submit your website URL and WhatsApp number to receive a no-fluff 5-minute video teardown from our engineering team. We show you exact speed bottlenecks, SSR crawlability gaps, Google Map Pack misses, and why ChatGPT or Gemini may not cite your business yet.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <a
              href={whatsappAuditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 hover:-translate-y-0.5 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-xl hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Request Audit on WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase transition-all duration-300 bg-[#0D1412] hover:bg-[#152D24] border border-[#D9B45F]/40 hover:border-[#D9B45F] text-[#F3EFE4] rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <span>Submit URL via Form</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. 5 THINGS WE CHECK */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto mb-16 sm:mb-20">
        <div className="mb-10">
          <span className="text-[11px] font-sans font-semibold tracking-[0.22em] text-[#D9B45F] uppercase block mb-3">
            01, WHAT WE INSPECT
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            5 Things We Check in Every Free Audit
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {auditChecks.map((item) => {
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

      {/* 3. AUDIT REQUEST CTA BLOCK */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-5xl mx-auto mb-16 sm:mb-20">
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#063C2D]/70 via-[#0D1412] to-[#070A09] border border-[#D9B45F]/35">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-[11px] font-sans font-semibold tracking-[0.22em] text-[#D9B45F] uppercase block mb-3">
                02, HOW TO REQUEST YOUR AUDIT
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] mb-4">
                Send your website URL and WhatsApp number
              </h2>
              <p className="font-sans text-sm text-[#ECE7D8]/80 font-light leading-relaxed mb-5">
                No automated PDF spam. A senior engineer records a 5-minute Loom-style walkthrough of your actual site, Google Maps profile, and conversion path.
              </p>
              <ul className="space-y-2 text-xs text-[#9D9B91]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#19A878] shrink-0" />
                  <span>Delivered within 24–48 hours on WhatsApp (+91 95872 69209)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#19A878] shrink-0" />
                  <span>Actionable fixes prioritized by enquiry impact</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#19A878] shrink-0" />
                  <span>Zero sales pressure, keep the checklist for your team</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <a
                href={whatsappAuditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send URL on WhatsApp</span>
              </a>
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 text-xs font-semibold tracking-[0.16em] uppercase transition-all duration-300 bg-[#070A09] hover:bg-[#152D24] border border-[#D9B45F]/40 hover:border-[#D9B45F] text-[#F3EFE4] rounded-full"
              >
                <span>Use Contact Form</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/pricing"
                className="text-center text-xs text-[#D9B45F] hover:underline pt-1"
              >
                Or view transparent agency pricing →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQs */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto">
        <div className="mb-10">
          <span className="text-[11px] font-sans font-semibold tracking-[0.22em] text-[#D9B45F] uppercase block mb-3">
            03, FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            Free Audit FAQs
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
