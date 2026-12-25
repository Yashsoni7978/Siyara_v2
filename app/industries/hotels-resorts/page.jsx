import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  MessageCircle,
  Building,
  CalendarCheck,
  Sparkles,
  MapPin,
  Webhook,
  Globe,
  Zap,
} from 'lucide-react';
import JsonLd, { buildBreadcrumbs, buildServiceSchema, buildFaqSchema } from '../../../src/components/common/JsonLd';
import { siteConfig } from '@/data/siteConfig';

export const metadata = {
  title: 'Hotel & Resort Marketing Agency Jaipur',
  description:
    'Direct-booking websites, wedding venue SEO, and Google Maps growth for hotels & resorts in Jaipur, Pushkar, and Udaipur by Siyara Innovations.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/industries/hotels-resorts',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/industries/hotels-resorts',
    siteName: 'Siyara Innovations',
    title: 'Hotel & Resort Marketing Agency Jaipur | Siyara Innovations',
    description:
      'Direct-booking websites, wedding venue SEO, and Google Maps growth for hotels & resorts in Jaipur, Pushkar, and Udaipur by Siyara Innovations.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Hotel & Resort Marketing Agency Jaipur · Siyara Innovations',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hotel & Resort Marketing Agency Jaipur | Siyara Innovations',
    description:
      'Direct-booking websites, wedding venue SEO, and Google Maps growth for hotels & resorts in Jaipur, Pushkar, and Udaipur by Siyara Innovations.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

const deliverables = [
  {
    icon: CalendarCheck,
    title: '1. Direct-Booking & Banquet Inquiry Funnels',
    desc: 'High-converting room, lawn, and destination wedding inquiry flows built to reduce dependence on 18–25% OTA commissions.',
  },
  {
    icon: Sparkles,
    title: '2. Wedding Venue & MICE Corporate SEO',
    desc: 'Dedicated landing sections for sangeet lawns, corporate offsites, room inventory, and catering capacity.',
  },
  {
    icon: MapPin,
    title: '3. Google Business Profile & Map Pack Dominance',
    desc: 'Optimizing hotel and resort categories, geo-tagged property photography, Q&A, and review workflows.',
  },
  {
    icon: Webhook,
    title: '4. AI & WhatsApp Banquet CRM',
    desc: 'Automated lead capture for wedding planners and families, with instant brochure delivery and follow-up reminders.',
  },
  {
    icon: Globe,
    title: '5. GEO for AI Travel & Venue Recommendations',
    desc: 'Structuring Hotel and EventVenue schema plus llms.txt signals so AI assistants recommend your property accurately.',
  },
  {
    icon: Zap,
    title: '6. Fast Mobile Performance for Visual Properties',
    desc: 'Crisp WebP galleries and virtual-tour embeds that load quickly on 4G/5G without layout shift.',
  },
];

const workflowSteps = [
  {
    step: '01',
    title: 'OTA & Funnel Audit',
    desc: 'We review your current direct vs. OTA traffic, booking engine handoff, and wedding or corporate enquiry drop-offs.',
  },
  {
    step: '02',
    title: 'Property UI & Banquet Pages',
    desc: 'We design fast WebP room galleries, lawn capacity tables, and direct WhatsApp or booking-engine CTAs.',
  },
  {
    step: '03',
    title: 'Local SEO, GBP & CRM Setup',
    desc: 'We optimize your Google Business Profile, add Hotel/EventVenue schema, and route banquet leads into your CRM.',
  },
  {
    step: '04',
    title: 'Peak-Season Lead Tracking',
    desc: 'We tag GBP and website links with UTM parameters so you see exact direct calls, wedding briefs, and room clicks.',
  },
];

const faqs = [
  {
    q: 'Can you integrate our existing booking engine (Staah, eZee, Cloudbeds) into a custom website?',
    a: 'Yes. We connect your custom Next.js website directly to Staah, eZee, Cloudbeds, or any channel manager booking widget with clean UTM tracking and fast mobile handoff.',
  },
  {
    q: 'How do you help Jaipur resorts get more destination wedding inquiries?',
    a: 'We build dedicated wedding and banquet sections detailing lawn capacities, room counts, catering options, and event galleries, paired with SEO for destination wedding searches and instant WhatsApp brochure delivery.',
  },
  {
    q: 'How does Google Business Profile optimization increase direct hotel bookings?',
    a: 'Optimizing your primary hotel/resort category, uploading authentic property photos, keeping Q&As updated, and adding a UTM-tagged direct website link drives more calls and direct bookings before guests click an OTA listing.',
  },
  {
    q: 'Can we track WhatsApp and phone leads separately from OTA traffic?',
    a: 'Yes. We configure UTM parameters on your GBP links plus event tracking on WhatsApp, call, and banquet form buttons so monthly reports separate direct enquiries from OTA referrals.',
  },
];

export default function HotelsResortsIndustryPage() {
  const pageUrl = 'https://www.siyaradigitals.com/industries/hotels-resorts';

  const breadcrumbsSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Industries', url: 'https://www.siyaradigitals.com/industries' },
    { name: 'Hotels & Resorts', url: pageUrl },
  ]);

  const serviceSchema = {
    ...buildServiceSchema({
      name: 'Direct-Booking Websites & Local SEO for Hotels, Resorts & Wedding Venues',
      serviceType: 'Hospitality Website Design, Direct Booking & Local SEO',
      description:
        'Direct-booking websites, wedding venue SEO, and Google Maps growth for hotels & resorts in Jaipur, Pushkar, and Udaipur by Siyara Innovations.',
      url: pageUrl,
    }),
    areaServed: [
      { '@type': 'City', name: 'Jaipur' },
      { '@type': 'City', name: 'Pushkar' },
      { '@type': 'City', name: 'Udaipur' },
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
              HOTELS, RESORTS &amp; VENUES · RAJASTHAN
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#F3EFE3] leading-[1.15] mb-5 sm:mb-6 break-words">
            Direct-Booking Websites &amp; Local SEO for Hotels, Resorts &amp; Wedding Venues
          </h1>

          <p className="font-sans text-sm sm:text-lg text-[#9D9B91] max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-light">
            Siyara Innovations helps heritage havelis, luxury resorts, and destination wedding venues across Jaipur (Kukas, Ajmer Road, Tonk Road), Pushkar, and Udaipur cut OTA commissions and capture direct room and banquet inquiries.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 hover:-translate-y-0.5 min-h-[44px] bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-xl hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <span>Request a Property Proposal</span>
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
            Six systems built to grow direct bookings &amp; banquet leads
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
            From OTA dependence to direct property enquiries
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
            Questions from hotels, resorts &amp; wedding venues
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
              Clear ₹ bands for resort websites, SEO retainers, and banquet CRM integrations.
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
              Rank your resort or banquet venue in the Map Pack with UTM-tracked direct booking links.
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
              Capture wedding planner and family enquiries automatically with instant WhatsApp brochures.
            </p>
          </Link>

          <Link
            href="/insights/google-business-profile-optimization-jaipur-2027"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors mb-2">
              Google Business Profile Optimization in Jaipur (2027)
            </h3>
            <p className="text-xs text-[#9D9B91] font-light leading-relaxed">
              Follow our 6-step GBP checklist for categories, geo-relevant photos, and UTM tracking.
            </p>
          </Link>
        </div>
      </section>

      {/* 6. CLOSING CTA */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#063C2D] via-[#071E18] to-[#070A09] border border-[#D9B45F]/40 text-center relative overflow-hidden shadow-2xl">
          <Building className="w-8 h-8 text-[#D9B45F] mx-auto mb-4" />
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal mb-4">
            Ready to drive more direct room &amp; wedding bookings?
          </h2>
          <p className="font-sans text-xs sm:text-base text-[#ECE7D8]/80 max-w-xl mx-auto mb-8 font-light leading-relaxed">
            Send us your property website or Google Maps link, and we will share clear steps to capture more direct enquiries.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 hover:-translate-y-0.5 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-xl hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <span>Request a Property Audit</span>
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
