import React from 'react';
import Link from 'next/link';
import { 
  ArrowUpRight, 
  MessageCircle, 
  Building2, 
  HeartPulse, 
  Calendar, 
  Paintbrush, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe
} from 'lucide-react';
import JsonLd, { buildBreadcrumbs, buildFaqSchema } from '../../src/components/common/JsonLd';

export const metadata = {
  title: 'Industries We Build For',
  description: 'Specialized Next.js web design and technical SEO for doctors & clinics, interior designers, event planners, and real estate developers.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/industries',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/industries',
    siteName: 'Siyara Innovations',
    title: 'Industries We Build For | Siyara Innovations',
    description: 'Specialized Next.js web design and technical SEO for doctors & clinics, interior designers, event planners, and real estate developers.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Industries We Build For · Siyara Innovations',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industries We Build For | Siyara Innovations',
    description: 'Specialized Next.js web design and technical SEO for doctors & clinics, interior designers, event planners, and real estate developers.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

const industries = [
  {
    name: 'Healthcare & Clinics',
    slug: '/industries/healthcare',
    icon: HeartPulse,
    tagline: 'Doctor Profiles, Appointment Funnels & Local SEO',
    description: 'Fast clinic and hospital websites with clear treatment pages, doctor credentials, one-tap WhatsApp or call booking, and Google Maps visibility for local patients.',
    deliverables: [
      'Doctor profiles & qualifications',
      'One-tap WhatsApp & call booking',
      'Clinic & treatment Schema.org markup',
      'Google Business Profile & Maps SEO'
    ]
  },
  {
    name: 'Interior Design & Architecture',
    slug: '/industries/interior-design',
    icon: Paintbrush,
    tagline: 'Fast Project Galleries & Consultation Briefs',
    description: 'Gallery-grade Next.js portfolios for interior designers and architects. Heavy project photos load quickly on mobile, and enquiry forms qualify residential and commercial briefs.',
    deliverables: [
      'Clean project case study layouts',
      'Compressed WebP/AVIF mobile galleries',
      'Budget & timeline enquiry filtering',
      'Local & national Google search setup'
    ]
  },
  {
    name: 'Event Management & Weddings',
    slug: '/industries/event-management',
    icon: Calendar,
    tagline: 'High-Impact Showcases & Date Availability Inquiries',
    description: 'Fast event and wedding planner websites that look sharp on mobile, showcase real celebrations without slow sliders, and capture event dates, venues, and budgets upfront.',
    deliverables: [
      'Fast photo & video lookbooks',
      'Event date & budget enquiry forms',
      'Direct WhatsApp consultation links',
      'Google Search visibility beyond Instagram'
    ]
  },
  {
    name: 'Real Estate & Developers',
    slug: '/industries/real-estate',
    icon: Building2,
    tagline: 'Fast Project Microsites & Paid-Ad Lead Funnels',
    description: 'Quick-loading project pages for builders and developers with above-the-fold RERA details, BHK and budget filters, and instant WhatsApp site-visit booking.',
    deliverables: [
      'Floor plans & unit filters on mobile',
      'Above-the-fold RERA & QR display',
      'WhatsApp & call site-visit routing',
      'Ad-ready landing page speed (< 1.5s)'
    ]
  }
];

const faqs = [
  {
    q: 'Why do you focus on these four industries?',
    a: 'Each of these sectors has distinct buyer trust requirements. A patient looking for a doctor checks credentials and distance, while a homebuyer checks RERA details and floor plans. Focusing on four industries lets us build pages that match how your buyers actually decide.',
  },
  {
    q: 'Do you work with businesses outside these four industries?',
    a: 'Yes. While healthcare, interior design, events, and real estate are our main industry focus, our core web design, technical SEO, branding, and social media services work for B2B firms, D2C brands, and service businesses across India and worldwide.',
  },
  {
    q: 'How does industry-focused SEO differ from generic SEO?',
    a: 'Instead of chasing broad, low-intent keywords, we structure pages around the exact searches your buyers make—like specific treatments, project locations, or design services—and add matching Schema.org markup so Google and AI tools understand what you offer.',
  },
];

export default function IndustriesHubPage() {
  const breadcrumbsSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Industries', url: 'https://www.siyaradigitals.com/industries' },
  ]);

  const faqSchema = buildFaqSchema(faqs);

  const fullSchema = {
    '@context': 'https://schema.org',
    '@graph': [breadcrumbsSchema, faqSchema],
  };

  const whatsappUrl = 'https://wa.me/919587269209?text=Hi%20Siyara%20Innovations%2C%20I%20would%20like%20to%20discuss%20digital%20solutions%20for%20my%20industry.';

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
              INDUSTRIES WE BUILD FOR · INDIA &amp; GLOBAL
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#F3EFE3] leading-[1.15] mb-5 sm:mb-6 break-words">
            Websites and SEO built for four high-trust industries.
          </h1>

          <p className="font-sans text-sm sm:text-lg text-[#9D9B91] max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-light">
            We build custom Next.js websites and local SEO around how your buyers actually compare options and get in touch—no generic templates.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] text-xs font-bold tracking-[0.16em] uppercase rounded-full transition-all duration-300 shadow-xl hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] hover:-translate-y-0.5 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>DISCUSS YOUR SECTOR ON WHATSAPP</span>
            </a>
            <Link
              href="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] text-xs font-semibold tracking-[0.16em] uppercase rounded-full transition-all duration-300 shadow-lg hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <span>EXPLORE ALL SERVICES</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. FOUR INDUSTRY PRACTICES */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-6xl mx-auto mb-16 sm:mb-24">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase mb-2 block">
            FOCUSED EXPERTISE
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            Four industries we build for
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <div 
                key={idx}
                className="p-7 sm:p-9 rounded-2xl bg-[#0D1412] border border-[#0C6B52]/40 flex flex-col justify-between hover:border-[#D9B45F]/50 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#063C2D] border border-[#D9B45F]/30 flex items-center justify-center text-[#D9B45F] group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-sans font-semibold tracking-[0.18em] text-[#D9B45F] uppercase">
                      PRACTICE 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl text-[#F3EFE3] font-normal mb-2 group-hover:text-[#E8C979] transition-colors">
                    {ind.name}
                  </h3>
                  <div className="text-xs font-sans text-[#D9B45F] font-medium tracking-wide mb-4">
                    {ind.tagline}
                  </div>
                  <p className="text-xs sm:text-sm text-[#9D9B91] leading-relaxed font-light mb-6">
                    {ind.description}
                  </p>

                  <div className="space-y-2 border-t border-[#0C6B52]/30 pt-4 mb-6">
                    {ind.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-2 text-xs text-[#ECE7D8]/80 font-light">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={ind.slug}
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#D9B45F] hover:text-[#E8C979] pt-2"
                >
                  <span>EXPLORE {ind.name.toUpperCase()} SOLUTIONS</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            );
          })}

        {/* Additional Sectors We Support */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-[#0C6B52]/30 text-center">
          <p className="text-xs font-sans text-[#9D9B91] uppercase tracking-[0.16em] mb-4">
            More Jaipur Industry Silos
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 text-xs font-sans text-[#D9B45F]">
            <Link href="/industries/jewellery-gemstones" className="hover:underline">
              Jewellery &amp; Gemstones
            </Link>
            <span className="text-[#0C6B52]">·</span>
            <Link href="/industries/hotels-resorts" className="hover:underline">
              Hotels, Resorts &amp; Venues
            </Link>
            <span className="text-[#0C6B52]">·</span>
            <Link href="/industries/coaching-education" className="hover:underline">
              Coaching &amp; Education
            </Link>
            <span className="text-[#0C6B52]">·</span>
            <Link href="/industries/saas-b2b" className="hover:underline">
              SaaS &amp; B2B
            </Link>
          </div>
        </div>

        </div>
      </section>

      {/* 3. FREQUENTLY ASKED QUESTIONS */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto mb-16 sm:mb-24">
        <div className="text-center mb-10 sm:mb-12">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase mb-2 block">
            QUESTIONS &amp; ANSWERS
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] font-normal">
            Frequently Asked Questions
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

      {/* 4. WHATSAPP CONVERSION CTA */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#063C2D] via-[#071E18] to-[#070A09] border border-[#D9B45F]/40 text-center relative overflow-hidden shadow-2xl">
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal mb-4">
            Don&apos;t see your industry listed?
          </h2>
          <p className="font-sans text-xs sm:text-base text-[#ECE7D8]/80 max-w-xl mx-auto mb-8 font-light leading-relaxed">
            Message us on WhatsApp with your website link or business type, and we will tell you honestly how we can help.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] text-xs font-bold tracking-[0.16em] uppercase rounded-full transition-all duration-300 shadow-xl hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>CONNECT WITH OUR INDUSTRY TEAM ON WHATSAPP</span>
          </a>
        </div>
      </section>
    </div>
  );
}
