import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  MessageCircle,
  MapPin,
  CheckCircle2,
  Tag,
  ListChecks,
  Star,
  Camera,
  ShieldCheck,
} from 'lucide-react';
import JsonLd, { buildBreadcrumbs, buildServiceSchema, buildFaqSchema } from '../../../src/components/common/JsonLd';
import { siteConfig } from '@/data/siteConfig';

export const metadata = {
  title: 'Google Business Profile SEO Jaipur',
  description:
    "Rank in Jaipur's Google Map Pack with Siyara Innovations. Complete Google Business Profile optimization, local SEO, review strategy & UTM tracking.",
  alternates: {
    canonical: 'https://www.siyaradigitals.com/services/google-business-profile-jaipur',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/services/google-business-profile-jaipur',
    siteName: 'Siyara Innovations',
    title: 'Google Business Profile SEO Jaipur | Siyara Innovations',
    description:
      "Rank in Jaipur's Google Map Pack with Siyara Innovations. Complete Google Business Profile optimization, local SEO, review strategy & UTM tracking.",
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Google Business Profile SEO Jaipur · Siyara Innovations',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Google Business Profile SEO Jaipur | Siyara Innovations',
    description:
      "Rank in Jaipur's Google Map Pack with Siyara Innovations. Complete Google Business Profile optimization, local SEO, review strategy & UTM tracking.",
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

const deliverables = [
  {
    icon: Tag,
    title: '1. Primary & Secondary Category Setup',
    desc: 'Locking the highest-converting primary category and compliant secondary categories without keyword stuffing or suspension risk.',
  },
  {
    icon: MapPin,
    title: '2. Jaipur Service-Area & Locality Targeting',
    desc: 'Precision coverage across Mansarovar, Vaishali Nagar, Malviya Nagar, C-Scheme, Jhotwara, Sitapura, and Tonk Road.',
  },
  {
    icon: ListChecks,
    title: '3. Services, Products & Q&A Buildout',
    desc: 'Manually structured service catalogs, concise descriptions, and buyer FAQs that match long-tail local searches.',
  },
  {
    icon: Star,
    title: '4. Review Velocity & Natural Responses',
    desc: 'Practical review-generation workflows and timely, context-rich replies within 48 hours mentioning the service and locality naturally.',
  },
  {
    icon: Camera,
    title: '5. Weekly Posts, Photos & UTM Tracking',
    desc: 'Authentic storefront and project photo cadence plus UTM-tagged website links so Google Analytics tracks exact Map Pack leads.',
  },
  {
    icon: ShieldCheck,
    title: '6. NAP Citation Parity & Multi-Location Support',
    desc: 'Aligning Name, Address, Phone, and URLs across your website, Justdial, and local directories for consistent trust signals.',
  },
];

const workflowSteps = [
  {
    step: '01',
    title: 'GBP & Competitor Audit',
    desc: 'We benchmark your current listing against the top 3 Map Pack competitors in your Jaipur locality and spot category or NAP mismatches.',
  },
  {
    step: '02',
    title: 'Category, Copy & Citation Sync',
    desc: 'We update primary/secondary categories, build out your Services tab, add UTM tracking, and align website and directory NAP details.',
  },
  {
    step: '03',
    title: 'Media, Posts & Review Cadence',
    desc: 'We set up a repeatable weekly photo/post schedule and a simple QR/WhatsApp review workflow with natural 48-hour responses.',
  },
  {
    step: '04',
    title: 'Monthly Call & Map Pack Reporting',
    desc: 'You receive a clear monthly report tracking Map Pack calls, direction requests, UTM website clicks, and search queries.',
  },
];

const bestFitBusinesses = [
  {
    title: 'Clinics, Dentists & Diagnostics',
    desc: 'Patients searching "dentist in Mansarovar" or "clinic near me" call directly from the Map Pack when categories, timings, and reviews are clear.',
  },
  {
    title: 'Coaching Centres & Schools',
    desc: 'Parents and students in Gopalpura, Vaishali Nagar, or Jhotwara compare ratings, photos, and directions before visiting.',
  },
  {
    title: 'Hotels, Resorts & Wedding Venues',
    desc: 'Showcase authentic property photos, Q&As, and UTM-tracked booking links to capture direct enquiries without OTA commissions.',
  },
  {
    title: 'Jewellers, Interior Studios & Local Brands',
    desc: 'Stand out in Johari Bazaar, C-Scheme, or Malviya Nagar with updated product catalogs and consistent local citations.',
  },
];

const faqs = [
  {
    q: 'How long does it take to see Map Pack ranking improvements in Jaipur?',
    a: 'Category fixes, NAP alignment, and Services buildouts often show movement in calls and impressions within 3 to 6 weeks, while competitive top-3 Map Pack placements typically build over 60 to 90 days of steady review velocity and local signals.',
  },
  {
    q: 'Can you optimize a service-area business without showing a home address publicly?',
    a: 'Yes. If you visit clients rather than hosting walk-ins at an office, we configure your Google Business Profile as a compliant service-area business covering specific Jaipur localities while keeping your residential street address hidden.',
  },
  {
    q: 'Why is UTM tracking important on a Google Business Profile?',
    a: 'Without UTM parameters on your GBP website button, Google Analytics lumps Map Pack clicks into general organic traffic. UTM tagging shows you the exact sessions, form fills, and WhatsApp clicks coming from Google Maps.',
  },
  {
    q: 'Can you manage multiple Jaipur office or branch listings under one brand?',
    a: 'Yes, provided each location has a distinct, verifiable physical presence or compliant service-area setup and links to a dedicated location or contact page on your website.',
  },
  {
    q: 'Do we need a website to rank well on Google Maps in Jaipur?',
    a: 'While a profile can appear without a site, linking to a fast, well-structured website with matching NAP details, LocalBusiness schema, and clear service pages significantly strengthens Map Pack rankings and converts more clicks into enquiries.',
  },
];

export default function GoogleBusinessProfileJaipurPage() {
  const breadcrumbsSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Services', url: 'https://www.siyaradigitals.com/services' },
    {
      name: 'Google Business Profile Jaipur',
      url: 'https://www.siyaradigitals.com/services/google-business-profile-jaipur',
    },
  ]);

  const serviceSchema = {
    ...buildServiceSchema({
      name: 'Google Business Profile Optimization & Map Pack SEO in Jaipur',
      serviceType: 'Google Business Profile Management & Local SEO',
      description:
        "Rank in Jaipur's Google Map Pack with Siyara Innovations. Complete Google Business Profile optimization, local SEO, review strategy & UTM tracking.",
      url: 'https://www.siyaradigitals.com/services/google-business-profile-jaipur',
    }),
    areaServed: [
      { '@type': 'City', name: 'Jaipur' },
      { '@type': 'State', name: 'Rajasthan' },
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
              LOCAL SEO &amp; MAP PACK · JAIPUR
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#F3EFE3] leading-[1.15] mb-5 sm:mb-6 break-words">
            Google Business Profile Optimization &amp; Map Pack SEO in Jaipur
          </h1>

          <p className="font-sans text-sm sm:text-lg text-[#9D9B91] max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-light">
            Structured Google Business Profile management turns local Jaipur searches into direct phone calls, direction requests, and UTM-tracked website enquiries, without spammy tactics that risk suspension.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <a
              href={siteConfig.whatsappUrl}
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
              <span>Request a GBP Audit</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. 6 CORE DELIVERABLES */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-6xl mx-auto mb-16 sm:mb-24">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase mb-2 block">
            CORE DELIVERABLES
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            Six pillars of our Jaipur Google Business Profile work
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

      {/* 3. 4-STEP LOCAL RANKING WORKFLOW */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-6xl mx-auto mb-16 sm:mb-24">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase mb-2 block">
            OUR WORKFLOW
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            How we move Jaipur listings into the Map Pack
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

      {/* 4. BEST-FIT JAIPUR BUSINESSES */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-5xl mx-auto mb-16 sm:mb-24">
        <div className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-[#0D1412] border border-[#0C6B52]/40">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase block mb-2">
            BEST-FIT BUSINESSES
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] font-normal mb-6">
            Jaipur businesses that win the most leads from Google Maps
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {bestFitBusinesses.map((item) => (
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

      {/* 5. FREQUENTLY ASKED QUESTIONS */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto mb-16 sm:mb-24">
        <div className="text-center mb-10 sm:mb-12">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase mb-2 block">
            COMMON QUESTIONS
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] font-normal">
            Questions about Google Business Profile SEO in Jaipur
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

      {/* 6. RELATED GUIDES & SERVICES */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto mb-16 sm:mb-24">
        <div className="text-center mb-8">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase mb-2 block">
            RELATED RESOURCES
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] font-normal">
            Connected guides &amp; services
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/insights/google-business-profile-optimization-jaipur-2027"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors mb-2">
              Google Business Profile Optimization in Jaipur (2027 Playbook)
            </h3>
            <p className="text-xs text-[#9D9B91] font-light leading-relaxed">
              Our 6-step checklist for categories, Jaipur service areas, review replies, and UTM tracking.
            </p>
          </Link>

          <Link
            href="/services/seo-services"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors mb-2">
              Technical SEO &amp; AI Search Services
            </h3>
            <p className="text-xs text-[#9D9B91] font-light leading-relaxed">
              Full technical SEO, Schema.org markup, and AI search visibility to support your local rankings.
            </p>
          </Link>
        </div>
      </section>

      {/* 7. CLOSING CTA */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#063C2D] via-[#071E18] to-[#070A09] border border-[#D9B45F]/40 text-center relative overflow-hidden shadow-2xl">
          <MapPin className="w-8 h-8 text-[#D9B45F] mx-auto mb-4" />
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal mb-4">
            Want more calls and directions from Google Maps?
          </h2>
          <p className="font-sans text-xs sm:text-base text-[#ECE7D8]/80 max-w-xl mx-auto mb-8 font-light leading-relaxed">
            Send us your Google Business Profile link on WhatsApp, and we will tell you what is holding it back from the top 3 in Jaipur.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <a
              href={siteConfig.whatsappUrl}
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
