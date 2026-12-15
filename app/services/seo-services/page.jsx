import React from 'react';
import Link from 'next/link';
import { 
  ArrowUpRight, 
  MessageCircle, 
  Search, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  BarChart3, 
  FileText, 
  Globe, 
  HelpCircle,
  MapPin
} from 'lucide-react';
import JsonLd, { buildBreadcrumbs, buildServiceSchema, buildFaqSchema } from '../../../src/components/common/JsonLd';

export const metadata = {
  title: 'Technical SEO & AI Search Services',
  description: 'Technical SEO, Google Search and Maps visibility, structured data and AI search optimisation for businesses across India and worldwide.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/services/seo-services',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/services/seo-services',
    siteName: 'Siyara Innovations',
    title: 'Technical SEO & AI Search Services | Siyara Innovations',
    description: 'Technical SEO, Google Search and Maps visibility, structured data and AI search optimisation for businesses across India and worldwide.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Technical SEO & AI Search Services · Siyara Innovations',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Technical SEO & AI Search Services | Siyara Innovations',
    description: 'Technical SEO, Google Search and Maps visibility, structured data and AI search optimisation for businesses across India and worldwide.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

const faqs = [
  {
    q: 'How long does it take to see real ranking improvements?',
    a: 'Technical fixes can show in Search Console within weeks, but ranking gains for competitive terms usually take three to six months. Timing depends on competition, site age and how many issues exist. We report indexing, impressions, rankings and enquiries monthly so progress is visible.',
  },
  {
    q: 'What is included in monthly SEO work?',
    a: 'Monthly work usually covers Search Console monitoring, fixing new technical issues, page and content improvements, internal linking, Google Business Profile updates and a report on indexing, impressions, rankings and enquiries. The exact mix depends on what your audit shows is holding you back.',
  },
  {
    q: 'How do you handle indexing issues like "Crawled – currently not indexed" or 404s?',
    a: 'We group the affected URLs in Search Console and find the cause: thin or duplicate content, weak internal links, wrong canonicals, redirect chains or broken pages. Then we fix the cause, resubmit the pages and monitor. For 404s, we redirect or restore the page.',
  },
  {
    q: 'How do you optimize a site to appear in ChatGPT, Perplexity, and Google AI Overviews?',
    a: 'No one can guarantee placement. We make your business easy to identify and quote: consistent details across your site and profiles, direct answers under question headings, accurate Schema.org markup and credible third-party mentions. Google says no special markup is required for AI Overviews, so content quality comes first.',
  },
];

export default function SeoServicesPage() {
  const breadcrumbsSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Services', url: 'https://www.siyaradigitals.com/services' },
    { name: 'SEO Services', url: 'https://www.siyaradigitals.com/services/seo-services' },
  ]);

  const serviceSchema = {
    ...buildServiceSchema({
      name: 'Technical SEO & AI Search Services',
      serviceType: 'Search Engine Optimization',
      description: 'Technical SEO, Google Search and Maps visibility, structured data and AI search optimisation for businesses across India and worldwide.',
      url: 'https://www.siyaradigitals.com/services/seo-services',
    }),
    areaServed: [
      { '@type': 'Country', name: 'India' },
      'Worldwide',
    ],
  };

  const faqSchema = buildFaqSchema(faqs);

  const fullSchema = {
    '@context': 'https://schema.org',
    '@graph': [breadcrumbsSchema, serviceSchema, faqSchema],
  };

  const whatsappUrl = 'https://wa.me/919587269209?text=Hi%20Siyara%20Innovations%2C%20I%20am%20interested%20in%20your%20SEO%20services.';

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
              CORE SERVICE · INDIA &amp; GLOBAL
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#F3EFE3] leading-[1.15] mb-5 sm:mb-6 break-words">
            Search visibility that brings in real enquiries
          </h1>

          <p className="font-sans text-sm sm:text-lg text-[#9D9B91] max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-light">
            We fix technical SEO, improve Google Search and Maps visibility, add structured data and write clear answers that AI tools can quote, so the right buyers find your business and contact you.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 hover:-translate-y-0.5 min-h-[44px] bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-xl hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase transition-all duration-300 min-h-[44px] bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-lg hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <span>Contact Our Team</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. DIRECT ANSWER & METHODOLOGY */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-5xl mx-auto mb-16 sm:mb-24 space-y-8">
        <div className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-[#0D1412] border border-[#0C6B52]/40 relative overflow-hidden shadow-2xl">
          <div className="relative z-10 space-y-4 text-[#ECE7D8]/90 font-sans text-sm sm:text-base leading-relaxed font-light">
            <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase block">
              DIRECT OVERVIEW
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] font-normal">
              What actually moves search rankings today?
            </h2>
            <p>
              Rankings depend on a few things done properly. Search engines must be able to crawl and index your pages, and pages must load quickly on mobile. Each commercial page should match one buyer intent, with a clear title, heading and answer. Internal links should show which pages matter most. Schema.org markup helps systems understand your business, services and location, though it does not create rankings by itself. For AI search, pages need direct, accurate answers and consistent business details across your site, Google Business Profile and directories. No one can guarantee a position, but fixing these basics removes the blockers that hold most sites back.
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-[#0B110F] border border-[#D9B45F]/30 relative overflow-hidden shadow-2xl">
          <div className="relative z-10 space-y-6 text-[#ECE7D8]/90 font-sans text-sm sm:text-base leading-relaxed font-light">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] font-normal mb-4">
              How do we find ranking blockers before touching keywords?
            </h2>
            <p>
              We start with data, not keyword lists. Search Console shows which pages are indexed, which are ignored and which queries already bring impressions. A crawl then shows broken links, redirect chains, duplicate titles and pages that search engines cannot reach or understand.
            </p>
            <p>
              Next we check each important page: mobile speed, whether the content answers the query, internal links, structured data and business details. Only after blockers are listed and ranked by impact do we choose target keywords and plan the content that will bring in enquiries.
            </p>
          </div>
        </div>
      </section>

      {/* 3. FOUR CORE SEO PILLARS */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-6xl mx-auto mb-16 sm:mb-24">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase mb-2 block">
            WHAT WE WORK ON
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            Four areas that decide whether you get found
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0D1412] border border-[#0C6B52]/40 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#063C2D] border border-[#D9B45F]/30 flex items-center justify-center text-[#D9B45F] mb-5">
                <Search className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-[#F3EFE3] font-normal mb-3">
                1. Technical SEO &amp; Indexing Health
              </h3>
              <p className="text-xs sm:text-sm text-[#9D9B91] leading-relaxed font-light mb-4">
                We fix the crawl, index and speed problems that stop good pages from appearing in Google at all.
              </p>
            </div>
            <ul className="space-y-2 border-t border-[#0C6B52]/30 pt-4 text-xs text-[#ECE7D8]/80">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Search Console indexing and coverage review</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Redirect, canonical and sitemap clean-up</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Core Web Vitals fixes on mobile pages</li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#0D1412] border border-[#0C6B52]/40 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#063C2D] border border-[#D9B45F]/30 flex items-center justify-center text-[#D9B45F] mb-5">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-[#F3EFE3] font-normal mb-3">
                2. Commercial &amp; Local Search Visibility (Google Search + Maps)
              </h3>
              <p className="text-xs sm:text-sm text-[#9D9B91] leading-relaxed font-light mb-4">
                We match service pages and your Google Business Profile to the searches buyers make when they are ready to contact someone.
              </p>
            </div>
            <ul className="space-y-2 border-t border-[#0C6B52]/30 pt-4 text-xs text-[#ECE7D8]/80">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Service and location page structure</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Google Business Profile setup and consistency</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Directory listings with matching business details</li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#0D1412] border border-[#0C6B52]/40 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#063C2D] border border-[#D9B45F]/30 flex items-center justify-center text-[#D9B45F] mb-5">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-[#F3EFE3] font-normal mb-3">
                3. High-Intent Content &amp; Internal Linking
              </h3>
              <p className="text-xs sm:text-sm text-[#9D9B91] leading-relaxed font-light mb-4">
                We write pages that answer specific buyer questions, then link them so authority flows to the pages that earn enquiries.
              </p>
            </div>
            <ul className="space-y-2 border-t border-[#0C6B52]/30 pt-4 text-xs text-[#ECE7D8]/80">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Content plan built from real search queries</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Direct answers placed under question headings</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Internal links pointing to commercial pages</li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#0D1412] border border-[#0C6B52]/40 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#063C2D] border border-[#D9B45F]/30 flex items-center justify-center text-[#D9B45F] mb-5">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-[#F3EFE3] font-normal mb-3">
                4. Schema.org &amp; AI Search (GEO) Optimization
              </h3>
              <p className="text-xs sm:text-sm text-[#9D9B91] leading-relaxed font-light mb-4">
                We add accurate structured data and clear answer blocks so search engines and AI tools can identify and quote your business.
              </p>
            </div>
            <ul className="space-y-2 border-t border-[#0C6B52]/30 pt-4 text-xs text-[#ECE7D8]/80">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Organization, Service and FAQ markup matching page content</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Consistent business details across web profiles</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Monthly checks of ChatGPT, Perplexity and Google answers</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. FREQUENTLY ASKED QUESTIONS */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto mb-16 sm:mb-24">
        <div className="text-center mb-10 sm:mb-12">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase mb-2 block">
            COMMON INQUIRIES
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] font-normal">
            Frequently Asked Questions About SEO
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

      
      {/* 4.5. RELATED SEO ARTICLES & GUIDES */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto mb-16 sm:mb-24">
        <div className="text-center mb-8">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase mb-2 block">
            EDITORIAL PERSPECTIVES
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] font-normal">
            Technical SEO & Search Strategy Guides
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/insights/how-to-rank-in-chatgpt-google-ai-overviews-india"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors mb-2">
              How to Rank in ChatGPT &amp; Google AI Overviews
            </h3>
            <p className="text-xs text-[#9D9B91] font-light leading-relaxed">
              Practical steps to structure answers, Schema.org markup and brand details so AI search tools quote your business.
            </p>
          </Link>

          <Link
            href="/insights/fix-crawled-currently-not-indexed-google-search-console"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors mb-2">
              Fix &quot;Crawled – Currently Not Indexed&quot; in GSC
            </h3>
            <p className="text-xs text-[#9D9B91] font-light leading-relaxed">
              How to diagnose weak internal links, thin pages and canonical mismatches holding back Google indexing.
            </p>
          </Link>

          <Link
            href="/insights/nextjs-vs-wordpress-seo-core-web-vitals"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors mb-2">
              Next.js vs WordPress for SEO (2026)
            </h3>
            <p className="text-xs text-[#9D9B91] font-light leading-relaxed">
              A side-by-side comparison of Core Web Vitals, crawl efficiency and technical SEO control.
            </p>
          </Link>

          <Link
            href="/insights/seo-geo-search-visibility-prepare-for-ai-search"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors mb-2">
              Traditional SEO vs AI Search (2026 Guide)
            </h3>
            <p className="text-xs text-[#9D9B91] font-light leading-relaxed">
              How search visibility is shifting and what businesses should build to stay visible in both.
            </p>
          </Link>
        </div>
      </section>

      {/* 5. WHATSAPP CONVERSION CTA */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#063C2D] via-[#071E18] to-[#070A09] border border-[#D9B45F]/40 text-center relative overflow-hidden shadow-2xl">
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal mb-4">
            Find out what is holding your site back
          </h2>
          <p className="font-sans text-xs sm:text-base text-[#ECE7D8]/80 max-w-xl mx-auto mb-8 font-light leading-relaxed">
            Send us your website link and we will review it, then explain the main search blockers and what fixing them would involve.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 hover:-translate-y-0.5 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-xl hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase transition-all duration-300 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-lg hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <span>Contact Our Team</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
