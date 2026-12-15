import React from 'react';
import Link from 'next/link';
import { 
  ArrowUpRight, 
  MessageCircle, 
  Palette, 
  CheckCircle2, 
  TrendingUp, 
  Layers, 
  Sparkles, 
  Compass, 
  BookOpen, 
  HelpCircle,
  ShieldCheck
} from 'lucide-react';
import JsonLd, { buildBreadcrumbs, buildServiceSchema, buildFaqSchema } from '../../../src/components/common/JsonLd';

export const metadata = {
  title: 'Brand Identity & Positioning',
  description: 'Clear brand positioning, logo design, typography and guidelines for businesses across India and worldwide, applied consistently across web and print.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/services/branding',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/services/branding',
    siteName: 'Siyara Innovations',
    title: 'Brand Identity & Positioning | Siyara Innovations',
    description: 'Clear brand positioning, logo design, typography and guidelines for businesses across India and worldwide, applied consistently across web and print.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Brand Identity & Positioning · Siyara Innovations',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brand Identity & Positioning | Siyara Innovations',
    description: 'Clear brand positioning, logo design, typography and guidelines for businesses across India and worldwide, applied consistently across web and print.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

const faqs = [
  {
    q: 'How long does a full brand identity project take?',
    a: 'A full identity project typically takes four to six weeks: about one week for positioning, two for logo and visual direction, and one to two for guidelines and files. Smaller scopes can move faster. Delays usually come from slow feedback rounds, so we agree review dates upfront.',
  },
  {
    q: 'What exact files and deliverables do we receive at handover?',
    a: 'You receive logo files in vector and image formats such as SVG, PDF and PNG, colour and font specifications, a brand guidelines document, and templates for core materials such as social posts and a business card. We confirm the exact list in writing before starting.',
  },
  {
    q: 'Do you write brand messaging and positioning, or only design the logo?',
    a: 'Yes, we write the positioning statement, core message and short descriptors before designing, because visuals without a clear message look good but say little. If you already have positioning, we review it and design around it instead of starting again.',
  },
  {
    q: 'Do we get full ownership and editable source files once completed?',
    a: 'Yes. Once the project is paid in full, you own the final logo, colours and guidelines, and we hand over the editable source files. We confirm ownership terms in writing in the project agreement, including any licensed fonts that need separate purchase.',
  },
];

export default function BrandingServicePage() {
  const breadcrumbsSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Services', url: 'https://www.siyaradigitals.com/services' },
    { name: 'Branding & Identity', url: 'https://www.siyaradigitals.com/services/branding' },
  ]);

  const serviceSchema = {
    ...buildServiceSchema({
      name: 'Brand Identity & Positioning',
      serviceType: 'Brand Identity Design',
      description: 'Clear brand positioning, logo design, typography and guidelines for businesses across India and worldwide, applied consistently across web and print.',
      url: 'https://www.siyaradigitals.com/services/branding',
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

  const whatsappUrl = 'https://wa.me/919587269209?text=Hi%20Siyara%20Innovations%2C%20I%20am%20interested%20in%20your%20Brand%20Strategy%20and%20Logo%20Design%20services.';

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
            Brand identity that makes buyers choose you
          </h1>

          <p className="font-sans text-sm sm:text-lg text-[#9D9B91] max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-light">
            We define your market position and core message, design a logo and visual identity, set typography and colour, and document guidelines so your website, social profiles and print material all look consistent.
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
              href="/work"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase transition-all duration-300 min-h-[44px] bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-lg hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <span>View Our Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. DIRECT ANSWER & STRATEGIC RATIONALE */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-5xl mx-auto mb-16 sm:mb-24 space-y-8">
        <div className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-[#0D1412] border border-[#0C6B52]/40 relative overflow-hidden shadow-2xl">
          <div className="relative z-10 space-y-4 text-[#ECE7D8]/90 font-sans text-sm sm:text-base leading-relaxed font-light">
            <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase block">
              DIRECT OVERVIEW
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] font-normal">
              Why do generic visuals cost businesses margin?
            </h2>
            <p>
              When your logo, colours and wording look like everyone else in your category, buyers have no quick way to judge you. They compare on price, ask for discounts and hesitate to pay more for quality they cannot see. A clear brand fixes that by stating who you serve, what you do differently and why it matters, then showing it consistently on your website, social profiles, proposals and print. It will not replace a good product or fair pricing. It makes your quality easier to recognise, so sales conversations start from value instead of rates. Consistent branding also helps ads and posts work harder, because every touchpoint feels like the same business.
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-[#0B110F] border border-[#D9B45F]/30 relative overflow-hidden shadow-2xl">
          <div className="relative z-10 space-y-6 text-[#ECE7D8]/90 font-sans text-sm sm:text-base leading-relaxed font-light">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] font-normal mb-4">
              Why does positioning come before the logo?
            </h2>
            <p>
              A logo is a visual answer to a question most businesses have not asked yet: who are we for, and why should they pick us over the next option? Without that answer, designers guess, and the result looks fine but says nothing specific.
            </p>
            <p>
              So we start with your customers, competitors and strengths. We write a positioning statement and core message, test them with you, and only then design. Colour, type and logo choices follow from decisions you already understand and can defend.
            </p>
            <div className="pt-2">
              <Link
                href="/insights/what-is-brand-strategy-framework"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#D9B45F] hover:text-[#E8C979] transition-colors"
              >
                <span>Read our Brand Strategy Framework Guide</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUR CORE BRANDING DELIVERABLES */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-6xl mx-auto mb-16 sm:mb-24">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase mb-2 block">
            WHAT YOU GET
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            What you receive at the end of a branding project
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0D1412] border border-[#0C6B52]/40 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#063C2D] border border-[#D9B45F]/30 flex items-center justify-center text-[#D9B45F] mb-5">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-[#F3EFE3] font-normal mb-3">
                1. Positioning &amp; Core Messaging
              </h3>
              <p className="text-xs sm:text-sm text-[#9D9B91] leading-relaxed font-light mb-4">
                We define who you serve, what makes you different and how you say it, in plain language your team can reuse.
              </p>
            </div>
            <ul className="space-y-2 border-t border-[#0C6B52]/30 pt-4 text-xs text-[#ECE7D8]/80">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Customer and competitor review</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Positioning statement and core message</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Short descriptors for website and profiles</li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#0D1412] border border-[#0C6B52]/40 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#063C2D] border border-[#D9B45F]/30 flex items-center justify-center text-[#D9B45F] mb-5">
                <Palette className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-[#F3EFE3] font-normal mb-3">
                2. Logo System &amp; Visual Mark
              </h3>
              <p className="text-xs sm:text-sm text-[#9D9B91] leading-relaxed font-light mb-4">
                We design a logo that works at small sizes, on dark and light backgrounds, and across social, web and print.
              </p>
            </div>
            <ul className="space-y-2 border-t border-[#0C6B52]/30 pt-4 text-xs text-[#ECE7D8]/80">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Primary logo and simplified versions</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Icon or monogram for small spaces</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Clear-space and minimum size rules</li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#0D1412] border border-[#0C6B52]/40 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#063C2D] border border-[#D9B45F]/30 flex items-center justify-center text-[#D9B45F] mb-5">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-[#F3EFE3] font-normal mb-3">
                3. Colour, Typography &amp; UI Tokens
              </h3>
              <p className="text-xs sm:text-sm text-[#9D9B91] leading-relaxed font-light mb-4">
                We choose colours and fonts with exact values, so designers and developers reproduce your identity the same way every time.
              </p>
            </div>
            <ul className="space-y-2 border-t border-[#0C6B52]/30 pt-4 text-xs text-[#ECE7D8]/80">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Colour palette with hex and print values</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Heading and body font pairings</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Button, spacing and link style tokens</li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#0D1412] border border-[#0C6B52]/40 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#063C2D] border border-[#D9B45F]/30 flex items-center justify-center text-[#D9B45F] mb-5">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-[#F3EFE3] font-normal mb-3">
                4. Brand Guidelines &amp; Everyday Collateral
              </h3>
              <p className="text-xs sm:text-sm text-[#9D9B91] leading-relaxed font-light mb-4">
                We document how to use the identity and apply it to the materials you use every week.
              </p>
            </div>
            <ul className="space-y-2 border-t border-[#0C6B52]/30 pt-4 text-xs text-[#ECE7D8]/80">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Brand guidelines document for your team</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Business card and letterhead designs</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D9B45F]" /> Social post and profile templates</li>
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
            Frequently Asked Questions About Branding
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

      {/* 5. WHATSAPP CONVERSION CTA */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#063C2D] via-[#071E18] to-[#070A09] border border-[#D9B45F]/40 text-center relative overflow-hidden shadow-2xl">
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal mb-4">
            Start with a clear brand message
          </h2>
          <p className="font-sans text-xs sm:text-base text-[#ECE7D8]/80 max-w-xl mx-auto mb-8 font-light leading-relaxed">
            Tell us about your business and customers, and we will outline the positioning work and timeline needed for your brand.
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
              href="/work"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase transition-all duration-300 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-lg hover:shadow-[0_0_16px_rgba(25,168,120,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19A878]"
            >
              <span>View Our Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
