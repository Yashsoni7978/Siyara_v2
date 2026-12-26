import Link from 'next/link';

const URL = 'https://www.siyaradigitals.com/best-seo-agency-jaipur';
const WHATSAPP =
  'https://wa.me/919587269209?text=Hi%20Siyara%20team%2C%20I%20am%20looking%20for%20an%20SEO%20agency%20in%20Jaipur%20and%20want%20to%20discuss%20my%20website.';
const DESCRIPTION =
  'Code-level technical SEO, Google Maps local SEO, Schema.org JSON-LD, and AI search (GEO) in Jaipur with transparent INR/USD pricing and no fake guarantees.';

export const metadata = {
  title: 'Best SEO Agency in Jaipur',
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Best SEO Agency in Jaipur | Siyara Innovations',
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    images: [
      {
        url: '/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Best SEO Agency in Jaipur - Siyara Innovations',
      },
    ],
  },
};

const trust = [
  'Code-Level Technical Fixes',
  'Search Console & GA4 Stay Yours',
  'GEO & JSON-LD Built In',
  'Zero Fake #1 Ranking Promises',
];

const comparison = [
  ['Technical Fixes', 'Sends a PDF checklist to your developer', 'Fixes canonicals, sitemaps, redirects and speed directly in Next.js, Shopify or WordPress code'],
  ['Backlink Strategy', 'Bulk directory submissions and low-grade blog links', 'Zero spam links; earns authority through clean architecture, local citations and real commercial content'],
  ['AI Search / GEO', 'Ignores AI Overviews and LLM crawlers', 'Server-rendered HTML, verified JSON-LD graphs and llms.txt built into every engagement'],
  ['Account Ownership', 'Locks GA4, Search Console or GBP under agency email', '100% primary ownership stays under your company login from day one'],
  ['Pricing & Promises', 'Hidden retainers and unrealistic #1 in 30 days claims', 'Published INR/USD ranges, written monthly deliverables and honest 3 to 6 month timelines'],
  ['Reporting', 'Vanity impression charts and keyword trackers', 'Plain-English Search Console clicks, calls, form leads and what shipped that month'],
];

const services = [
  {
    name: 'Technical SEO, Crawlability & Indexation Cleanup',
    time: '1 - 2 weeks',
    body: 'As a technical SEO agency in Jaipur, we crawl the site, find why pages are skipped and fix canonicals, sitemaps, redirects, robots rules and internal links.',
    ask: 'Send us: Search Console access and code or CMS access.',
  },
  {
    name: 'Commercial Service & Location Page Architecture',
    time: '2 - 3 weeks',
    body: 'One clear page for each real service or location, with its own facts, proof and next step. No copied city pages with the name swapped.',
    ask: 'Send us: services, areas served, margins and common customer questions.',
  },
  {
    name: 'Schema.org JSON-LD & AI-Search (GEO) Readiness',
    time: '1 - 2 weeks',
    body: 'AI search optimization (GEO) in Jaipur means stating who you are, what you do, where and for how much in readable HTML, backed by structured data that matches it.',
    ask: 'Send us: verified business facts, profiles and credentials.',
  },
  {
    name: 'Core Web Vitals & Mobile 4G Speed Engineering',
    time: '1 - 2 weeks',
    body: 'We fix heavy images, blocking scripts, layout shift and slow server responses on the templates visitors use most, then measure again.',
    ask: 'Send us: hosting access and your most important pages.',
  },
  {
    name: 'Jaipur Google Business Profile & Local Map Pack SEO',
    time: 'Monthly',
    body: 'Local SEO and Google Maps in Jaipur: categories, services, photos, real reviews, citations and a website page that supports the profile.',
    ask: 'Send us: manager access to your profile and current photos.',
  },
  {
    name: 'Monthly Search Console & Conversion Sprints',
    time: 'Monthly',
    body: 'We read real queries and pages, then improve titles, content, links and forms where there is a clear chance of more enquiries.',
    ask: 'Send us: feedback on which leads were good.',
  },
];

const pricing = [
  ['GBP Audit, Category & Profile Overhaul', '5 - 7 days', '₹12,000 - ₹25,000', '$250 - $500'],
  ['Technical SEO, Schema & GEO Architecture', '1 - 2 weeks', '₹20,000 - ₹60,000', '$400 - $1,100'],
  ['Monthly Local SEO & Map Pack Retainer', 'Monthly', '₹15,000 - ₹35,000/mo', '$300 - $650/mo'],
  ['Full Technical SEO, Content & GEO Retainer', 'Monthly', '₹25,000 - ₹60,000/mo', '$500 - $1,100/mo'],
];

