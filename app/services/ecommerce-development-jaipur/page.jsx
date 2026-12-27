import Link from 'next/link';

const URL = 'https://www.siyaradigitals.com/services/ecommerce-development-jaipur';
const WHATSAPP =
  'https://wa.me/919587269209?text=Hi%20Siyara%20team%2C%20I%20want%20to%20discuss%20an%20e-commerce%20website%20for%20my%20business.';
const DESCRIPTION =
  'Custom Next.js and Shopify e-commerce website development in Jaipur with UPI/Razorpay, Shiprocket, GST billing, and fast mobile product pages.';

export const metadata = {
  title: 'E-Commerce Website Agency Jaipur',
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'E-Commerce Website Agency Jaipur | Siyara Innovations',
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    images: [
      {
        url: '/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'E-Commerce Website Development in Jaipur - Siyara Innovations',
      },
    ],
  },
};

const trust = [
  'Next.js & Shopify Builds',
  'Razorpay, UPI & COD Checks',
  'Shiprocket & Delhivery Ready',
  '100% Store & Domain Ownership',
];

const pains = [
  {
    title: 'Product pages load too slowly',
    body: 'Large photos, review widgets and several apps load before the buyer can see the price or tap add to cart. On mobile data, some give up, including people who arrived from an ad you paid for.',
  },
  {
    title: 'Checkout asks too much',
    body: 'Long forms, forced accounts, surprise shipping charges and a missing UPI option all lose orders at the last step. Many sellers only notice when carts fill up and sales do not.',
  },
  {
    title: 'Orders are handled by hand',
    body: 'Someone copies addresses into a courier panel, calls to confirm cash on delivery orders and types invoices separately. As orders grow, so do wrong parcels, returns and missed payments.',
  },
];

const services = [
  {
    name: 'Shopify D2C storefronts',
    time: '2 - 3 weeks',
    body: 'A D2C e-commerce store for India that your team can run: collections, variants, payments, shipping rules, policies and tracking. We add only the apps that earn their monthly fee.',
    ask: 'Send us: product sheet, photos, policies and gateway details.',
  },
  {
    name: 'Custom Next.js e-commerce stores',
    time: '3 - 5 weeks',
    body: 'As a Shopify and Next.js store agency in Jaipur, we build custom when you need unusual pricing, product configuration, trade buyers or a link to your own stock system.',
    ask: 'Send us: order flow, product rules and systems to connect.',
  },
  {
    name: 'WooCommerce and legacy store migration',
    time: '2 - 4 weeks',
    body: 'Products, categories and URLs are mapped before anything moves. Customer and order history are transferred where the platforms allow. Passwords often cannot move, so buyers may need to reset them.',
    ask: 'Send us: store access, exports and Search Console access.',
  },
  {
    name: 'Product SEO, schema and speed pack',
    time: '1 - 2 weeks',
    body: 'Clear product titles and descriptions, canonicals, sitemap, Product structured data and mobile product page speed work on the templates that matter.',
    ask: 'Send us: priority products, analytics and site access.',
  },
];

const pricing = [
  ['Shopify D2C Storefront', '2 - 3 weeks', '₹45,000 - ₹1,10,000', '$850 - $2,000'],
  ['Custom Next.js E-Commerce Store', '3 - 5 weeks', '₹85,000 - ₹2,50,000', '$1,500 - $4,500'],
  ['WooCommerce / Legacy Store Migration', '2 - 4 weeks', '₹50,000 - ₹1,50,000', '$900 - $2,800'],
  ['Product SEO, Schema & Speed Pack', '1 - 2 weeks', '₹20,000 - ₹55,000', '$400 - $1,000'],
];

const steps = [
  ['Catalogue & Order Brief', 'We learn your products, margins, couriers, payment methods and how returns work.'],
  ['Written Scope & Quote', 'Platform, features, apps, third-party fees, price and timeline are agreed in writing.'],
  ['Build on Staging', 'You review real products and pages on a private link before anything goes live.'],
  ['Test Orders', 'We test payments, failures, COD, refunds, shipping rules, invoices and emails on phones.'],
  ['Launch & Handover', 'We go live, check redirects and tracking, then show your team how to run orders.'],
];

const checklist = [
  ['Payments confirmed properly', 'Orders are marked paid from the gateway confirmation, not only the buyer\'s return to the site.'],
  ['COD controls', 'Phone or message verification and limits by pincode or order value, where your tools support it.'],
  ['Courier connection', 'Shiprocket or Delhivery set up for labels and tracking, using your account and rates.'],
  ['GST invoice fields', 'GSTIN, HSN codes and tax rates entered from your data. Your accountant confirms them.'],
  ['Visible policies', 'Shipping, return, refund and contact details shown before payment.'],
  ['Conversion tracking', 'Product views, add to cart, checkout and purchase events tested in GA4 and ad tools.'],
];

