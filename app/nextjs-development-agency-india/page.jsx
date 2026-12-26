import Link from 'next/link';

const URL = 'https://www.siyaradigitals.com/nextjs-development-agency-india';
const WHATSAPP =
  'https://wa.me/919587269209?text=Hi%20Siyara%20team%2C%20I%20want%20to%20discuss%20a%20Next.js%20project%20for%20my%20business.';
const DESCRIPTION =
  'Dedicated Next.js, React, and PostgreSQL engineering team in India for high-speed websites, SaaS MVPs, custom CRMs, and WordPress migrations.';

export const metadata = {
  title: 'Next.js Development Agency India',
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Next.js Development Agency India | Siyara Innovations',
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    images: [
      {
        url: '/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Next.js Development Agency India - Siyara Innovations',
      },
    ],
  },
};

const trust = [
  'Next.js App Router & React',
  'PostgreSQL & Prisma Backends',
  '100% GitHub & Vercel Ownership',
  'Direct Access to Engineers',
];

const pains = [
  {
    title: 'Your ads pay for a slow page',
    body: 'Someone taps your ad on a mid-range phone and waits while themes, sliders and tracking scripts load. Some leave before they read your offer. You have already paid for that click, and search visitors face the same wait.',
  },
  {
    title: 'Plugin upkeep becomes a job',
    body: 'A busy WordPress site can depend on dozens of plugins from different authors. One update breaks the checkout, another is left unpatched, and nobody is sure what is safe to remove. Small changes start to feel risky.',
  },
  {
    title: 'Your process lives in five places',
    body: 'Leads sit in one SaaS tool, quotes in a spreadsheet and follow-ups in somebody\'s chat. You pay per seat for features you do not use, and still copy data by hand because the subscription cannot follow your process.',
  },
];

const services = [
  {
    name: 'High-speed Next.js marketing and lead-gen sites',
    time: '2 - 3 weeks',
    body: 'Server-rendered pages with clear forms, WhatsApp buttons and conversion tracking. We agree the page list and content editing needs first, so your team knows what it can change without a developer.',
    ask: 'Send us: page list, copy, brand files and two or three sites you like.',
  },
  {
    name: 'WordPress, Wix or Webflow to Next.js migration',
    time: '2 - 4 weeks',
    body: 'A WordPress to Next.js migration in India or anywhere else starts with a full URL inventory. We map old addresses to new ones, carry over metadata and test redirects before the domain switches.',
    ask: 'Send us: CMS, hosting, domain and Search Console access.',
  },
  {
    name: 'Full-stack SaaS MVPs and client portals',
    time: '4 - 8 weeks',
    body: 'SaaS MVP development with Next.js, PostgreSQL and Prisma: login, roles, the core workflow and billing if you need it. We cut the first release down to what real users must have to test the idea.',
    ask: 'Send us: the user types and the one job the product must do.',
  },
  {
    name: 'Custom PostgreSQL CRMs and internal tools',
    time: '3 - 6 weeks',
    body: 'Custom CRM development on Next.js for lead stages, assignments, reminders, quotes and reports. The screens follow how your team already works, with permissions so people see only what they should.',
    ask: 'Send us: your current spreadsheet and the reports you check.',
  },
  {
    name: 'E-commerce storefronts with Razorpay, Stripe or UPI',
    time: '3 - 5 weeks',
    body: 'Catalogue, cart, checkout and order management. Payments are confirmed on the server, and failed or repeated payment events are handled. Gateway approval and fees remain with your provider.',
    ask: 'Send us: products, gateway account, tax and shipping rules.',
  },
  {
    name: 'Technical SEO and AI-search (GEO) architecture',
    time: '1 - 2 weeks',
    body: 'Next.js technical SEO and JSON-LD schema: canonicals, sitemaps, internal links and facts written in plain HTML that search and AI tools can read. We cannot guarantee rankings or AI citations.',
    ask: 'Send us: target services, locations and analytics access.',
  },
];