const steps = [
  ['Manual Crawl & Baseline', 'We record indexed pages, clicks, enquiries, speed and map visibility before changing anything.'],
  ['Written Priority Roadmap', 'You get problems ranked by likely impact, with price and monthly deliverables.'],
  ['Code & Speed Fixes First', 'Crawling, indexing and speed come before new content.'],
  ['Commercial Pages, Schema & Local Signals', 'We build the pages buyers need and support them with structured data and local listings.'],
  ['Monthly Search Console Review', 'We show what shipped, what moved and what comes next.'],
];

const zones = [
  ['Mansarovar & Vaishali Nagar', 'Clinics, coaching centres and neighbourhood services competing for nearby searches.'],
  ['Malviya Nagar & Tonk Road', 'Education, healthcare and showrooms that depend on calls and direction requests.'],
  ['C-Scheme', 'Professional firms and premium services where trust pages matter.'],
  ['MI Road & Johari Bazaar', 'Jewellery, gemstone and retail businesses serving walk-ins and trade buyers.'],
  ['Jhotwara & Sitapura Industrial Area', 'Manufacturers and exporters who need product pages that overseas and Indian buyers can find.'],
];

const industries = [
  'Jewellery & Gemstones',
  'Hotels & Wedding Venues',
  'Real Estate Builders',
  'Coaching & Education',
  'Clinics',
  'B2B Exporters',
];

const proof = [
  'A canonical sitemap that lists only the preferred version of each page.',
  'Sitemap parity with zero redirects: every listed URL should load directly.',
  'Server-rendered JSON-LD in one @graph per page.',
  'An llms.txt file, offered as a helpful summary and not as a ranking signal.',
];

const goodFit = [
  'Jaipur businesses ready for 3 to 6 months of clean, steady execution.',
  'Owners who can give site access and approve changes.',
  'Teams that answer enquiries and tell us which ones were good.',
  'Companies with real services, locations and proof to publish.',
];

const badFit = [
  'Anyone demanding a guaranteed #1 ranking in 30 days.',
  'Requests for cheap bulk or spam links.',
  'Requests for fake Google reviews.',
  'Sites where nobody will allow code or content changes.',
];

const faqs = [
  [
    'What should I check before picking the best SEO agency in Jaipur?',
    'Ask who will fix your code, what is delivered each month, who owns Search Console, GA4 and your Google profile, and how links are earned. Ask to see how their own site is built. Be careful with anyone who guarantees a position.',
  ],
  [
    'How long does SEO take to bring qualified enquiries in Jaipur?',
    'Plan for 3 to 6 months. Fixing broken indexing or profile errors can help sooner, while competitive categories can take longer. It depends on your site, competition, reviews and how quickly changes are approved.',
  ],
  [
    'What is the difference between traditional SEO and AI search optimization (GEO)?',
    'SEO works to get your pages found and clicked in search results. GEO works to make your facts clear enough for AI answers to use and cite. They share the same base: crawlable pages, useful content and a good reputation. No one can guarantee an AI citation.',
  ],
  [
    'Do you fix technical SEO directly in Next.js, Shopify, and WordPress code?',
    'Yes, when you give us access. We make changes on staging or a copy where possible, test them and tell you what changed. Shopify and some plugins limit what can be edited, and we explain those limits.',
  ],
  [
    'Do we keep full ownership of Google Search Console, GA4, and our Google Business Profile?',
    'Yes. They stay under your company login as primary owner, and we are added as users or managers. You can remove our access at any time.',
  ],
  [
    'Why do you refuse to guarantee a #1 Google ranking?',
    'Google controls its results, competitors keep changing and searchers see different results by location. Nobody can honestly promise a position. We commit to written work, clear reporting and changing the plan when the data says so.',
  ],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'SEO Services in Jaipur',
      serviceType: 'Technical SEO, local SEO and AI search optimization',
      description: DESCRIPTION,
      url: URL,
      provider: { '@type': 'Organization', name: 'Siyara Innovations', url: 'https://www.siyaradigitals.com' },
      areaServed: ['Jaipur', 'Rajasthan', 'India'],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.siyaradigitals.com' },
        { '@type': 'ListItem', position: 2, name: 'Best SEO Agency in Jaipur', item: URL },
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
        Discuss your website on WhatsApp
      </a>
      <Link href="/free-audit" className={secondary}>
        Request a free audit
      </Link>
    </div>
  );
}

