import Link from 'next/link';

const URL = 'https://www.siyaradigitals.com/industries/saas-b2b';
const WHATSAPP =
  'https://wa.me/919587269209?text=Hi%20Siyara%20team%2C%20I%20want%20to%20discuss%20a%20Next.js%20site%2C%20SEO%2FGEO%2C%20or%20MVP%20for%20our%20SaaS%2FB2B%20company.';
const DESCRIPTION =
  'High-converting Next.js marketing sites, technical SEO, AI search (GEO), and custom MVP development for SaaS startups and B2B companies.';

export const metadata = {
  title: 'SaaS & B2B Web & GEO Agency India',
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'SaaS & B2B Web & GEO Agency India | Siyara Innovations',
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    images: [
      {
        url: '/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'SaaS and B2B Next.js, Technical SEO and GEO Agency India - Siyara Innovations',
      },
    ],
  },
};

const trust = [
  'Next.js App Router & SSR',
  'Technical SEO & AI-Search (GEO)',
  'Demo & CRM Webhook Funnels',
  'PostgreSQL & Prisma MVPs',
];

const stalls = [
  {
    title: 'The site is heavy and vague',
    body: 'Animations and tracking scripts load before the message does. Pricing is hidden, product screens are generic and the buyer cannot tell whether you fit their team. They leave without booking, and your analytics will not say why.',
  },
  {
    title: 'You are missing when buyers compare',
    body: 'People search for alternatives to the tool they use now, or ask ChatGPT and Perplexity for a shortlist. If no clear page explains where your product fits, other people\'s pages describe the market without you.',
  },
  {
    title: 'Engineers keep getting pulled away',
    body: 'A pricing change, a new landing page or a broken demo form lands in the product sprint. Each task looks small. Together they delay roadmap work, or marketing waits weeks for a one-line edit.',
  },
];

const services = [
  {
    name: 'Next.js marketing websites and product pages',
    time: '2 - 3 weeks',
    body: 'A Next.js marketing website for SaaS with home, product, pricing, security and use-case pages. Our B2B Next.js website development keeps proof close to claims and makes routine copy editable.',
    ask: 'Send us: positioning notes, product screenshots, pricing and brand files.',
  },
  {
    name: 'Comparison, alternative and use-case SEO hubs',
    time: '1 - 2 weeks',
    body: 'SaaS comparison and integration SEO pages built around real buying questions. Each needs something of its own: limits, setup steps or a plain account of who should pick the other tool.',
    ask: 'Send us: competitors, integrations, sales objections and verified feature facts.',
  },
  {
    name: 'Technical SEO and AI-search (GEO) architecture',
    time: '1 - 2 weeks',
    body: 'As a SaaS technical SEO and GEO agency, we fix crawling, canonicals, internal links and page speed, then state your product facts in server-rendered HTML for search and AI crawlers.',
    ask: 'Send us: Search Console and analytics access, plus your target buyers.',
  },
  {
    name: 'Demo-booking and inbound CRM webhook funnels',
    time: '5 - 10 days',
    body: 'Lead forms and calendar routing built with validation, spam control, source tracking, and alerts. Failed deliveries are logged so an enquiry does not vanish without anyone noticing.',
    ask: 'Send us: CRM access, field list, calendar tool and routing rules.',
  },
  {
    name: 'SaaS MVPs, customer portals and admin dashboards',
    time: '4 - 8 weeks',
    body: 'SaaS MVP development with PostgreSQL and Prisma: authentication, roles, the core workflow, billing if needed and an admin view. We keep the first release narrow enough to test with real users.',
    ask: 'Send us: user roles, the main job to be done and any current prototype.',
  },
  {
    name: 'Webflow or WordPress to Next.js migrations',
    time: '2 - 4 weeks',
    body: 'A Webflow to Next.js migration for SaaS starts with a URL and content inventory. We set redirects, keep useful metadata and agree how your team will edit content after the move.',
    ask: 'Send us: current CMS, domain and Search Console access.',
  },
];

const pricing = [
  ['B2B / SaaS Marketing Website', '2 - 3 weeks', '₹45,000 - ₹1,50,000', '$850 - $3,000'],
  ['Technical SEO, GEO & Comparison Hub', 'Scoped by page count', '₹25,000 - ₹90,000', '$500 - $1,600'],
  ['SaaS MVP / Customer Portal', '4 - 8 weeks', '₹1,50,000 - ₹5,00,000', '$2,800 - $9,000'],
  ['Monthly Engineering & Growth Retainer', 'Monthly', '₹50,000 - ₹1,50,000/mo', '$900 - $2,800/mo'],
];

