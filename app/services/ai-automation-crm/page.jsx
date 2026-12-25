import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  MessageCircle,
  Cpu,
  CheckCircle2,
  Webhook,
  Sparkles,
  BellRing,
  FileSpreadsheet,
  Database,
  Users,
} from 'lucide-react';
import JsonLd, { buildBreadcrumbs, buildServiceSchema, buildFaqSchema } from '../../../src/components/common/JsonLd';
import { siteConfig } from '@/data/siteConfig';

export const metadata = {
  title: 'AI Automation & Custom CRM in Jaipur',
  description:
    'Custom Next.js CRMs, WhatsApp lead webhooks, and AI workflow automation in Jaipur by Siyara Innovations. Built for Indian agencies and SMBs.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/services/ai-automation-crm',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/services/ai-automation-crm',
    siteName: 'Siyara Innovations',
    title: 'AI Automation & Custom CRM in Jaipur | Siyara Innovations',
    description:
      'Custom Next.js CRMs, WhatsApp lead webhooks, and AI workflow automation in Jaipur by Siyara Innovations. Built for Indian agencies and SMBs.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'AI Automation & Custom CRM in Jaipur · Siyara Innovations',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Automation & Custom CRM in Jaipur | Siyara Innovations',
    description:
      'Custom Next.js CRMs, WhatsApp lead webhooks, and AI workflow automation in Jaipur by Siyara Innovations. Built for Indian agencies and SMBs.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

const capabilities = [
  {
    icon: Users,
    title: '1. Custom Role-Based CRMs',
    desc: 'Dedicated admin and calling/sales workspaces, Kanban pipelines, lead scoring, and daily target tracking built around your exact sales process.',
  },
  {
    icon: Webhook,
    title: '2. WhatsApp & Inbound Lead Webhooks',
    desc: 'Instant lead capture from website forms, Meta/Google ads, and portals directly into your pipeline with zero manual copy-paste.',
  },
  {
    icon: Sparkles,
    title: '3. AI Lead Drafting & Note Summarization',
    desc: 'Built-in AI assistance for follow-up drafts, call-note summaries, and smart pipeline filtering so reps spend time closing instead of typing.',
  },
  {
    icon: BellRing,
    title: '4. Automated Reminders & Stale-Lead Alerts',
    desc: 'Scheduled alerts when hot leads go untouched, plus one-tap mobile calling and WhatsApp templates for faster response times.',
  },
  {
    icon: FileSpreadsheet,
    title: '5. Quote Generation & CSV/Bulk Operations',
    desc: 'Fast itemized quote workflows, bulk status updates, and clean reporting exports without fighting slow spreadsheets.',
  },
  {
    icon: Database,
    title: '6. Full Code & Database Ownership',
    desc: 'Deployed on your own infrastructure with zero per-seat SaaS lock-in fees as your team scales across Jaipur and India.',
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Workflow Audit',
    desc: 'We map how leads currently arrive, where follow-ups stall, and what your sales or calling team needs on a single screen.',
  },
  {
    step: '02',
    title: 'Schema & UI Design',
    desc: 'We design the PostgreSQL database structure and role-based Next.js views for admins and sales reps before writing production code.',
  },
  {
    step: '03',
    title: 'Webhook & AI Integration',
    desc: 'We connect website forms, Meta/Google lead forms, WhatsApp notifications, and AI drafting or summary tools, then test every edge case.',
  },
  {
    step: '04',
    title: 'Team Onboarding & Handover',
    desc: 'We deploy to your cloud accounts, onboard your team, and hand over full source code, database credentials, and documentation.',
  },
];

const idealFor = [
  {
    title: 'Digital & Marketing Agencies',
    desc: 'Track inbound client briefs, itemized proposals, retainers, and follow-up reminders without paying per-seat SaaS fees.',
  },
  {
    title: 'Real Estate Developers & Brokers',
    desc: 'Route Meta and Google ad enquiries straight into a mobile-ready pipeline with project tags, site-visit reminders, and WhatsApp templates.',
  },
  {
    title: 'Clinics & Healthcare Teams',
    desc: 'Keep reception and counselling desks synced on patient callbacks, treatment enquiries, and follow-up schedules.',
  },
  {
    title: 'Coaching Centres & Service SMBs',
    desc: 'Replace messy Google Sheets with role-based counsellor views, daily call targets, and automated stale-lead alerts.',
  },
];

const faqs = [
  {
    q: 'Why build a custom CRM instead of paying monthly for HubSpot or Zoho?',
    a: 'Off-the-shelf CRMs charge per user seat every month and force your team through dozens of tabs you never use. A custom Next.js and PostgreSQL CRM gives your sales and calling team only the screens they need, connects directly to your WhatsApp and ad webhooks, and runs on your own infrastructure with zero per-seat lock-in.',
  },
  {
    q: 'Can you connect our website forms, Google Ads, and WhatsApp directly into the CRM?',
    a: 'Yes. We build webhook endpoints that capture submissions from your website, Meta Lead Ads, Google Ads forms, and landing pages in real time, then trigger WhatsApp alerts and assign the lead inside your CRM immediately.',
  },
  {
    q: 'How long does it take to build and launch a custom CRM or AI workflow?',
    a: 'A focused custom CRM with role-based workspaces, webhooks, and WhatsApp templates typically takes 4 to 8 weeks from workflow audit to team onboarding, depending on integrations and reporting requirements.',
  },
  {
    q: 'Will we own the source code and database once the project is delivered?',
    a: 'Yes. Upon milestone completion, you receive full ownership of the GitHub repository, Next.js codebase, and PostgreSQL database hosted on your own cloud accounts.',
  },
  {
    q: 'Can you add AI features like call-note summaries or automated follow-up drafts later?',
    a: 'Yes. Because the CRM is custom-built, we can add AI lead drafting, call-note summarization, or smart pipeline filtering either in the initial build or as modular upgrades once your team is using the core workflow.',
  },
];

export default function AiAutomationCrmPage() {
  const breadcrumbsSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Services', url: 'https://www.siyaradigitals.com/services' },
    { name: 'AI Automation & Custom CRM', url: 'https://www.siyaradigitals.com/services/ai-automation-crm' },
  ]);

  const serviceSchema = {
    ...buildServiceSchema({
      name: 'AI Automation & Custom CRM Development in Jaipur',
      serviceType: 'Custom CRM Development & AI Workflow Automation',
      description:
        'Custom Next.js CRMs, WhatsApp lead webhooks, and AI workflow automation in Jaipur by Siyara Innovations. Built for Indian agencies and SMBs.',
      url: 'https://www.siyaradigitals.com/services/ai-automation-crm',
    }),
    areaServed: [
      { '@type': 'City', name: 'Jaipur' },
      { '@type': 'Country', name: 'India' },
      'Worldwide',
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
              CUSTOM CRM &amp; AI WORKFLOWS · JAIPUR &amp; INDIA
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#F3EFE3] leading-[1.15] mb-5 sm:mb-6 break-words">
            AI Automation &amp; Custom CRM Development in Jaipur
          </h1>

          <p className="font-sans text-sm sm:text-lg text-[#9D9B91] max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-light">
            Siyara Innovations builds lightweight, zero-bloat custom CRMs in Next.js and PostgreSQL paired with WhatsApp lead webhooks and practical AI follow-up workflows, tailored for Indian sales teams without per-seat SaaS fees.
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
              <span>Scope Your Custom CRM</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. 6 CORE CAPABILITIES */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-6xl mx-auto mb-16 sm:mb-24">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase mb-2 block">
            CORE CAPABILITIES
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            Six things we build into your sales &amp; lead system
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="p-6 sm:p-8 rounded-2xl bg-[#0D1412] border border-[#0C6B52]/40 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#063C2D] border border-[#D9B45F]/30 flex items-center justify-center text-[#D9B45F] mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl text-[#F3EFE3] font-normal mb-3">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9D9B91] leading-relaxed font-light">
                    {cap.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. 4-STEP BUILD PROCESS */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-6xl mx-auto mb-16 sm:mb-24">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase mb-2 block">
            BUILD PROCESS
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            From messy spreadsheets to a live team CRM
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="p-6 rounded-2xl bg-[#0B110F] border border-[#D9B45F]/25"
            >
              <span className="text-xs font-mono font-bold text-[#D9B45F] block mb-3">
                {item.step}
              </span>
              <h3 className="font-serif text-lg text-[#F3EFE3] mb-2">{item.title}</h3>
              <p className="text-xs sm:text-sm text-[#9D9B91] leading-relaxed font-light">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. WHO IT IS BUILT FOR */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-5xl mx-auto mb-16 sm:mb-24">
        <div className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-[#0D1412] border border-[#0C6B52]/40">
          <span className="text-xs font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase block mb-2">
            WHO IT&apos;S BUILT FOR
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] font-normal mb-6">
            Teams outgrowing spreadsheets and expensive per-seat CRMs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {idealFor.map((item) => (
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
            Questions about custom CRMs &amp; AI automation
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
            href="/insights/website-development-cost-jaipur-2027"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors mb-2">
              Website Development Cost in Jaipur (2027)
            </h3>
            <p className="text-xs text-[#9D9B91] font-light leading-relaxed">
              Real 2027 ₹ pricing bands for custom websites, e-commerce stores, and custom CRM portals.
            </p>
          </Link>

          <Link
            href="/insights/generative-engine-optimization-geo-guide-india"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors mb-2">
              GEO Guide for Indian Brands (2027)
            </h3>
            <p className="text-xs text-[#9D9B91] font-light leading-relaxed">
              How clean SSR HTML, Schema.org graphs, and llms.txt earn AI search citations.
            </p>
          </Link>

          <Link
            href="/services/web-design-development"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] transition-colors mb-2">
              Custom Web Design &amp; Next.js Development
            </h3>
            <p className="text-xs text-[#9D9B91] font-light leading-relaxed">
              Fast mobile-first websites engineered to feed qualified enquiries straight into your CRM.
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
              Organic Google Search, Map Pack, and AI answer visibility that keeps your pipeline full.
            </p>
          </Link>
        </div>
      </section>

      {/* 7. CLOSING CTA */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#063C2D] via-[#071E18] to-[#070A09] border border-[#D9B45F]/40 text-center relative overflow-hidden shadow-2xl">
          <Cpu className="w-8 h-8 text-[#D9B45F] mx-auto mb-4" />
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal mb-4">
            Ready to replace messy spreadsheets with a CRM you own?
          </h2>
          <p className="font-sans text-xs sm:text-base text-[#ECE7D8]/80 max-w-xl mx-auto mb-8 font-light leading-relaxed">
            Tell us how your team tracks enquiries today, and we will share a clear scope, timeline, and fixed-price proposal.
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