function Table({ caption, head, rows, nowrapRest = false }) {
  return (
    <div className="mt-10 overflow-x-auto border border-[#141414]">
      <table className="w-full min-w-[680px] border-collapse bg-white text-left">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-[#141414] text-[#F7F3EA]">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="p-4 font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first} className="border-t border-[#C7C7C7] align-top">
              <th scope="row" className="p-4 font-semibold">{first}</th>
              {rest.map((cell, idx) => (
                <td key={`${first}-${idx}`} className={nowrapRest ? 'p-4 whitespace-nowrap' : 'p-4'}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function BestSeoAgencyJaipurPage() {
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
            TECHNICAL SEO, LOCAL MAPS &amp; AI SEARCH (GEO) • JAIPUR, RAJASTHAN
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">
            Best SEO Agency in Jaipur for Technical SEO, Google Maps and AI Search (GEO)
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8">
            <p>
              A monthly spreadsheet of backlinks does not fix a page Google cannot index or a site
              that stalls on a phone. We start in the code, then build the pages and local signals
              that bring enquiries.
            </p>
            <p>
              Do not take the word best on trust. Compare how we work, what we publish and what
              stays yours, then decide whether Siyara Innovations is the right SEO company in Jaipur
              for you.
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

      {/* 2. Comparison */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>How Siyara compares to typical Jaipur SEO agencies</h2>
        <p className={lead}>
          The middle column lists patterns to watch for. Not every agency works this way, so ask each
          one you meet the same six questions.
        </p>
        <Table
          caption="Siyara compared with a typical retainer agency"
          head={['Factor', 'Typical Jaipur Retainer Agency', 'Siyara Innovations']}
          rows={comparison}
        />
      </section>

      {/* 3. Deliverables */}
      <section className="bg-white">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>Six core SEO and GEO deliverables</h2>
          <p className={lead}>
            Schema.org JSON-LD and Core Web Vitals work in Jaipur, scoped in writing.
          </p>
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
          <p className="mt-8 leading-7">
            Related:{' '}
            <Link href="/services/google-business-profile-jaipur" className={inline}>Google Business Profile in Jaipur</Link>,{' '}
            <Link href="/services/website-redesign-jaipur" className={inline}>website redesign in Jaipur</Link> and{' '}
            <Link href="/nextjs-development-agency-india" className={inline}>Next.js development</Link>.
          </p>
        </div>
      </section>

      {/* 4. Pricing */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Transparent SEO pricing</h2>
        <Table
          caption="SEO pricing in INR and USD"
          head={['Scope', 'Timeline', 'India (INR)', 'International (USD)']}
          rows={pricing}
          nowrapRest
        />
        <p className="mt-4 text-sm leading-6">
          GST is added where applicable. We never promise guaranteed #1 rankings or guaranteed AI
          citations. See <Link href="/pricing" className={inline}>all pricing</Link>.
        </p>
      </section>

      {/* 5. Workflow */}
      <section className="bg-[#141414] text-[#F7F3EA]">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>Five steps, in this order</h2>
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

      {/* 6. Zones and proof */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Jaipur business zones and proof you can check</h2>
        <div className="mt-10 grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="font-serif text-2xl">Areas we serve</h3>
            <ul className="mt-4">
              {zones.map(([area, note]) => (
                <li key={area} className="border-b border-[#C7C7C7] py-4">
                  <h4 className="font-semibold">{area}</h4>
                  <p className="mt-1 leading-7">{note}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-2xl">Industries we build SEO for</h3>
            <p className="mt-4 leading-7">{industries.join(', ')}.</p>
            <h3 className="mt-8 font-serif text-2xl">Check our own standards</h3>
            <p className="mt-4 leading-7">
              We publish no client percentages here. Inspect this website instead. These are the
              standards we hold it to:
            </p>
            <ul className="mt-4 list-disc space-y-3 pl-5 leading-7">
              {proof.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4 flex gap-6">
              <a href="/sitemap.xml" className={inline}>View our sitemap</a>
              <a href="/llms.txt" className={inline}>View our llms.txt</a>
            </p>
          </div>
        </div>
      </section>

      {/* 7. Fit */}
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

      {/* 8. FAQs */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Questions buyers should ask an SEO agency</h2>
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
          <h2 className={h2}>Send us your website and the searches you care about</h2>
          <p className="mt-4 max-w-2xl leading-7">
            We will tell you what is holding it back and what we would fix first.
          </p>
          <Actions />
          <nav aria-label="Related pages" className="mt-12 border-t border-[#B08D57] pt-6">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm underline underline-offset-4">
              <li><Link href="/free-audit" className={focus}>Free audit</Link></li>
              <li><Link href="/services/google-business-profile-jaipur" className={focus}>Google Business Profile</Link></li>
              <li><Link href="/case-studies" className={focus}>Case studies</Link></li>
              <li><Link href="/pricing" className={focus}>Pricing</Link></li>
              <li><Link href="/contact" className={focus}>Contact Siyara</Link></li>
            </ul>
          </nav>
        </div>
      </section>
    </div>
  );
}