const goodFit = [
  'Jaipur and Indian brands ready to sell directly to customers.',
  'Sellers moving off a slow or hard-to-manage store.',
  'Teams that can supply product data, photos and tax details.',
  'Businesses with someone assigned to pack, ship and answer buyers.',
];

const badFit = [
  'A marketplace with many sellers on a small starter budget.',
  'Products that payment gateways or ad platforms do not allow.',
  'Anyone who needs guaranteed sales from a new store.',
  'A handful of products that social selling already handles well.',
];

const faqs = [
  [
    'Should we build on Shopify or a custom Next.js storefront?',
    'Start with Shopify if you sell standard products and want your team to manage the store. Choose Next.js if you need custom pricing, configuration, trade accounts or deep system links. Shopify is usually quicker and cheaper to launch, with ongoing plan and app fees.',
  ],
  [
    'How do Razorpay, UPI, COD verification, and Shiprocket/Delhivery integrations work?',
    'Razorpay collects UPI and card payments in your merchant account and confirms them to the store. COD orders can be verified by phone or message before dispatch. Paid and verified orders pass to Shiprocket or Delhivery for labels and tracking. Each service needs your own approved account.',
  ],
  [
    'What does an e-commerce website realistically cost in Jaipur?',
    'Our Shopify stores range from ₹45,000 - ₹1,10,000 and custom Next.js stores from ₹85,000 - ₹2,50,000, plus GST where applicable. Plan, gateway, shipping and hosting charges are separate. Product count and integrations decide the final quote.',
  ],
  [
    'Do you set up product SEO, canonicals, and Product schema?',
    'Yes. We set readable titles, canonical URLs, a sitemap and Product structured data that matches the price and stock shown. This helps search engines understand products. It does not guarantee rankings or rich results.',
  ],
  [
    'Can you migrate our existing WooCommerce or legacy store without losing Google rankings?',
    'We protect them with a URL inventory, 301 redirects, carried-over metadata and checks in Search Console after launch. Some movement can still happen, so no one can honestly promise that rankings will not change.',
  ],
  [
    'Who owns the store, customer data, domain, and source code after launch?',
    'You do. The store account, customer data and domain are in your name, and custom code is yours once the agreed fee is paid. Shopify, themes and paid apps keep their own licences and terms.',
  ],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'E-Commerce Website Development in Jaipur',
      serviceType: 'Next.js and Shopify e-commerce development',
      description: DESCRIPTION,
      url: URL,
      provider: { '@type': 'Organization', name: 'Siyara Innovations', url: 'https://www.siyaradigitals.com' },
      areaServed: ['Jaipur', 'India'],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.siyaradigitals.com' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.siyaradigitals.com/services' },
        { '@type': 'ListItem', position: 3, name: 'E-Commerce Development Jaipur', item: URL },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
};

const wrap = 'mx-auto max-w-6xl px-5 sm:px-8';
const h2 = 'max-w-3xl font-serif text-3xl leading-tight sm:text-4xl';
const lead = 'mt-4 max-w-2xl text-base leading-7 opacity-80';
const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D57]';
const primary = `inline-block rounded-md bg-[#B08D57] px-6 py-3 font-semibold text-[#141414] ${focus}`;
const secondary = `inline-block rounded-md border border-current px-6 py-3 font-semibold ${focus}`;
const inline = `font-semibold underline underline-offset-4 ${focus}`;

function Actions() {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={primary}>
        Discuss your store on WhatsApp
      </a>
      <Link href="/contact" className={secondary}>
        Send us your brief
      </Link>
    </div>
  );
}