const pricing = [
  ['Marketing / Lead-Gen Next.js Site', '2 - 3 weeks', '₹40,000 - ₹1,50,000', '$750 - $3,000'],
  ['WordPress to Next.js Migration', '2 - 4 weeks', '₹45,000 - ₹1,50,000', '$850 - $3,000'],
  ['Custom CRM / Internal Tool', '3 - 6 weeks', '₹90,000 - ₹3,50,000', '$1,600 - $6,000'],
  ['SaaS MVP / Client Portal', '4 - 8 weeks', '₹1,50,000 - ₹5,00,000', '$2,800 - $9,000'],
  ['E-Commerce Storefront', '3 - 5 weeks', '₹85,000 - ₹2,50,000', '$1,500 - $4,500'],
  ['Technical SEO + GEO Architecture', '1 - 2 weeks', '₹20,000 - ₹60,000', '$400 - $1,100'],
];

const steps = [
  ['Scope call', 'You explain the business problem. We ask who uses the product, what must work on day one and what can wait.'],
  ['Written quote', 'You get the features, exclusions, price, timeline and payment milestones in writing before work starts.'],
  ['Design and data plan', 'We agree page layouts, the database structure and integrations. Changing these now is cheaper than changing them later.'],
  ['Build on staging', 'You review working software on a private link and send feedback while changes are still small.'],
  ['Launch and handover', 'We test forms, redirects and payments, deploy, and hand over the code, accounts and notes.'],
];

const handover = [
  ['Your repository', 'Full GitHub repository and Vercel ownership, once the agreed fee is paid.'],
  ['Your database', 'PostgreSQL in your own account, with the schema and migration files in the code.'],
  ['Setup notes', 'How to run the project, which environment variables it needs and how to deploy it.'],
  ['Redirect map', 'For migrations, every old URL is mapped to its new destination with 301 redirects and tested before and after launch. Search traffic can still fluctuate briefly while Google recrawls.'],
  ['Speed checks', 'Core Web Vitals and server-side rendering are checked on real page templates, with the Lighthouse report shared as measured.'],
  ['Search basics', 'Titles, canonicals, sitemap, robots rules and schema checked against what visitors see.'],
];

const goodFit = [
  'Founders who need a first product version with a clear core workflow.',
  'CTOs who want to hire Next.js engineers in India for a defined piece of work.',
  'Businesses whose website or spreadsheets now slow down sales.',
  'Teams that can name one decision maker and give written feedback.',
];

const badFit = [
  'A basic site that a page builder already handles well for you.',
  'Projects with a fixed price expectation but no agreed scope.',
  'Anyone who needs guaranteed rankings, traffic or funding outcomes.',
  'Copies of another company\'s design, content or code.',
];

