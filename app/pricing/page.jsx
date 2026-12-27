import Link from 'next/link';

const URL = 'https://www.siyaradigitals.com/pricing';
const WHATSAPP =
  'https://wa.me/919587269209?text=Hi%20Siyara%20team%2C%20I%20want%20a%20written%20quote%20for%20a%20project.';
const DESCRIPTION =
  'Transparent INR and USD pricing for Next.js websites, e-commerce stores, custom CRMs, technical SEO, Google and Meta ads, and white-label builds.';

export const metadata = {
  title: 'Web, SEO & App Pricing (INR & USD)',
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

const trust = [
  'Written Fixed-Scope Quotes',
  'Direct Ad-Spend & Hosting Billing',
  'Zero Per-Seat Lock-In',
  '100% Code & Domain Ownership',
];

const tables = [
  {
    id: 'websites',
    title: 'Websites, redesigns and e-commerce',
    intro: 'This is the usual Next.js website development cost in India for our fixed-scope work, with Shopify alongside.',
    rows: [
      ['Campaign / Offer Landing Page', '7 - 10 days', '₹20,000 - ₹45,000', '$400 - $850'],
      ['Business Website / Redesign (Next.js)', '2 - 3 weeks', '₹40,000 - ₹1,50,000', '$750 - $3,000'],
      ['WordPress / Wix / Webflow to Next.js Migration', '2 - 4 weeks', '₹45,000 - ₹1,50,000', '$850 - $3,000'],
      ['Shopify D2C Storefront', '2 - 3 weeks', '₹45,000 - ₹1,10,000', '$850 - $2,000'],
      ['Custom Next.js E-Commerce Store', '3 - 5 weeks', '₹85,000 - ₹2,50,000', '$1,500 - $4,500'],
      ['WooCommerce / Legacy Store Migration', '2 - 4 weeks', '₹50,000 - ₹1,50,000', '$900 - $2,800'],
      ['Product SEO, Schema & Speed Pack', '1 - 2 weeks', '₹20,000 - ₹55,000', '$400 - $1,000'],
    ],
  },
  {
    id: 'apps',
    title: 'Web apps, SaaS MVPs and custom CRMs',
    intro: 'Custom CRM development cost in India depends mostly on user roles, integrations and data cleanup.',
    rows: [
      ['Lead Capture & WhatsApp Webhook Setup', '5 - 10 days', '₹25,000 - ₹65,000', '$450 - $1,200'],
      ['Workflow & AI Automation Sprint', '1 - 2 weeks', '₹30,000 - ₹85,000', '$550 - $1,600'],
      ['Custom PostgreSQL CRM / Internal Portal', '3 - 6 weeks', '₹90,000 - ₹3,50,000', '$1,600 - $6,000'],
      ['SaaS MVP / Client Portal', '4 - 8 weeks', '₹1,50,000 - ₹5,00,000', '$2,800 - $9,000'],
      ['Cross-Platform Mobile App (React Native / PWA)', '6 - 10 weeks', '₹1,80,000 - ₹5,50,000', '$3,200 - $10,000'],
      ['API, WhatsApp & Payment Integration Sprint', '1 - 2 weeks', '₹30,000 - ₹85,000', '$550 - $1,600'],
    ],
  },
  {
    id: 'marketing',
    title: 'SEO, local maps and performance marketing',
    intro: 'SEO and Google Ads retainer pricing in India, shown as our fee only. Ad spend is extra.',
    rows: [
      ['GBP Audit, Category & Profile Overhaul', '5 - 7 days', '₹12,000 - ₹25,000', '$250 - $500'],
      ['Technical SEO, Schema & GEO Architecture', '1 - 2 weeks', '₹20,000 - ₹60,000', '$400 - $1,100'],
      ['Monthly Local SEO & Map Pack Retainer', 'Monthly', '₹15,000 - ₹35,000/mo', '$300 - $650/mo'],
      ['Full Technical SEO, Content & GEO Retainer', 'Monthly', '₹25,000 - ₹60,000/mo', '$500 - $1,100/mo'],
      ['Google Ads or Meta Lead Ads (Single Channel)', 'Monthly', '₹20,000 - ₹50,000/mo', '$400 - $950/mo'],
      ['Combined Google + Meta + Landing Page Retainer', 'Monthly', '₹35,000 - ₹75,000/mo', '$650 - $1,500/mo'],
    ],
  },
  {
    id: 'white-label',
    title: 'White-label partner rates',
    intro: 'White-label Next.js partner pricing for agencies that resell our work under their own brand.',
    rows: [
      ['Fixed-Scope Agency Partner Build', 'Per project', '₹25,000 - ₹1,20,000', '$450 - $2,200'],
      ['Technical SEO & Migration Pack', '5 - 10 days', '₹15,000 - ₹45,000', '$300 - $850'],
      ['Monthly White-Label Sprint Retainer', 'Monthly', '₹40,000 - ₹90,000/mo', '$800 - $1,800/mo'],
    ],
  },
];

const factors = [
  ['Pages and templates', 'Ten pages on two layouts cost less than ten different designs.'],
  ['Content readiness', 'Final copy, photos and product data lower the price. Writing or cleaning them adds to it.'],
  ['Integrations', 'Payment gateways, CRMs, WhatsApp and third-party APIs each need setup and failure testing.'],
  ['Logins and roles', 'Every user type adds screens, permissions and checks.'],
  ['Migration and data', 'Old URLs, redirects and messy records take careful work.'],
  ['Deadline', 'A tight date may mean a smaller first release or a higher quote.'],
];

const thirdParty = [
  ['GST', 'Added to INR amounts where it applies.'],
  ['Ad spend', 'Paid by you to Google and Meta from accounts you own.'],
  ['Domains, Vercel and hosting', 'Billed to your own accounts by the provider.'],
  ['WhatsApp Business Platform', 'Message fees are charged according to Meta\'s current rates.'],
  ['Shopify and payment gateways', 'Plan, app and transaction fees are set by those providers.'],
  ['Other services', 'AI API usage, email, paid plugins, fonts and stock media, where used.'],
];

const milestones = [
  ['40% to start', 'Paid after you approve the written scope. We book the dates.'],
  ['30% at staging review', 'Paid when the working build is ready for your feedback.'],
  ['30% before launch', 'Paid after approval. Code and access are then handed over.'],
];

const goodFit = [
  'You want a written price and scope before work begins.',
  'You can name one decision maker and give consolidated feedback.',
  'You prefer to own your code, domain and ad accounts.',
  'You have a budget range and a real deadline to share.',
];

const badFit = [
  'You need the cheapest possible template site.',
  'You want unlimited changes for a fixed fee.',
  'You expect guaranteed rankings, leads or sales.',
  'The scope cannot be agreed in writing.',
];

const faqs = [
  [
    'Why do you publish INR and USD price ranges instead of saying "contact for pricing"?',
    'So you can check the budget fits before spending time on a call. A range is not a quote. The exact figure depends on your scope, content, integrations and deadline, and we confirm it in writing before work starts.',
  ],
  [
    'How are project payments split across milestones?',
    'Our standard split for projects is 40% to start, 30% at staging review and 30% before launch and handover. Your quote confirms the split. Monthly retainers are billed each month as set out in the agreement.',
  ],
  [
    'Is GST included in the INR ranges, and how do international clients pay?',
    'No. GST is added to INR prices where it applies. International clients are invoiced in USD, and the quote states the payment method and who covers bank or platform charges.',
  ],
  [
    'Are ad spend, domains, hosting, and WhatsApp API fees included in these prices?',
    'No. You pay those providers directly from your own accounts. This keeps our fee separate from third-party costs and lets you see exactly what each one charges.',
  ],
  [
    'What happens if we need extra pages or features mid-project?',
    'We describe the change, price it and tell you how it affects the date. Work on it starts after you approve in writing. You can also move it to a later phase.',
  ],
  [
    'Do we get a bug-fix warranty and full code ownership after final payment?',
    'Yes. Defects against the agreed scope are fixed at no extra charge for 14 days after launch. Custom code is yours after final payment. Open-source libraries and third-party products keep their own licences.',
  ],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: 'Web, SEO & App Pricing (INR & USD)', description: DESCRIPTION },
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'Web Development, CRM, SEO and Performance Marketing Services',
      url: URL,
      provider: { '@type': 'Organization', name: 'Siyara Innovations', url: 'https://www.siyaradigitals.com' },
      areaServed: ['India', 'Worldwide'],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.siyaradigitals.com' },
        { '@type': 'ListItem', position: 2, name: 'Pricing', item: URL },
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
        Ask for a quote on WhatsApp
      </a>
      <Link href="/contact" className={secondary}>
        Send us your brief
      </Link>
    </div>
  );
}

