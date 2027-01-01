import React from 'react';
import Pricing from '../../src/views/Pricing';
import JsonLd, { buildBreadcrumbs, buildFaqSchema } from '../../src/components/common/JsonLd';

const URL = 'https://www.siyaradigitals.com/pricing';
const DESCRIPTION =
  'Transparent INR and USD pricing for Next.js websites, web apps, custom CRMs, technical SEO, content marketing, and social media management.';

export const metadata = {
  title: 'Web, SEO & App Pricing (INR/USD)',
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Web, SEO & App Pricing (INR & USD) | Siyara Innovations',
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    images: [
      {
        url: '/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Website, App, CRM and SEO Pricing - Siyara Innovations',
      },
    ],
  },
};

const PRICING_FAQS = [
  {
    q: 'What is included in the starting price?',
    a: 'Every website starting price covers custom Next.js and Tailwind CSS code, mobile-first layout, on-page SEO structure, Schema.org markup, GA4 and WhatsApp click tracking, and full handover of your GitHub repository and hosting.',
  },
  {
    q: 'Do you offer combined packages for website, SEO, and social?',
    a: 'Yes. Many clients start with a fixed-scope website or redesign sprint and pair it with a monthly SEO, content creation, and social media (SMM/SMO) retainer under one combined quote.',
  },
  {
    q: 'Are there any recurring hosting or license fees?',
    a: 'No agency lock-in fees. Your domain, Vercel hosting, and any third-party tools stay billed directly to your own accounts at standard provider rates.',
  },
  {
    q: 'Can we pay in installments or monthly stages?',
    a: 'Yes. One-time builds follow our 30-30-40 milestone structure: 30% at kickoff, 30% at mid-build staging review, and 40% before launch and full handover. Retainers are billed monthly.',
  },
  {
    q: 'Do you charge extra for technical SEO or is it included?',
    a: 'Core technical SEO (clean URLs, metadata, sitemaps, canonicals, mobile speed tuning, and Schema.org markup) is built into every website project by default. Ongoing content, link/map growth, and AI search retainers are quoted separately.',
  },
  {
    q: 'How many design revisions are included in a website build?',
    a: 'Two structured rounds of revisions are included during staging review. Because we align on layout, copy, and references before coding, most clients wrap up revisions within one round.',
  },
  {
    q: 'Can we pause or upgrade our monthly SEO or social media retainer later?',
    a: 'Yes. Content and social media retainers have no long lock-in and can be paused or upgraded with 15 days notice before the next billing cycle. SEO retainers work best with a 3-month initial window.',
  },
  {
    q: 'Do you provide GST invoices for Indian businesses and USD invoices for international clients?',
    a: 'Yes. Indian clients receive GST-compliant tax invoices (18% GST applies to INR amounts). International clients in the UAE, UK, USA, and elsewhere receive clean USD invoices.',
  },
];

export default function PricingPage() {
  const breadcrumbsSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Pricing', url: URL },
  ]);

  const faqSchema = buildFaqSchema(PRICING_FAQS);

  const fullSchema = {
    '@context': 'https://schema.org',
    '@graph': [breadcrumbsSchema, faqSchema],
  };

  return (
    <>
      <JsonLd schema={fullSchema} />
      <Pricing faqs={PRICING_FAQS} />
    </>
  );
}