const steps = [
  ['Funnel & Technical Audit', 'We follow a buyer from search to demo request and check crawling, speed, tracking and forms.'],
  ['Written Scope & Data Plan', 'You get features, exclusions, price and timeline, plus what data is stored and where it goes.'],
  ['Staging Build & Schema Setup', 'You review pages or software on a private link while structured data and metadata are added.'],
  ['Form, Webhook & Speed QA', 'We send test enquiries, check CRM records and failure alerts, and test real templates on mobile.'],
  ['Launch & Full Repo Handover', 'We deploy, verify redirects and events, then hand over code, accounts and setup notes.'],
];

const checklist = [
  ['Clean GitHub repository', 'A CI-ready structure with setup notes and an example environment file, with no secrets committed.'],
  ['Hosting in your account', 'Vercel or your chosen cloud, billed to you and controlled by you.'],
  ['Server-rendered content', 'Core copy is in the HTML, with zero hidden text used to influence search.'],
  ['Crawl files', 'Canonicals, sitemap, robots.txt and llms.txt, checked on the live domain.'],
  ['JSON-LD where it applies', 'SoftwareApplication, Service and FAQPage markup only when it matches visible content.'],
  ['Forms and webhooks', 'Demo forms and CRM delivery tested, including what happens when the CRM is down.'],
  ['Funnel tracking', 'GA4 events for key steps, such as pricing views, form starts and demo requests.'],
  ['14-day bug warranty', 'Defects against the agreed scope are fixed at no extra charge for 14 days after launch.'],
];

const goodFit = [
  'Seed to Series A SaaS teams that need marketing shipped without stalling the product.',
  'B2B agencies and consultancies whose site no longer explains what they sell.',
  'Technical founders who want a clean site and MVP on one familiar stack.',
  'Teams that can give product access, facts and written feedback.',
];

const badFit = [
  'Anyone who needs a promised citation in ChatGPT, Perplexity or Google AI results.',
  'Overnight rewrites with no brief.',
  'A simple brochure site that a website builder already covers well.',
  'Comparison pages that make claims about competitors you cannot support.',
];

const faqs = [
  [
    'Can you build both our public Next.js marketing site and our SaaS web application?',
    'Yes. Both can use Next.js, but we usually keep them as separate deployments so a marketing change cannot break the product. They can share brand components, sign-up flow and analytics. We quote each part on its own so you can start with one.',
  ],
  [
    'How does GEO help B2B and SaaS buyers discover our product in AI search?',
    'GEO makes your product facts easy to fetch, read and verify: who it is for, what it does, pricing, integrations and limits. Mentions on other trusted sites matter too. It improves your chance of being cited, but no one can guarantee it. An llms.txt file is optional and not a ranking signal you should rely on.',
  ],
  [
    'Can you connect demo forms directly to HubSpot, Pipedrive, or a custom PostgreSQL CRM webhook?',
    'Yes. We connect through the CRM\'s API or a webhook, map each field, keep the campaign source and check for duplicates. Some automation features depend on your CRM plan. We test failures as well as successful submissions.',
  ],
  [
    'Should we stay on Webflow or migrate our SaaS marketing site to Next.js?',
    'Stay if your pages are fast, your team edits them easily and Webflow covers what you need. Move when you need custom data, product logic, many structured pages or code in version control. A migration has a cost and some search risk, so it should solve a real problem.',
  ],
  [
    'Do you work on fixed-scope sprints for early-stage startups?',
    'Yes. Our fixed-scope engineering sprints for startups list the deliverables, price, dates and what is left out. A change in direction is fine, but we price new work before starting it so your budget does not drift.',
  ],
  [
    'Who owns the GitHub repository, PostgreSQL database, and Vercel account?',
    'You do, once the agreed fee is paid. We can build inside your accounts from the first day. This gives you full GitHub, PostgreSQL and Vercel ownership. Third-party services and open-source libraries keep their own terms and bills.',
  ],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'SaaS and B2B Web Development, Technical SEO, GEO and MVP Engineering',
      serviceType: 'SaaS and B2B web development agency',
      description: DESCRIPTION,
      url: URL,
      provider: { '@type': 'Organization', name: 'Siyara Innovations', url: 'https://www.siyaradigitals.com' },
      areaServed: ['India', 'United Arab Emirates', 'United Kingdom', 'United States'],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.siyaradigitals.com' },
        { '@type': 'ListItem', position: 2, name: 'Industries', item: 'https://www.siyaradigitals.com/industries' },
        { '@type': 'ListItem', position: 3, name: 'SaaS & B2B', item: URL },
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
        Discuss your project on WhatsApp
      </a>
      <Link href="/contact" className={secondary}>
        Send us your brief
      </Link>
    </div>
  );
}

