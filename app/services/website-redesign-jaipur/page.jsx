import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  MessageCircle,
  RefreshCw,
  GitCompare,
  Zap,
  Server,
  FileCode2,
  Smartphone,
  ShieldCheck,
} from 'lucide-react';
import JsonLd, {
  buildBreadcrumbs,
  buildServiceSchema,
  buildFaqSchema,
} from '../../../src/components/common/JsonLd';
import { siteConfig } from '@/data/siteConfig';

export const metadata = {
  title: 'Website Redesign & Next.js Rebuild',
  description:
    'Migrate your slow WordPress or Wix site to a fast Next.js website in Jaipur without losing Google rankings. Zero-drop 301 redirects & SSR SEO.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/services/website-redesign-jaipur',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/services/website-redesign-jaipur',
    siteName: 'Siyara Innovations',
    title: 'Website Redesign & Next.js Rebuild | Siyara Innovations',
    description:
      'Migrate your slow WordPress or Wix site to a fast Next.js website in Jaipur without losing Google rankings. Zero-drop 301 redirects & SSR SEO.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Website Redesign & Next.js Rebuild · Siyara Innovations',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website Redesign & Next.js Rebuild | Siyara Innovations',
    description:
      'Migrate your slow WordPress or Wix site to a fast Next.js website in Jaipur without losing Google rankings. Zero-drop 301 redirects & SSR SEO.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

const safeguards = [
  {
    icon: GitCompare,
    title: '1. 1-to-1 URL Mapping & Permanent 301 Redirects',
    desc: 'Every ranking URL on your old WordPress, Wix, or custom site is crawled before launch and mapped 1-to-1 with clean permanent 301 redirects so zero link equity is lost.',
  },
  {
    icon: Zap,
    title: '2. Core Web Vitals & WebP Asset Compression',
    desc: 'Bloated page-builder scripts and multi-megabyte hero images are replaced with compressed WebP media, optimized fonts, and sub-second mobile LCP.',
  },
  {
    icon: Server,
    title: '3. Zero-JS Server-Side Rendering (SSR)',
    desc: 'All primary headings, service copy, pricing tables, and internal links render directly in server HTML—readable by Googlebot, GPTBot, and PerplexityBot.',
  },
  {
    icon: FileCode2,
    title: '4. Clean @graph JSON-LD & Sitemap Parity',
    desc: 'We rebuild structured Schema.org graphs (Organization, Service, BreadcrumbList, FAQPage) and ensure sitemap.xml matches indexable canonical URLs 100%.',
  },
  {
    icon: Smartphone,
    title: '5. Conversion-First Mobile UI & WhatsApp CTAs',
    desc: 'Redesigned layouts prioritize fast enquiry paths—sticky mobile CTAs, pre-filled WhatsApp triggers, and clear pricing or consultation scopes.',
  },
  {
    icon: ShieldCheck,
    title: '6. 100% Domain, Hosting & Code Ownership',
    desc: 'You keep full ownership of your domain registrar, Vercel or cloud hosting, GitHub repository, and all migrated content with zero agency lock-in.',
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Crawl & URL Backup',
    desc: 'We export every indexed URL, meta title, canonical, and backlink target from Google Search Console before touching a single line of code.',
  },
  {
    step: '02',
    title: 'Next.js UI & Speed Build',
    desc: 'We design and engineer your new custom Next.js + Tailwind CSS site on a private staging URL with compressed WebP imagery.',
  },
  {
    step: '03',
    title: '301 Redirect & Schema QA',
    desc: 'We verify 1-to-1 301 redirect rules, zero redirect chains, valid JSON-LD schemas, and clean SSR HTML across every route.',
  },
  {
    step: '04',
    title: 'Launch & GSC Re-Indexing',
    desc: 'We switch DNS cleanly, submit the updated sitemap.xml in Google Search Console, and monitor crawl stats post-launch.',
  },
];

const faqs = [
  {
    q: 'Will redesigning my website hurt my current Google rankings?',
    a: 'Not when migrated properly. Rankings usually drop during redesigns because agencies change URLs without 301 redirects or strip on-page headings. We map every existing URL 1-to-1 with permanent 301 redirects and preserve or strengthen your technical SEO structure.',
  },
  {
    q: 'Can you migrate my existing WordPress blog posts and URLs to Next.js?',
    a: 'Yes. We migrate all existing blog articles, images, metadata, and URL slugs into Next.js (or connect a lightweight headless CMS if your team publishes weekly) so your organic blog traffic transfers cleanly.',
  },
  {
    q: 'How long does a full website redesign and migration take?',
    a: 'A focused 5–10 page business site rebuild typically takes 2 to 3 weeks, while larger 15–30 page websites with blog migrations take 3 to 5 weeks.',
  },
  {
    q: 'Do I keep full ownership of my domain, hosting, and source code?',
    a: 'Yes, 100%. Your domain, hosting account, analytics, and complete Next.js source-code repository remain under your company ownership.',
  },
];

export default function WebsiteRedesignJaipurPage() {
  const pageUrl = 'https://www.siyaradigitals.com/services/website-redesign-jaipur';

  const serviceSchema = buildServiceSchema({
    name: 'Website Redesign & Next.js Migration in Jaipur',
    description:
      'Migrate your slow WordPress or Wix site to a fast Next.js website in Jaipur without losing Google rankings. Zero-drop 301 redirects & SSR SEO.',
    url: pageUrl,
    serviceType: 'Website Redesign & Next.js Migration',
  });

  const breadcrumbsSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Services', url: 'https://www.siyaradigitals.com/services' },
    { name: 'Website Redesign & Next.js Rebuild', url: pageUrl },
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
            <RefreshCw className="w-3.5 h-3.5 text-[#D9B45F]" />
            <span className="text-[11px] font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase">
              Zero-Drop SEO Migration · Jaipur &amp; India
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#F3EFE3] leading-[1.08] tracking-tight mb-6">
            Website Redesign &amp; Next.js Migration in Jaipur (Zero SEO Drop)
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#ECE7D8]/85 leading-relaxed mb-8 font-light max-w-3xl">
            Built for Jaipur founders stuck on bloated WordPress themes or slow Wix sites who want sub-second mobile speed, modern UI, and clean SEO/GEO architecture without tanking existing Google rankings.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <Link
              href="/free-audit"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 hover:-translate-y-0.5 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-xl hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <span>Get Free Migration Audit</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase transition-all duration-300 bg-[#0D1412] hover:bg-[#152D24] border border-[#D9B45F]/40 hover:border-[#D9B45F] text-[#F3EFE4] rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. 6 MIGRATION & REDESIGN SAFEGUARDS */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto mb-16 sm:mb-20">
        <div className="mb-10">
          <span className="text-[11px] font-sans font-semibold tracking-[0.22em] text-[#D9B45F] uppercase block mb-3">
            01 — MIGRATION SAFEGUARDS
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            6 Safeguards Built Into Every Redesign
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {safeguards.map((item) => {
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

      {/* 3. 4-STEP ZERO-DROP PROCESS */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto mb-16 sm:mb-20">
        <div className="mb-10">
          <span className="text-[11px] font-sans font-semibold tracking-[0.22em] text-[#D9B45F] uppercase block mb-3">
            02 — HOW WE MIGRATE
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            4-Step Zero-Drop Migration Process
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {processSteps.map((step) => (
            <div
              key={step.step}
              className="p-6 rounded-2xl bg-[#0D1412] border border-[#0C6B52]/30"
            >
              <span className="font-sans text-xs font-semibold tracking-[0.2em] text-[#D9B45F] block mb-3">
                {step.step}
              </span>
              <h3 className="font-serif text-xl text-[#F3EFE3] mb-2.5">{step.title}</h3>
              <p className="font-sans text-xs sm:text-sm text-[#9D9B91] font-light leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. RELATED LINKS */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto mb-16 sm:mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            href="/insights/when-to-redesign-business-website-seo-checklist"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors mb-1.5">
              Website Redesign SEO Checklist
            </h3>
            <p className="text-xs text-[#9D9B91] font-light">
              Read our step-by-step migration guide before replacing your old site.
            </p>
          </Link>
          <Link
            href="/insights/nextjs-vs-wordpress-seo-core-web-vitals"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors mb-1.5">
              Next.js vs WordPress for SEO
            </h3>
            <p className="text-xs text-[#9D9B91] font-light">
              Compare Core Web Vitals, plugin bloat, and long-term maintenance costs.
            </p>
          </Link>
          <Link
            href="/pricing"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors mb-1.5">
              Transparent Rebuild Pricing
            </h3>
            <p className="text-xs text-[#9D9B91] font-light">
              See exact ₹ investment ranges for Starter, Custom Next.js, and E-Commerce builds.
            </p>
          </Link>
        </div>
      </section>

      {/* 5. FAQs */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto">
        <div className="mb-10">
          <span className="text-[11px] font-sans font-semibold tracking-[0.22em] text-[#D9B45F] uppercase block mb-3">
            03 — FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            Website Redesign &amp; Migration FAQs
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
