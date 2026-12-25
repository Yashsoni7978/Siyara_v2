import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  MessageCircle,
  Code2,
  Search,
  MapPin,
  Cpu,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import JsonLd, { buildBreadcrumbs, buildFaqSchema } from '../../src/components/common/JsonLd';
import { siteConfig } from '@/data/siteConfig';

export const metadata = {
  title: 'Agency Pricing & Packages Jaipur',
  description:
    'Transparent pricing for website development, SEO & GEO, Google Business Profile management, and custom AI CRMs in Jaipur by Siyara Innovations.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/pricing',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/pricing',
    siteName: 'Siyara Innovations',
    title: 'Agency Pricing & Packages Jaipur | Siyara Innovations',
    description:
      'Transparent pricing for website development, SEO & GEO, Google Business Profile management, and custom AI CRMs in Jaipur by Siyara Innovations.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Siyara Innovations Pricing & Packages Jaipur',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agency Pricing & Packages Jaipur | Siyara Innovations',
    description:
      'Transparent pricing for website development, SEO & GEO, Google Business Profile management, and custom AI CRMs in Jaipur by Siyara Innovations.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

const webPackages = [
  {
    name: 'Starter Business Site (3–6 pages)',
    price: '₹10,000 – ₹22,000',
    timeline: '1–2 weeks',
    bestFor: 'Clinics, coaching centres, consultants, local shops',
  },
  {
    name: 'Growth / Custom Next.js Website (8–20 pages)',
    price: '₹25,000 – ₹75,000',
    timeline: '3–5 weeks',
    bestFor: 'Hotels, event venues, exporters, B2B agencies, schools',
  },
  {
    name: 'E-Commerce Store (UPI, COD, GST)',
    price: '₹45,000 – ₹1,50,000',
    timeline: '4–8 weeks',
    bestFor: 'Jewellery, textiles, handicrafts, Jaipur D2C brands',
  },
];

const ownershipGuarantees = [
  {
    title: 'Domain & Hosting in Your Name',
    desc: 'Every domain, cloud hosting account, and analytics property is registered under your company email—never locked inside an agency account.',
  },
  {
    title: 'Full Source-Code Handover',
    desc: 'Once final milestones clear, you receive full ownership of the GitHub repository, Next.js codebase, and PostgreSQL database.',
  },
  {
    title: 'Itemized Renewal Transparency',
    desc: 'Standard .in/.com domain renewals (₹800–₹1,500/year), reliable hosting (₹2,500–₹6,000/year), and optional AMC (₹2,000–₹15,000/month) are listed upfront.',
  },
  {
    title: '18% GST Clearly Noted',
    desc: 'All quoted ₹ ranges exclude standard 18% GST, which is itemized clearly on every formal invoice with zero surprise surcharges.',
  },
];

const faqs = [
  {
    q: 'Are domain, hosting, and GST included in these website prices?',
    a: 'No. Quoted project ranges cover design, engineering, and launch setup. Domain renewals (₹800–₹1,500/year), hosting (₹2,500–₹6,000/year), business email, and 18% GST are itemized separately so you know exact ongoing costs upfront.',
  },
  {
    q: 'Do we get full ownership of our website code, domain, and database?',
    a: 'Yes. Every domain, hosting account, GitHub repository, and database is set up in your name and transferred in full upon project completion with zero proprietary lock-in.',
  },
  {
    q: 'How are payments structured for website or custom CRM projects?',
    a: 'We work on milestone-based payments tied to written deliverables—typically split across project kickoff, design/staging approval, and final launch handover.',
  },
  {
    q: 'Is monthly maintenance (AMC) mandatory after launch?',
    a: 'No. Monthly maintenance (₹2,000–₹15,000/month depending on scope) is completely optional. Your site continues running cleanly on your own hosting even without an ongoing retainer.',
  },
  {
    q: 'Can we combine website development with SEO, GEO, or GBP management?',
    a: 'Yes. Most clients pair a custom Next.js website build with technical SEO, AI search (GEO) setup, or Jaipur Google Business Profile optimization so the site starts generating enquiries immediately after launch.',
  },
];

export default function PricingPage() {
  const pageUrl = 'https://www.siyaradigitals.com/pricing';

  const webPageSchema = {
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: 'Agency Pricing & Packages Jaipur | Siyara Innovations',
    description:
      'Transparent pricing for website development, SEO & GEO, Google Business Profile management, and custom AI CRMs in Jaipur by Siyara Innovations.',
    isPartOf: { '@id': 'https://www.siyaradigitals.com/#website' },
    about: { '@id': 'https://www.siyaradigitals.com/#organization' },
  };

  const breadcrumbsSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Pricing', url: pageUrl },
  ]);

  const offerCatalogSchema = {
    '@type': 'OfferCatalog',
    '@id': `${pageUrl}#offers`,
    name: 'Siyara Innovations Web, SEO, GBP & Custom CRM Pricing (Jaipur, 2027)',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'Starter Business Website (3–6 pages)',
        priceCurrency: 'INR',
        price: '10000',
        description: 'Starter 3–6 page business website (₹10,000 – ₹22,000, 1–2 weeks) excluding 18% GST.',
        url: 'https://www.siyaradigitals.com/services/web-design-development',
      },
      {
        '@type': 'Offer',
        name: 'Growth / Custom Next.js Website (8–20 pages)',
        priceCurrency: 'INR',
        price: '25000',
        description: 'Custom 8–20 page Next.js website (₹25,000 – ₹75,000, 3–5 weeks) excluding 18% GST.',
        url: 'https://www.siyaradigitals.com/services/web-design-development',
      },
      {
        '@type': 'Offer',
        name: 'E-Commerce Store (UPI, COD, GST)',
        priceCurrency: 'INR',
        price: '45000',
        description: 'E-commerce website with UPI, COD, and GST setup (₹45,000 – ₹1,50,000, 4–8 weeks) excluding 18% GST.',
        url: 'https://www.siyaradigitals.com/services/web-design-development',
      },
      {
        '@type': 'Offer',
        name: 'Custom Web App / AI CRM & Workflow Automation',
        priceCurrency: 'INR',
        price: '100000',
        description: 'Custom Next.js + PostgreSQL CRM, WhatsApp webhooks, and AI workflows starting at ₹1,00,000+ excluding 18% GST.',
        url: 'https://www.siyaradigitals.com/services/ai-automation-crm',
      },
    ],
  };

  const faqSchema = buildFaqSchema(faqs);

  const fullSchema = {
    '@context': 'https://schema.org',
    '@graph': [webPageSchema, breadcrumbsSchema, offerCatalogSchema, faqSchema],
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
              TRANSPARENT PRICING · JAIPUR &amp; INDIA
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#F3EFE3] leading-[1.15] mb-5 sm:mb-6 break-words">
            Transparent Digital &amp; Web Agency Pricing in Jaipur
          </h1>

          <p className="font-sans text-sm sm:text-lg text-[#9D9B91] max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-light">
            Business websites at Siyara Innovations start at ₹10,000–₹22,000 for starter sites, ₹25,000–₹75,000 for custom Next.js builds, ₹45,000–₹1,50,000 for e-commerce, and ₹1,00,000+ for custom AI CRMs (all excluding 18% GST). Every project includes a written itemized scope and 100% client ownership of domains, hosting, and source code.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 hover:-translate-y-0.5 min-h-[44px] bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-xl hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <span>Request Itemized Quote</span>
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

      {/* 2. 4 CORE PRICING BLOCKS */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-6xl mx-auto mb-16 sm:mb-24 space-y-8">
        {/* Block 1: Website & E-Commerce */}
        <div className="p-6 sm:p-10 rounded-2xl sm:rounded-3xl bg-[#0D1412] border border-[#0C6B52]/40 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#063C2D] border border-[#D9B45F]/30 flex items-center justify-center text-[#D9B45F]">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-sans font-semibold tracking-[0.18em] text-[#D9B45F] uppercase block">
                  01 · ONE-TIME PROJECT BUILDS
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] font-normal">
                  Website &amp; E-Commerce Development
                </h2>
              </div>
            </div>
            <Link
              href="/services/web-design-development"
              className="text-xs font-semibold uppercase tracking-[0.15em] text-[#D9B45F] hover:text-[#E8C979] inline-flex items-center gap-1.5"
            >
              <span>View Web Design Scope</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {webPackages.map((pkg) => (
              <div key={pkg.name} className="p-5 sm:p-6 rounded-xl bg-[#070A09]/70 border border-white/10 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-lg text-[#F3EFE3] mb-2">{pkg.name}</h3>
                  <div className="font-sans text-xl sm:text-2xl font-bold text-[#D9B45F] mb-1">
                    {pkg.price}
                  </div>
                  <div className="text-xs text-[#A5B8AA] mb-3">Timeline: {pkg.timeline} · Excl. 18% GST</div>
                </div>
                <p className="text-xs text-[#9D9B91] font-light leading-relaxed border-t border-white/10 pt-3">
                  Best for: {pkg.bestFor}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Blocks 2, 3, 4 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Block 2: SEO & GEO */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0D1412] border border-[#0C6B52]/40 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#063C2D] border border-[#D9B45F]/30 flex items-center justify-center text-[#D9B45F] mb-5">
                <Search className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-sans font-semibold tracking-[0.18em] text-[#D9B45F] uppercase block mb-1">
                02 · MONTHLY RETAINERS
              </span>
              <h2 className="font-serif text-2xl text-[#F3EFE3] font-normal mb-2">
                SEO &amp; AI Search (GEO)
              </h2>
              <p className="text-xs sm:text-sm text-[#D9B45F] font-semibold mb-3">
                Monthly retainers starting with a written audit scope
              </p>
              <p className="text-xs sm:text-sm text-[#9D9B91] leading-relaxed font-light mb-5">
                Technical Search Console fixes, SSR/Schema.org cleanup, llms.txt setup, high-intent content, and monthly AI citation checks across ChatGPT, Perplexity, and Google AI Overviews.
              </p>
            </div>
            <Link
              href="/services/seo-services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#D9B45F] hover:text-[#E8C979] pt-4 border-t border-[#0C6B52]/30"
            >
              <span>Explore SEO &amp; GEO Services</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Block 3: GBP & Map Pack */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0D1412] border border-[#0C6B52]/40 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#063C2D] border border-[#D9B45F]/30 flex items-center justify-center text-[#D9B45F] mb-5">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-sans font-semibold tracking-[0.18em] text-[#D9B45F] uppercase block mb-1">
                03 · LOCAL MAP PACK
              </span>
              <h2 className="font-serif text-2xl text-[#F3EFE3] font-normal mb-2">
                Google Business Profile SEO
              </h2>
              <p className="text-xs sm:text-sm text-[#D9B45F] font-semibold mb-3">
                One-time Jaipur GBP overhaul + monthly growth option
              </p>
              <p className="text-xs sm:text-sm text-[#9D9B91] leading-relaxed font-light mb-5">
                Primary/secondary category fixes, Jaipur locality targeting, Services buildout, review response workflows, NAP citation parity, and UTM-tracked Map Pack reporting.
              </p>
            </div>
            <Link
              href="/services/google-business-profile-jaipur"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#D9B45F] hover:text-[#E8C979] pt-4 border-t border-[#0C6B52]/30"
            >
              <span>Explore Jaipur GBP Service</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Block 4: Custom AI CRM */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0D1412] border border-[#0C6B52]/40 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#063C2D] border border-[#D9B45F]/30 flex items-center justify-center text-[#D9B45F] mb-5">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-sans font-semibold tracking-[0.18em] text-[#D9B45F] uppercase block mb-1">
                04 · CUSTOM SYSTEMS
              </span>
              <h2 className="font-serif text-2xl text-[#F3EFE3] font-normal mb-2">
                AI CRM &amp; Automations
              </h2>
              <p className="text-xs sm:text-sm text-[#D9B45F] font-semibold mb-3">
                ₹1,00,000+ for full custom portals/CRMs (6–14 weeks)
              </p>
              <p className="text-xs sm:text-sm text-[#9D9B91] leading-relaxed font-light mb-5">
                Modular WhatsApp/ad webhooks or full custom Next.js + PostgreSQL role-based CRMs with AI follow-up drafts and stale-lead alerts—zero per-seat SaaS lock-in.
              </p>
            </div>
            <Link
              href="/services/ai-automation-crm"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#D9B45F] hover:text-[#E8C979] pt-4 border-t border-[#0C6B52]/30"
            >
              <span>Explore Custom AI CRM</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. ZERO HIDDEN COSTS OWNERSHIP STRIP */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-6xl mx-auto mb-16 sm:mb-24">
        <div className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-[#0B110F] border border-[#D9B45F]/30">
          <div className="flex items-center gap-2.5 mb-3">
            <ShieldCheck className="w-5 h-5 text-[#D9B45F]" />
            <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase">
              ZERO HIDDEN COSTS
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] font-normal mb-8">
            What stays in your name on every project
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {ownershipGuarantees.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#D9B45F] shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-base sm:text-lg text-[#F3EFE3] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9D9B91] font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FREQUENTLY ASKED QUESTIONS */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto mb-16 sm:mb-24">
        <div className="text-center mb-10 sm:mb-12">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase mb-2 block">
            PRICING FAQS
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] font-normal">
            Common questions about quotes, GST &amp; ownership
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

      {/* 5. RELATED GUIDES & SERVICES + CLOSING CTA */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#063C2D] via-[#071E18] to-[#070A09] border border-[#D9B45F]/40 text-center relative overflow-hidden shadow-2xl">
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal mb-4">
            Want a written, itemized quote for your project?
          </h2>
          <p className="font-sans text-xs sm:text-base text-[#ECE7D8]/80 max-w-xl mx-auto mb-6 font-light leading-relaxed">
            Read our{' '}
            <Link href="/insights/website-development-cost-jaipur-2027" className="text-[#D9B45F] underline">
              2027 Jaipur Website Cost Guide
            </Link>{' '}
            or share your requirements directly for a fixed-scope proposal within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 hover:-translate-y-0.5 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-xl hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <span>Request Itemized Quote</span>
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