export default function SaasB2bPage() {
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
            SAAS &amp; B2B ENGINEERING, SEO &amp; GEO • INDIA &amp; GLOBAL
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">
            Next.js Websites, Technical SEO and MVP Engineering for SaaS and B2B Companies
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8">
            <p>
              Your buyer reads, compares and checks you out before they book a demo. We build the
              pages that answer those questions, the forms that reach your CRM and the product your
              first users log into.
            </p>
            <p>
              Siyara Innovations is a SaaS and B2B web development agency in India, based in Jaipur,
              working with teams in India, the UAE, the UK and the US.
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

      {/* 2. Pipeline stalls */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Why SaaS and B2B websites quietly stall pipeline</h2>
        <p className={lead}>
          Nothing looks broken. Traffic arrives, the site loads eventually and demo requests stay
          flat. These are three places to look first.
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {stalls.map((p) => (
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
          <h2 className={h2}>Six services built for SaaS and B2B teams</h2>
          <p className={lead}>
            Start with the part that is blocking you. Timelines begin once access, facts and
            decisions are ready.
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
            <Link href="/nextjs-development-agency-india" className={inline}>Next.js development in India</Link>,{' '}
            <Link href="/services/app-development-jaipur" className={inline}>app development</Link> and{' '}
            <Link href="/services/ai-automation-crm" className={inline}>AI automation and CRM</Link>.
          </p>
        </div>
      </section>

      {/* 4. Pricing */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Scope and pricing in INR and USD</h2>
        <p className={lead}>
          Planning ranges, not a quote. Page count, user roles, integrations and data migration
          decide where you land.
        </p>
        <div className="mt-10 overflow-x-auto border border-[#141414]">
          <table className="w-full min-w-[640px] border-collapse bg-white text-left">
            <caption className="sr-only">SaaS and B2B service pricing in INR and USD</caption>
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
                  <td className="p-4">{time}</td>
                  <td className="p-4 whitespace-nowrap">{inr}</td>
                  <td className="p-4 whitespace-nowrap">{usd}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-6">
          Indian invoices carry GST where it applies. International work is invoiced in USD. Hosting,
          database, CRM, email and analytics tools are billed separately. Retainer capacity is agreed
          in writing. See <Link href="/pricing" className={inline}>general pricing</Link>.
        </p>
      </section>

      {/* 5. Workflow */}
      <section className="bg-[#141414] text-[#F7F3EA]">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>Five steps from audit to handover</h2>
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
        <h2 className={h2}>Your production handover checklist</h2>
        <p className={lead}>Eight things to verify before you call the work finished.</p>
        <ul className="mt-10 grid gap-x-10 md:grid-cols-2">
          {checklist.map(([title, body]) => (
            <li key={title} className="flex gap-4 border-b border-[#C7C7C7] py-5">
              <span aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 border-2 border-[#0F3D2E] bg-[#B08D57]" />
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 leading-7">{body}</p>
              </div>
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
        <h2 className={h2}>Questions SaaS founders and B2B leads ask</h2>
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
          <h2 className={h2}>Show us where your pipeline gets stuck</h2>
          <p className="mt-4 max-w-2xl leading-7">
            Send your website, what you sell, who buys it and what you want fixed first. We will
            tell you plainly whether it is a site, search or product problem we can help with.
          </p>
          <Actions />
          <nav aria-label="Related pages" className="mt-12 border-t border-[#B08D57] pt-6">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm underline underline-offset-4">
              <li><Link href="/case-studies" className={focus}>Case studies</Link></li>
              <li><Link href="/free-audit" className={focus}>Request a free site audit</Link></li>
              <li><Link href="/pricing" className={focus}>Pricing</Link></li>
              <li><Link href="/industries" className={focus}>All industries</Link></li>
            </ul>
          </nav>
        </div>
      </section>
    </div>
  );
}