export default function EcommerceDevelopmentJaipurPage() {
  return (
    <div className="bg-[#F7F3EA] text-[#141414]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      {/* 1. Hero */}
      <section className="bg-[#0F3D2E] text-[#F7F3EA]">
        <div className={`${wrap} pt-28 pb-20 sm:pt-36 sm:pb-28`}>
          <p className="text-sm font-semibold tracking-widest text-[#C7C7C7]">
            E-COMMERCE DEVELOPMENT • JAIPUR &amp; PAN-INDIA
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">
            E-Commerce Website Development in Jaipur (Next.js and Shopify)
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8">
            <p>
              A store has to do more than look good. It has to load on a phone, take payment the way
              your buyer likes to pay and get the right parcel to the courier.
            </p>
            <p>
              Siyara Innovations offers e-commerce website development in Jaipur for brands that sell
              across India. We help you choose Shopify or Next.js based on how you actually sell.
            </p>
          </div>
          <Actions />
          <ul className="mt-12 grid border-t border-[#B08D57] sm:grid-cols-2 lg:grid-cols-4">
            {trust.map((item) => (
              <li key={item} className="border-b border-[#B08D57]/40 py-4 pr-4 text-sm font-medium">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. Pain points */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Where online stores lose orders</h2>
        <p className={lead}>Place a test order on your own phone and watch for these.</p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {pains.map((p) => (
            <article key={p.title} className="border-t-4 border-[#0F3D2E] pt-5">
              <h3 className="font-serif text-xl">{p.title}</h3>
              <p className="mt-3 leading-7">{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Services */}
      <section className="bg-white">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>What we build and fix</h2>
          <p className={lead}>A new store, a move from an old one or a focused improvement.</p>
          <div className="mt-10 divide-y divide-[#C7C7C7] border-y border-[#C7C7C7]">
            {services.map((s) => (
              <article key={s.name} className="grid gap-3 py-8 md:grid-cols-[1fr_2fr] md:gap-10">
                <div>
                  <h3 className="font-serif text-xl">{s.name}</h3>
                  <p className="mt-2 font-semibold text-[#0F3D2E]">{s.time}</p>
                </div>
                <div className="leading-7">
                  <p>{s.body}</p>
                  <p className="mt-2 text-sm font-medium">{s.ask}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Pricing */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>E-commerce website pricing</h2>
        <p className={lead}>Planning ranges. Your written quote states exactly what is included.</p>
        <div className="mt-10 overflow-x-auto border border-[#141414]">
          <table className="w-full min-w-[680px] border-collapse bg-white text-left">
            <caption className="sr-only">E-commerce pricing in INR and USD</caption>
            <thead className="bg-[#141414] text-[#F7F3EA]">
              <tr>
                {['Scope', 'Timeline', 'India (INR)', 'International (USD)'].map((h) => (
                  <th key={h} scope="col" className="p-4 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pricing.map(([name, time, inr, usd]) => (
                <tr key={name} className="border-t border-[#C7C7C7]">
                  <th scope="row" className="p-4 font-semibold">{name}</th>
                  <td className="p-4 whitespace-nowrap">{time}</td>
                  <td className="p-4 whitespace-nowrap">{inr}</td>
                  <td className="p-4 whitespace-nowrap">{usd}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-6">
          GST is added where applicable. Shopify plan fees, payment gateway fees, shipping charges
          and hosting are billed directly by those providers. See{' '}
          <Link href="/pricing" className={inline}>all pricing</Link>.
        </p>
      </section>

      {/* 5. Workflow */}
      <section className="bg-[#141414] text-[#F7F3EA]">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>From catalogue to first order</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-5 md:gap-5">
            {steps.map(([title, body], i) => (
              <li key={title} className="border-t border-[#B08D57] pt-4">
                <span className="font-serif text-3xl text-[#B08D57]">0{i + 1}</span>
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#C7C7C7]">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Checklist */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Launch checks for payments, shipping and tax</h2>
        <p className={lead}>This is what a GST invoicing e-commerce website needs before real orders.</p>
        <ul className="mt-10 grid gap-x-10 md:grid-cols-2">
          {checklist.map(([title, body]) => (
            <li key={title} className="border-b border-[#C7C7C7] py-5">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 leading-7">{body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 7. Fit */}
      <section className="bg-white">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>Who this is for, and who it is not for</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              ['Good fit', goodFit, 'border-[#0F3D2E]'],
              ['Not a fit', badFit, 'border-[#C7C7C7]'],
            ].map(([title, items, border]) => (
              <div key={title} className={`border-2 p-6 sm:p-8 ${border}`}>
                <h3 className="font-serif text-2xl">{title}</h3>
                <ul className="mt-4 list-disc space-y-3 pl-5 leading-7">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>E-commerce questions before you start</h2>
        <div className="mt-10 max-w-3xl divide-y divide-[#C7C7C7] border-y border-[#C7C7C7]">
          {faqs.map(([q, a]) => (
            <div key={q} className="py-6">
              <h3 className="font-serif text-xl">{q}</h3>
              <p className="mt-3 leading-7">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="bg-[#0F3D2E] text-[#F7F3EA]">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>Tell us what you sell and how you ship it</h2>
          <p className="mt-4 max-w-2xl leading-7">
            Share your product count, current store if any, payment and courier setup and target
            launch date. We will suggest a sensible platform.
          </p>
          <Actions />
          <nav aria-label="Related pages" className="mt-12 border-t border-[#B08D57] pt-6">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm underline underline-offset-4">
              <li><Link href="/industries/jewellery-gemstones" className={focus}>Jewellery and gemstones</Link></li>
              <li><Link href="/services/performance-marketing-jaipur" className={focus}>Performance marketing</Link></li>
              <li><Link href="/pricing" className={focus}>Pricing</Link></li>
              <li><Link href="/free-audit" className={focus}>Free site audit</Link></li>
              <li><Link href="/contact" className={focus}>Contact Siyara</Link></li>
            </ul>
          </nav>
        </div>
      </section>
    </div>
  );
}