export default function PricingPage() {
  return (
    <div className="bg-[#F7F3EA] text-[#141414]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <section className="bg-[#0F3D2E] text-[#F7F3EA]">
        <div className={`${wrap} pt-28 pb-20 sm:pt-36 sm:pb-28`}>
          <p className="text-sm font-semibold tracking-widest text-[#C7C7C7]">
            TRANSPARENT PRICING • INDIA (INR) &amp; INTERNATIONAL (USD)
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">
            Transparent Website, App, CRM and SEO Pricing in INR and USD
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8">
            <p>
              Here is what our work usually costs. Use these ranges to plan, then ask for a fixed-scope
              web development quote that states what you get, when and for how much.
            </p>
            <p>
              Web development pricing in Jaipur varies widely because scopes do. Compare what is
              included, who owns the result and what is billed on top, not only the first number.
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

      <nav aria-label="Pricing sections" className={`${wrap} pt-12`}>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {tables.map((t) => (
            <li key={t.id}>
              <a href={`#${t.id}`} className={inline}>{t.title}</a>
            </li>
          ))}
        </ul>
      </nav>

      {tables.map((t) => (
        <section key={t.id} id={t.id} className={`${wrap} scroll-mt-28 py-12`}>
          <h2 className={h2}>{t.title}</h2>
          <p className={lead}>{t.intro}</p>
          <div className="mt-8 overflow-x-auto border border-[#141414]">
            <table className="w-full min-w-[680px] table-fixed border-collapse bg-white text-left">
              <caption className="sr-only">{t.title}: timelines and prices</caption>
              <thead className="bg-[#141414] text-[#F7F3EA]">
                <tr>
                  <th scope="col" className="w-2/5 p-4 font-semibold">Scope</th>
                  <th scope="col" className="p-4 font-semibold">Timeline</th>
                  <th scope="col" className="p-4 font-semibold">India (INR)</th>
                  <th scope="col" className="p-4 font-semibold">International (USD)</th>
                </tr>
              </thead>
              <tbody>
                {t.rows.map(([name, time, inr, usd]) => (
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
          {t.id === 'white-label' && (
            <p className="mt-4">
              <Link href="/white-label-partner" className={inline}>How our white-label partnership works</Link>
            </p>
          )}
        </section>
      ))}

      <section className="bg-white">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>What moves a quote up or down</h2>
          <ul className="mt-10 grid gap-x-10 md:grid-cols-2">
            {factors.map(([title, body]) => (
              <li key={title} className="border-b border-[#C7C7C7] py-5">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 leading-7">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${wrap} py-20`}>
        <h2 className={h2}>What is billed directly by third parties</h2>
        <p className={lead}>These are not inside our ranges.</p>
        <ul className="mt-10 grid gap-x-10 md:grid-cols-2">
          {thirdParty.map(([title, body]) => (
            <li key={title} className="border-b border-[#C7C7C7] py-5">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 leading-7">{body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#141414] text-[#F7F3EA]">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>Milestone payments for projects</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {milestones.map(([title, body]) => (
              <li key={title} className="border-t border-[#B08D57] pt-4">
                <h3 className="font-serif text-2xl text-[#B08D57]">{title}</h3>
                <p className="mt-2 leading-7">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>Good fit and not a fit</h2>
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

      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Pricing questions</h2>
        <div className="mt-10 max-w-3xl divide-y divide-[#C7C7C7] border-y border-[#C7C7C7]">
          {faqs.map(([q, a]) => (
            <div key={q} className="py-6">
              <h3 className="font-serif text-xl">{q}</h3>
              <p className="mt-3 leading-7">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#0F3D2E] text-[#F7F3EA]">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>Get a written quote for your scope</h2>
          <p className="mt-4 max-w-2xl leading-7">
            Tell us what you need, your deadline and your budget range. We will say what fits.
          </p>
          <Actions />
          <nav aria-label="Related pages" className="mt-12 border-t border-[#B08D57] pt-6">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm underline underline-offset-4">
              <li><Link href="/free-audit" className={focus}>Request a free site audit</Link></li>
              <li><Link href="/nextjs-development-agency-india" className={focus}>Next.js development in India</Link></li>
              <li><Link href="/white-label-partner" className={focus}>For agencies</Link></li>
              <li><Link href="/case-studies" className={focus}>Case studies</Link></li>
            </ul>
          </nav>
        </div>
      </section>
    </div>
  );
}
