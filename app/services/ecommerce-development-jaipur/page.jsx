import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  MessageCircle,
  ShoppingBag,
  Smartphone,
  CreditCard,
  Truck,
  ReceiptText,
  Search,
  ShieldCheck,
} from 'lucide-react';
import JsonLd, {
  buildBreadcrumbs,
  buildServiceSchema,
  buildFaqSchema,
} from '../../../src/components/common/JsonLd';
import { siteConfig } from '@/data/siteConfig';

export const metadata = {
  title: 'E-Commerce Website Agency Jaipur',
  description:
    'Custom Next.js and Shopify e-commerce website development in Jaipur with UPI/Razorpay, Shiprocket, GST billing, and fast mobile product pages.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/services/ecommerce-development-jaipur',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/services/ecommerce-development-jaipur',
    siteName: 'Siyara Innovations',
    title: 'E-Commerce Website Agency Jaipur | Siyara Innovations',
    description:
      'Custom Next.js and Shopify e-commerce website development in Jaipur with UPI/Razorpay, Shiprocket, GST billing, and fast mobile product pages.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'E-Commerce Website Agency Jaipur · Siyara Innovations',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'E-Commerce Website Agency Jaipur | Siyara Innovations',
    description:
      'Custom Next.js and Shopify e-commerce website development in Jaipur with UPI/Razorpay, Shiprocket, GST billing, and fast mobile product pages.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

const deliverables = [
  {
    icon: Smartphone,
    title: '1. Fast Mobile Product & Collection Pages',
    desc: 'Compressed WebP product galleries, quick-view zoom, and clean category filters built for Indian 4G mobile shoppers.',
  },
  {
    icon: CreditCard,
    title: '2. Razorpay, Cashfree, UPI & COD Verification',
    desc: 'Direct UPI intent, cards, netbanking, and WhatsApp or OTP-verified Cash on Delivery flows to reduce fake COD orders.',
  },
  {
    icon: Truck,
    title: '3. Shiprocket & Delhivery Shipping Integration',
    desc: 'Automated pincode serviceability checks, shipping label generation, and live order tracking synced to your courier accounts.',
  },
  {
    icon: ReceiptText,
    title: '4. GST-Ready Invoicing & Order Alerts',
    desc: 'Automatic HSN/GST tax calculation, downloadable PDF invoices, and instant order notifications on email and WhatsApp.',
  },
  {
    icon: Search,
    title: '5. Technical Product SEO & Schema',
    desc: 'Clean URL structures, Product and BreadcrumbList JSON-LD markup, and server-rendered category copy built to rank on Google.',
  },
  {
    icon: ShieldCheck,
    title: '6. Full Store, Domain & Code Ownership',
    desc: 'Your domain, payment gateway, Shopify or Next.js store, and customer database stay 100% under your company ownership.',
  },
];

const faqs = [
  {
    q: 'Should my Jaipur store use Shopify or a custom Next.js e-commerce build?',
    a: 'Shopify is ideal if you want quick catalog management and standard D2C apps. A custom Next.js storefront is better when you need sub-second mobile speed, custom product configurators, or B2B wholesale pricing tiers without monthly app bloat.',
  },
  {
    q: 'Do you integrate Indian payment gateways like Razorpay, UPI, and Shiprocket?',
    a: 'Yes. Every Indian e-commerce build includes Razorpay, Cashfree, or PhonePe UPI checkout along with Shiprocket or Delhivery courier and pincode integration.',
  },
  {
    q: 'How much does an e-commerce website cost in Jaipur?',
    a: 'Complete e-commerce builds typically range from ₹45,000 - ₹1,50,000 (excluding 18% GST) depending on catalog size, custom filters, and whether you choose Shopify or a custom Next.js storefront.',
  },
  {
    q: 'Will my product pages be set up to rank on Google Search?',
    a: 'Yes. We configure clean collection URLs, Product and BreadcrumbList JSON-LD schema, compressed WebP alt-tagged product images, and fast mobile Core Web Vitals.',
  },
];

export default function EcommerceDevelopmentJaipurPage() {
  const pageUrl = 'https://www.siyaradigitals.com/services/ecommerce-development-jaipur';

  const serviceSchema = {
    ...buildServiceSchema({
      name: 'E-Commerce Website Development in Jaipur',
      serviceType: 'E-Commerce Website Development',
      description:
        'Custom Next.js and Shopify e-commerce website development in Jaipur with UPI/Razorpay, Shiprocket, GST billing, and fast mobile product pages.',
      url: pageUrl,
    }),
    areaServed: [
      { '@type': 'City', name: 'Jaipur' },
      { '@type': 'State', name: 'Rajasthan' },
      { '@type': 'Country', name: 'India' },
    ],
  };

  const breadcrumbsSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Services', url: 'https://www.siyaradigitals.com/services' },
    { name: 'E-Commerce Website Agency Jaipur', url: pageUrl },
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
            <ShoppingBag className="w-3.5 h-3.5 text-[#D9B45F]" />
            <span className="text-[11px] font-sans font-semibold tracking-[0.2em] text-[#D9B45F] uppercase">
              D2C &amp; B2B E-Commerce · Jaipur &amp; India
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#F3EFE3] leading-[1.08] tracking-tight mb-6">
            E-Commerce Website Development in Jaipur (Next.js and Shopify)
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#ECE7D8]/85 leading-relaxed mb-8 font-light max-w-3xl">
            Built for Jaipur D2C brands, jewellery showrooms, textile exporters, and retail stores that want fast mobile product pages, direct UPI checkout, and zero marketplace commission drain.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] hover:border-[#147A5C] text-[#F3EFE4] rounded-full shadow-xl"
            >
              <span>Scope Your Online Store</span>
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
            6 Things Built Into Every Online Store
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

      {/* 3. TRANSPARENT STARTING SCOPE */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-5xl mx-auto mb-16 sm:mb-20">
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#063C2D]/70 via-[#0D1412] to-[#070A09] border border-[#D9B45F]/35">
          <span className="text-[11px] font-sans font-semibold tracking-[0.22em] text-[#D9B45F] uppercase block mb-3">
            02 : TRANSPARENT STARTING SCOPE
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#F3EFE3] mb-4">
            E-Commerce Investment: ₹45,000 - ₹1,50,000 (Excl. 18% GST)
          </h2>
          <p className="font-sans text-sm text-[#ECE7D8]/80 font-light leading-relaxed mb-6 max-w-3xl">
            Final pricing depends on catalog size, custom product filters, Shopify vs. custom Next.js build, and ERP or inventory sync requirements. Every quote comes with a written itemized scope before work begins.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#152D24] hover:bg-[#1C3B30] border border-[#0B5741] text-xs font-semibold tracking-[0.14em] uppercase text-[#F3EFE4]"
            >
              <span>View Full Pricing</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/industries/jewellery-gemstones"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0D1412] hover:bg-[#152D24] border border-[#D9B45F]/40 text-xs font-semibold tracking-[0.14em] uppercase text-[#F3EFE4]"
            >
              <span>Jewellery &amp; Gemstone Stores</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/free-audit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0D1412] hover:bg-[#152D24] border border-[#0C6B52]/50 text-xs font-semibold tracking-[0.14em] uppercase text-[#F3EFE4]"
            >
              <span>Free 5-Min Store Audit</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. FAQs */}
      <section className="px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto">
        <div className="mb-10">
          <span className="text-[11px] font-sans font-semibold tracking-[0.22em] text-[#D9B45F] uppercase block mb-3">
            03 : FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F3EFE3] font-normal">
            E-Commerce Development FAQs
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