const faqs = [
  [
    'Why choose Next.js over WordPress?',
    'Choose Next.js when speed, custom features, logins or integrations matter. It renders pages on the server and lets one codebase serve your site and your app. If you only publish articles and your current WordPress site is fast and maintained, moving may not be worth the cost.',
  ],
  [
    'Will a migration affect our Google rankings?',
    'It can, if URLs, content or metadata change carelessly. We map every old URL to a 301 redirect, keep the pages that already earn traffic and monitor Search Console after launch. No developer can promise that rankings will not move at all.',
  ],
  [
    'Who owns the code and hosting accounts?',
    'You do, once the agreed fee is paid. We can work inside your GitHub, Vercel and database accounts from the start. Open-source libraries, paid APIs and hosting plans keep their own licences and bills.',
  ],
  [
    'How is the project priced?',
    'We offer fixed-scope Next.js project pricing in INR and USD. The ranges on this page show typical budgets. Your written quote depends on pages, user roles, integrations, data migration and deadline. New requests are priced before we build them.',
  ],
  [
    'Do you work with companies outside India?',
    'Yes. We work with founders and companies in India, the UAE, the UK and the US. We agree a call slot that suits both time zones and share written updates, so progress does not depend on a meeting.',
  ],
  [
    'What happens after launch?',
    'Your quote states the bug-fix period and what it covers. After that you can keep us on for changes and maintenance, or hand the repository to your own developers. The code and setup notes are yours.',
  ],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'Next.js Development Agency India',
      serviceType: 'Next.js web and application development',
      description: DESCRIPTION,
      url: URL,
      provider: { '@type': 'Organization', name: 'Siyara Innovations', url: 'https://www.siyaradigitals.com' },
      areaServed: ['India', 'United Arab Emirates', 'United Kingdom', 'United States'],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.siyaradigitals.com' },
        { '@type': 'ListItem', position: 2, name: 'Next.js Development Agency India', item: URL },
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

export default function NextjsAgencyIndiaPage() {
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
            NEXT.JS &amp; POSTGRESQL ENGINEERING • INDIA &amp; GLOBAL
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">
            Next.js Development Agency in India for Fast Websites, SaaS MVPs and Custom CRMs
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8">
            <p>
              You have a site that loads slowly, a product idea that needs a first version or a
              process stuck in spreadsheets. Siyara Innovations is a Next.js web development company
              in India, based in Jaipur, that builds the fix.
            </p>
            <p>
              You talk to the engineers doing the work. We write down the scope, show you working
              software on staging and hand over code that your own team can read and run.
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
        <h2 className={h2}>Why companies outgrow page builders and slow stacks</h2>
        <p className={lead}>
          Page builders are a sensible start. The trouble begins when the business needs more than
          the tool was made to do.
        </p>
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
          <h2 className={h2}>Six engineering services we deliver</h2>
          <p className={lead}>
            Our Next.js App Router developers in India work to a written scope. Timelines are typical
            ranges and start once content, access and decisions are ready.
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
            Need workflow automation around your CRM? See{' '}
            <Link href="/services/ai-automation-crm" className={inline}>AI automation and CRM services</Link>.
            Planning a phone app as well? See{' '}
            <Link href="/services/app-development-jaipur" className={inline}>app development in Jaipur</Link>.
          </p>
        </div>
      </section>

      {/* 4. Pricing */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Project scope and pricing in INR and USD</h2>
        <p className={lead}>
          Use these ranges to plan a budget. The lower end suits a tight scope with content ready.
          More roles, integrations or data cleanup move you higher.
        </p>
        <div className="mt-10 overflow-x-auto border border-[#141414]">
          <table className="w-full min-w-[640px] border-collapse bg-white text-left">
            <caption className="sr-only">Project types with timelines and INR and USD price ranges</caption>
            <thead className="bg-[#141414] text-[#F7F3EA]">
              <tr>
                {['Project', 'Timeline', 'India (INR)', 'International (USD)'].map((h) => (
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
          GST is added where it applies. Hosting, domains, gateway fees and paid APIs are billed
          separately. See our <Link href="/pricing" className={inline}>pricing page</Link> for more.
        </p>
      </section>

      {/* 5. Process */}
      <section className="bg-[#141414] text-[#F7F3EA]">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>How a project moves from call to launch</h2>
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

      {/* 6. Handover */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>What you own and receive at handover</h2>
        <p className={lead}>
          You should be able to change developers without rebuilding the product. This is what makes
          that possible.
        </p>
        <ul className="mt-10 grid gap-x-10 md:grid-cols-2">
          {handover.map(([title, body]) => (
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
          <h2 className={h2}>Who we are a good fit for, and who we are not</h2>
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
          <p className="mt-8 leading-7">
            Run an agency and need a partner behind your brand? Read about our{' '}
            <Link href="/white-label-partner" className={inline}>white-label partnership</Link>.
          </p>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Questions founders and CTOs ask before they start</h2>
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
          <h2 className={h2}>Tell us what is slowing your business down</h2>
          <p className="mt-4 max-w-2xl leading-7">
            Send a few lines about the problem, who will use the product, your deadline and your
            budget range. We will tell you plainly whether we can help.
          </p>
          <Actions />
          <nav aria-label="Related pages" className="mt-12 border-t border-[#B08D57] pt-6">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm underline underline-offset-4">
              <li><Link href="/case-studies" className={focus}>Case studies</Link></li>
              <li><Link href="/free-audit" className={focus}>Request a free site audit</Link></li>
              <li><Link href="/pricing" className={focus}>Pricing</Link></li>
              <li><Link href="/white-label-partner" className={focus}>For agencies</Link></li>
            </ul>
          </nav>
        </div>
      </section>
    </div>
  );
}
