import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, MessageCircle, Layers, Database, MapPin, CheckCircle2 } from 'lucide-react';
import JsonLd, { buildBreadcrumbs } from '../../src/components/common/JsonLd';
import { siteConfig } from '@/data/siteConfig';

export const metadata = {
  title: 'Technical Case Studies & Architecture',
  description:
    'Explore real engineering breakdowns from Siyara Innovations: Next.js SSR & SEO migrations, custom PostgreSQL lead CRMs, and Jaipur Map Pack systems.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/case-studies',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/case-studies',
    siteName: 'Siyara Innovations',
    title: 'Technical Case Studies & Architecture | Siyara Innovations',
    description:
      'Explore real engineering breakdowns from Siyara Innovations: Next.js SSR & SEO migrations, custom PostgreSQL lead CRMs, and Jaipur Map Pack systems.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Technical Case Studies & Architecture · Siyara Innovations',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Technical Case Studies & Architecture | Siyara Innovations',
    description:
      'Explore real engineering breakdowns from Siyara Innovations: Next.js SSR & SEO migrations, custom PostgreSQL lead CRMs, and Jaipur Map Pack systems.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

const caseStudies = [
  {
    id: '01',
    icon: Layers,
    tag: 'Next.js SSR & GEO Architecture',
    title: 'Full-Stack Next.js SSR, Hub Consolidation & AI-Search (GEO) Overhaul',
    challenge:
      'Client-side Suspense boundaries were trapping primary page copy inside hidden fallback templates, legacy URLs created multi-hop redirect chains, and fragmented service slugs diluted crawl budget.',
    architecture:
      'Consolidated service hubs onto canonical routes, mapped legacy URLs with 1-hop permanent 301 redirects, removed SSR opacity:0 traps so 100% of copy renders in initial HTML, implemented linked @graph JSON-LD schemas, and shipped a complete llms.txt.',
    outcome: [
      '100% server-rendered content visibility for Googlebot, GPTBot, and PerplexityBot',
      'Zero redirect chains or 301-to-noindex traps across the entire route table',
      'Clean sitemap.xml parity across all indexable services, industries, and guides',
    ],
    link: { label: 'Explore Web & Next.js Services', href: '/services/web-design-development' },
  },
  {
    id: '02',
    icon: Database,
    tag: 'Custom Next.js + PostgreSQL CRM',
    title: 'Custom Next.js + PostgreSQL Internal Lead & Cold-Calling CRM',
    challenge:
      'Outreach and sales teams were losing hot follow-ups inside disconnected spreadsheets while facing rising per-seat SaaS fees for rigid off-the-shelf CRMs.',
    architecture:
      'Engineered a role-based Next.js + PostgreSQL portal featuring dedicated caller workspaces, Kanban pipeline stages, lead scoring, one-tap WhatsApp templates, inbound form webhooks, AI follow-up drafting, and daily target reporting.',
    outcome: [
      'Zero recurring per-seat SaaS fees as calling and sales teams scale',
      'Full PostgreSQL database and source-code ownership on client infrastructure',
      'Mobile-first outreach workflow built for fast daily call and WhatsApp follow-ups',
    ],
    link: { label: 'Explore AI Automation & CRM', href: '/services/ai-automation-crm' },
  },
  {
    id: '03',
    icon: MapPin,
    tag: 'Local Map Pack & Attribution',
    title: 'Dual-Location Jaipur Google Business Profile & Local Map Pack Architecture',
    challenge:
      'Inconsistent NAP citations, unoptimized secondary categories, and untagged profile links made it impossible to measure which Jaipur localities drove real calls and website enquiries.',
    architecture:
      'Aligned primary and secondary GBP categories, structured Jaipur locality service areas (Malviya Nagar, Vaishali Nagar, Mansarovar, C-Scheme, Jhotwara), established a structured review-reply cadence, and deployed UTM-tagged website links.',
    outcome: [
      'Clean enquiry and call attribution in analytics across separate location profiles',
      'Consistent NAP parity across website Schema.org JSON-LD, footer, and directory listings',
      'Sustained local Map Pack discovery without paid ad dependency',
    ],
    link: {
      label: 'Explore Jaipur GBP Optimization',
      href: '/services/google-business-profile-jaipur',
    },
  },
];

export default function CaseStudiesPage() {
  const pageUrl = 'https://www.siyaradigitals.com/case-studies';

  const collectionPageSchema = {
    '@type': 'CollectionPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: 'Technical Case Studies & Architecture | Siyara Innovations',
    description:
      'Explore real engineering breakdowns from Siyara Innovations: Next.js SSR & SEO migrations, custom PostgreSQL lead CRMs, and Jaipur Map Pack systems.',
    isPartOf: { '@id': 'https://www.siyaradigitals.com/#website' },
    about: { '@id': 'https://www.siyaradigitals.com/#organization' },
  };

  const breadcrumbsSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Case Studies', url: pageUrl },
  ]);

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [collectionPageSchema, breadcrumbsSchema],
  };

  return (
    <div className="min-h-screen bg-[#070A09] text-[#F3EFE3] pt-32 pb-24">
      <JsonLd schema={schemaGraph} />

      {/* 1. HERO */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto mb-16 sm:mb-20">
        <div className="max-w-4xl">
          <span className="text-[11px] font-sans font-semibold tracking-[0.22em] text-[#D9B45F] uppercase block mb-4">
            VERIFIABLE ARCHITECTURE BREAKDOWNS
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#F3EFE3] leading-[1.08] tracking-tight mb-6">
            Engineering &amp; Growth Case Studies
          </h1>
          <p className="font-sans text-base sm:text-lg text-[#ECE7D8]/85 leading-relaxed mb-8 font-light max-w-3xl">
            No inflated revenue claims or stock-photo testimonials. Below are three real technical architectures built by Siyara Innovations across Next.js SSR/GEO, custom PostgreSQL lead CRMs, and Jaipur Map Pack attribution.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              href="/free-audit"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-lg"
            >
              <span>Request Free Audit</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase transition-all duration-300 bg-[#0D1412] hover:bg-[#152D24] border border-[#D9B45F]/40 hover:border-[#D9B45F] text-[#F3EFE4] rounded-full"
            >
              <span>View Portfolio Showcases</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. CASE STUDIES */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto space-y-8 mb-16 sm:mb-20">
        {caseStudies.map((study) => {
          const Icon = study.icon;
          return (
            <article
              key={study.id}
              className="p-7 sm:p-10 rounded-3xl bg-[#0D1412] border border-[#0C6B52]/35 hover:border-[#D9B45F]/40 transition-colors"
            >
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#063C2D]/70 border border-[#D9B45F]/30 flex items-center justify-center text-[#D9B45F]">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase">
                  Case Study {study.id} · {study.tag}
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] mb-6">
                {study.title}
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div className="p-5 rounded-2xl bg-[#070A09]/70 border border-[#0C6B52]/20">
                  <h3 className="text-xs font-sans font-semibold tracking-[0.18em] text-[#D9B45F] uppercase mb-2.5">
                    The Challenge
                  </h3>
                  <p className="font-sans text-sm text-[#9D9B91] font-light leading-relaxed">
                    {study.challenge}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#070A09]/70 border border-[#0C6B52]/20">
                  <h3 className="text-xs font-sans font-semibold tracking-[0.18em] text-[#D9B45F] uppercase mb-2.5">
                    Architecture Built
                  </h3>
                  <p className="font-sans text-sm text-[#9D9B91] font-light leading-relaxed">
                    {study.architecture}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#070A09]/70 border border-[#0C6B52]/20">
                  <h3 className="text-xs font-sans font-semibold tracking-[0.18em] text-[#19A878] uppercase mb-2.5">
                    Engineering Outcome
                  </h3>
                  <ul className="space-y-2">
                    {study.outcome.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#ECE7D8]/85 font-light"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#19A878] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link
                href={study.link.href}
                className="inline-flex items-center gap-2 text-xs font-sans font-semibold tracking-[0.16em] uppercase text-[#D9B45F] hover:text-[#F3EFE3] transition-colors"
              >
                <span>{study.link.label}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </article>
          );
        })}
      </section>

      {/* 3. CTA */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#063C2D] via-[#071E18] to-[#070A09] border border-[#D9B45F]/40 text-center">
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal mb-4">
            Want this architecture applied to your business?
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#ECE7D8]/80 max-w-xl mx-auto mb-8 font-light leading-relaxed">
            Start with a free 5-minute video audit, review our transparent ₹ pricing, or book a direct discovery call.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/free-audit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-bold tracking-[0.16em] uppercase bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] text-[#F3EFE4] rounded-full"
            >
              <span>Free 5-Min Audit</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase bg-[#0D1412] hover:bg-[#152D24] border border-[#D9B45F]/40 text-[#F3EFE4] rounded-full"
            >
              <span>View Pricing</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase bg-[#0D1412] hover:bg-[#152D24] border border-[#0C6B52]/50 text-[#F3EFE4] rounded-full"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
