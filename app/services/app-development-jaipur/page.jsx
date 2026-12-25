import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  MessageCircle,
  Code2,
  Smartphone,
  Database,
  Webhook,
  BarChart3,
  ShieldCheck,
} from 'lucide-react';
import JsonLd, {
  buildBreadcrumbs,
  buildServiceSchema,
  buildFaqSchema,
} from '../../../src/components/common/JsonLd';
import { siteConfig } from '@/data/siteConfig';

export const metadata = {
  title: 'Web & Mobile App Development Jaipur',
  description:
    'Custom web apps, SaaS MVPs, internal business portals, and React Native mobile apps built in Jaipur with Next.js, PostgreSQL, and full code ownership.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/services/app-development-jaipur',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/services/app-development-jaipur',
    siteName: 'Siyara Innovations',
    title: 'Web & Mobile App Development Jaipur | Siyara Innovations',
    description:
      'Custom web apps, SaaS MVPs, internal business portals, and React Native mobile apps built in Jaipur with Next.js, PostgreSQL, and full code ownership.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Web & Mobile App Development Jaipur · Siyara Innovations',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web & Mobile App Development Jaipur | Siyara Innovations',
    description:
      'Custom web apps, SaaS MVPs, internal business portals, and React Native mobile apps built in Jaipur with Next.js, PostgreSQL, and full code ownership.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

const deliverables = [
  {
    icon: Code2,
    title: '1. Custom Web Apps & SaaS MVPs',
    desc: 'Fast Next.js and React applications built for founders launching SaaS products, booking portals, or multi-user tools.',
  },
  {
    icon: Smartphone,
    title: '2. Cross-Platform Mobile Apps',
    desc: 'React Native Android and iOS apps as well as installable Progressive Web Apps (PWAs) tuned for everyday Indian mobile networks.',
  },
  {
    icon: Database,
    title: '3. PostgreSQL Database & Role-Based Auth',
    desc: 'Clean relational schemas, secure login sessions, and separate permission levels for admins, managers, staff, and clients.',
  },
  {
    icon: Webhook,
    title: '4. REST APIs, Webhooks & Integrations',
    desc: 'Direct connections to WhatsApp Business APIs, Razorpay, Google Sheets, and existing third-party software.',
  },
  {
    icon: BarChart3,
    title: '5. Admin Dashboards & Daily Reporting',
    desc: 'Clear internal screens for tracking leads, orders, team targets, and CSV or PDF exports without fighting slow spreadsheets.',
  },
  {
    icon: ShieldCheck,
    title: '6. 100% GitHub & Server Ownership',
    desc: 'Deployed on your own cloud infrastructure with full source-code handover and zero per-seat SaaS lock-in fees.',
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Scope & Database Schema',
    desc: 'We document user roles, core screens, API integrations, and PostgreSQL data models before writing production code.',
  },
  {
    step: '02',
    title: 'Clickable Prototype & Architecture',
    desc: 'You review the screen flow early so there are zero surprises around navigation, mobile usability, or admin controls.',
  },
  {
    step: '03',
    title: 'Sprint Builds & QA',
    desc: 'We ship working milestones on a private staging URL every week, testing authentication, webhooks, and edge cases.',
  },
  {
    step: '04',
    title: 'Cloud Deploy & Handover',
    desc: 'We deploy to your cloud server, transfer full GitHub repository ownership, and train your team on daily operations.',
  },
];

const faqs = [
  {
    q: 'Do you build both web applications and Android or iOS mobile apps?',
    a: 'Yes. We build custom web applications and internal portals in Next.js + PostgreSQL, as well as cross-platform Android and iOS apps in React Native and installable PWAs.',
  },
  {
    q: 'Do we get full ownership of the source code and database after launch?',
    a: 'Yes, 100%. Upon milestone completion, you receive full ownership of the GitHub repository, source code, and PostgreSQL database on your own cloud accounts.',
  },
  {
    q: 'How long does it take to launch an MVP or internal business portal?',
    a: 'Focused internal portals and SaaS MVPs typically launch in 4 to 8 weeks from scope sign-off, depending on third-party integrations and user roles.',
  },
  {
    q: 'Can you connect our app to WhatsApp, Razorpay, or existing CRMs?',
    a: 'Yes. We regularly wire custom apps to WhatsApp webhooks, Razorpay payment gateways, email notifications, and existing CRM or ERP APIs.',
  },
];

export default function AppDevelopmentJaipurPage() {
  const pageUrl = 'https://www.siyaradigitals.com/services/app-development-jaipur';

  const serviceSchema = {
    ...buildServiceSchema({
      name: 'Web App, SaaS and Mobile App Development in Jaipur',
      serviceType: 'Web & Mobile Application Development',
      description:
        'Custom web apps, SaaS MVPs, internal business portals, and React Native mobile apps built in Jaipur with Next.js, PostgreSQL, and full code ownership.',
      url: pageUrl,
    }),
    areaServed: [
      { '@type': 'City', name: 'Jaipur' },
      { '@type': 'Country', name: 'India' },
      'Worldwide',
    ],
  };

  const breadcrumbsSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Services', url: 'https://www.siyaradigitals.com/services' },
    { name: 'Web & Mobile App Development Jaipur', url: pageUrl },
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
            <Code2 className="w-3.5 h-3.5 text-[#D9B45F]" />
            <span className="text-[11px] font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase">
              Next.js · PostgreSQL · React Native
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#F3EFE3] leading-[1.08] tracking-tight mb-6">
            Web App, SaaS and Mobile App Development in Jaipur
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#ECE7D8]/85 leading-relaxed mb-8 font-light max-w-3xl">
            Practical software engineering for founders and growing teams who have outgrown spreadsheets and rigid SaaS subscriptions. We build fast web apps, client portals, and mobile apps with clean PostgreSQL databases.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-xl"
            >
              <span>Scope Your Web or Mobile App</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase transition-all duration-300 bg-[#0D1412] hover:bg-[#152D24] border border-[#D9B45F]/40 hover:border-[#D9B45F] text-[#F3EFE4] rounded-full"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. 6 CORE DELIVERABLES */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto mb-16 sm:mb-20">
        <div className="mb-10">
          <span className="text-[11px] font-sans font-semibold tracking-[0.22em] text-[#D9B45F] uppercase block mb-3">
            01 : CORE DELIVERABLES
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            6 Core Capabilities We Engineer
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {deliverables.map((item) => {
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

      {/* 3. 4-STEP BUILD PROCESS */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto mb-16 sm:mb-20">
        <div className="mb-10">
          <span className="text-[11px] font-sans font-semibold tracking-[0.22em] text-[#D9B45F] uppercase block mb-3">
            02 : HOW WE BUILD
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            4-Step Application Build Process
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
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

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            href="/services/ai-automation-crm"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] mb-1">
              AI Automation &amp; Custom CRM
            </h3>
            <p className="text-xs text-[#9D9B91] font-light">
              Role-based calling CRMs and WhatsApp lead automation.
            </p>
          </Link>
          <Link
            href="/case-studies"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] mb-1">
              Engineering Case Studies
            </h3>
            <p className="text-xs text-[#9D9B91] font-light">
              Inspect our PostgreSQL CRM and Next.js architecture breakdowns.
            </p>
          </Link>
          <Link
            href="/pricing"
            className="p-5 rounded-xl bg-[#0D1412] border border-[#0C6B52]/30 hover:border-[#D9B45F]/50 transition-colors group"
          >
            <h3 className="font-serif text-base text-[#F3EFE3] group-hover:text-[#D9B45F] mb-1">
              Transparent App Pricing
            </h3>
            <p className="text-xs text-[#9D9B91] font-light">
              Custom web apps and portals starting at ₹1,00,000+ (excl. 18% GST).
            </p>
          </Link>
        </div>
      </section>

      {/* 4. FAQs */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto">
        <div className="mb-10">
          <span className="text-[11px] font-sans font-semibold tracking-[0.22em] text-[#D9B45F] uppercase block mb-3">
            03 : FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            App Development FAQs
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
