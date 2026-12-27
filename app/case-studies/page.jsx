import Link from 'next/link';

const URL = 'https://www.siyaradigitals.com/case-studies';
const WHATSAPP =
  'https://wa.me/919587269209?text=Hi%20Siyara%20team%2C%20I%20saw%20your%20shipped%20systems%20and%20want%20to%20discuss%20a%20project.';
const DESCRIPTION =
  'Architecture teardowns and shipped Next.js websites, PostgreSQL CRMs, technical SEO builds, and local search systems by Siyara Innovations.';

export const metadata = {
  title: 'Web, SEO & CRM Case Studies',
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Web, SEO & CRM Case Studies | Siyara Innovations',
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    images: [
      {
        url: '/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Web, SEO and CRM Case Studies - Siyara Innovations',
      },
    ],
  },
};

const trust = [
  'Real Shipped Production Code',
  'Zero Fabricated Percentage Claims',
  'Full Repo & Hosting Handovers',
  'NDA Client Work Kept Private',
];

const reasons = [
  {
    title: 'A percentage hides its starting point',
    body: 'A "+400% traffic" badge can mean ten visits became fifty. Without the dates, the source and the baseline, you cannot tell whether it brought a single enquiry.',
  },
  {
    title: 'Growth has many causes',
    body: 'Season, ad spend, news, price changes and the client\'s own sales team all move numbers. Giving the whole result to the website or the agency is rarely honest.',
  },
  {
    title: 'Real proof can be inspected',
    body: 'You can open a sitemap, view page source, test a form or ask to see software running. Those show how we work, whatever a chart says.',
  },
];

const systems = [
  {
    name: 'Siyara CRM',
    stack: 'Next.js, PostgreSQL and Prisma. Internal and client-ready sales CRM.',
    problem: 'Leads scattered across spreadsheets and WhatsApp with no follow-up accountability.',
    shipped: 'Phone normalization, inbound lead webhooks, lead scoring, a drag-and-drop Kanban pipeline, a quote modal, daily team targets, stale-lead alerts and CSV export.',
    inspect: 'Ask for a live walkthrough on a discovery call, using demo or masked data.',
    links: [],
  },
  {
    name: 'Anchor Yash (yashsoni.in)',
    stack: 'Next.js App Router migration and local SEO. Our founder\'s own brand, not an outside client.',
    problem: 'Growing event visibility across Jaipur and Rajasthan without relying on thin doorway pages.',
    shipped: 'A live portfolio with 100+ URLs in its sitemap covering service pages, city pages and articles, with canonical tags, mobile-focused rendering and direct WhatsApp booking paths.',
    inspect: 'Open the live site and its sitemap, then view the source of any page.',
    links: [
      ['https://yashsoni.in', 'Visit yashsoni.in'],
      ['https://yashsoni.in/sitemap.xml', 'View its sitemap'],
    ],
  },
  {
    name: 'Siyara Digitals (siyaradigitals.com)',
    stack: 'Technical SEO and GEO architecture. Our own agency site, built as a reference you can inspect.',
    problem: 'We need to show the standards we recommend on a site anyone can check.',
    shipped: 'A canonical sitemap.xml built for zero-redirect parity, server-rendered @graph JSON-LD (Service, BreadcrumbList, FAQPage), llms.txt and statically delivered pages on Vercel.',
    inspect: 'Open the files below and view the source of any service page.',
    links: [
      ['/sitemap.xml', 'Open sitemap.xml'],
      ['/llms.txt', 'Open llms.txt'],
    ],
  },
  {
    name: 'Confidential white-label and direct client work',
    stack: 'NDA protected agency builds and client portals.',
    problem: 'Agency partners and some clients need their names and systems kept private.',
    shipped: 'Figma-to-Next.js sites, WordPress migrations with 301 redirects, Razorpay and Shopify storefronts, and Google Business Profile overhauls.',
    inspect: 'Where the agreement permits, we can talk through the architecture live on a call without exposing private data.',
    links: [],
  },
];

const gates = [
  ['SSR HTML & Landmarks', 'Page source, headings and the main landmark', 'Core content is in the HTML, with one H1 and one main element'],
  ['Sitemap & 301 Redirect Parity', 'Listed URLs and old addresses', 'Listed URLs load directly and moved URLs redirect once'],
  ['Mobile Speed & Core Web Vitals', 'Key templates on phones and in Lighthouse', 'Results are recorded and major issues fixed or explained'],
  ['JSON-LD Schema Sync', 'Structured data against visible text', 'Valid markup that matches what visitors read'],
  ['Form, Webhook & Payment Testing', 'Success and failure paths', 'Test entries arrive and failures are visible'],
  ['Full Account Handover', 'Repository, hosting, domain and data access', 'You can sign in and control each agreed account'],
];

const steps = [
  ['Architecture & Scope', 'We map users, pages, data, integrations and what is out of scope.'],
  ['Written Quote & Milestones', 'Price, timeline and payment stages are agreed before work begins.'],
  ['Staging Build & Review', 'You test working pages on a private link and send feedback.'],
  ['Pre-Launch Verification Gates', 'We run the checks in the table that apply to your project.'],
  ['Launch & Full Handover', 'We deploy, verify the live site and pass over code, access and notes.'],
];

const callItems = [
  ['Live CRM walkthrough', 'See the pipeline, lead handling and alerts working with safe data.'],
  ['Next.js repository structure', 'Look through a staging repository to see how code is organised.'],
  ['Search Console migration checklist', 'The steps we follow to protect URLs and watch indexing.'],
  ['Sample fixed-scope quote', 'How deliverables, exclusions, price and milestones are written.'],
];

const goodFit = [
  'Buyers who want to inspect how something is built before signing.',
  'Founders and agencies with a defined project and a decision maker.',
  'Teams that value code, data and account ownership.',
  'Businesses comfortable with honest timelines and no promised percentages.',
];

const badFit = [
  'Anyone who needs a guaranteed traffic or revenue figure.',
  'Requests to see another client\'s private code or data.',
  'Projects that require invented reviews or results.',
  'Buyers choosing on the lowest price alone.',
];

const faqs = [
  [
    'Why do you show shipped architecture and technical gates instead of giant traffic-percentage badges?',
    'Because you can check them. A percentage without a baseline, dates and source tells you little. Architecture, live files and working software show what was built. Where a client permits sharing real numbers, they should come with that context.',
  ],
  [
    'Why are some agency and client projects not listed by name?',
    'Many are covered by NDAs or white-label terms, so the work carries the agency\'s or client\'s brand. We do not publish names, screenshots or data without permission.',
  ],
  [
    'Can we see a live technical walkthrough of your Next.js and CRM code on a call?',
    'Yes, for our own systems and safe samples. We use demo or masked data and do not show another client\'s private repository or records.',
  ],
  [
    'Do you build every site with the same technical SEO and schema standards shown here?',
    'These are our standard gates, applied where they fit. A private portal does not need a sitemap, and some platforms limit what can be changed. Your written scope says which checks apply.',
  ],
  [
    'Can you show examples relevant to our specific industry before we sign?',
    'Sometimes. If we have a shareable example we will show it. If not, we will say so and walk through a similar technical pattern instead of presenting work we did not do.',
  ],
  [
    'Who owns the repository and live deployment once a project ships?',
    'You do, once the agreed fee is paid. The repository, hosting and domain are placed in your accounts, while third-party libraries and services keep their own terms.',
  ],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', '@id': `${URL}#webpage`, url: URL, name: 'Web, SEO & CRM Case Studies', description: DESCRIPTION },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.siyaradigitals.com' },
        { '@type': 'ListItem', position: 2, name: 'Case Studies', item: URL },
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
        Discuss a project on WhatsApp
      </a>
      <Link href="/free-audit" className={secondary}>
        Request a free audit
      </Link>
    </div>
  );
}

export default function CaseStudiesPage() {
  return (
    <div className="bg-[#F7F3EA] text-[#141414]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <section className="bg-[#0F3D2E] text-[#F7F3EA]">
        <div className={`${wrap} pt-28 pb-20 sm:pt-36 sm:pb-28`}>
          <p className="text-sm font-semibold tracking-widest text-[#C7C7C7]">
            SHIPPED SYSTEMS & ARCHITECTURE TEARDOWNS • VERIFIED WORK
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">
            Shipped Websites, Custom CRMs and Technical SEO Systems
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8">
            <p>
              This is the Siyara Innovations portfolio without inflated badges. For each system we
              set out the problem, what we built and what you can check for yourself.
            </p>
            <p>
              Some of it is our own, and we say so. Private client work stays private.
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

      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Why we publish architecture teardowns instead of percentage badges</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {reasons.map((r) => (
            <article key={r.title} className="border-t-4 border-[#0F3D2E] pt-5">
              <h3 className="font-serif text-xl">{r.title}</h3>
              <p className="mt-3 leading-7">{r.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>Four shipped systems and teardowns</h2>
          <p className={lead}>
            Including a custom PostgreSQL CRM case study, a website migration and a technical SEO and
            sitemap architecture example.
          </p>
          <div className="mt-10 divide-y divide-[#C7C7C7] border-y border-[#C7C7C7]">
            {systems.map((s) => (
              <article key={s.name} className="grid gap-4 py-10 md:grid-cols-[1fr_2fr] md:gap-10">
                <div>
                  <h3 className="font-serif text-2xl">{s.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#0F3D2E]">{s.stack}</p>
                </div>
                <dl className="space-y-4 leading-7">
                  <div>
                    <dt className="font-semibold">Problem solved</dt>
                    <dd>{s.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">System shipped</dt>
                    <dd>{s.shipped}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">What you can inspect</dt>
                    <dd>{s.inspect}</dd>
                    {s.links.length > 0 && (
                      <dd className="mt-2 flex flex-wrap gap-6">
                        {s.links.map(([href, label]) => (
                          <a key={href} href={href}
                            target={href.startsWith('http') ? '_blank' : undefined}
                            rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className={inline}>{label}</a>
                        ))}
                      </dd>
                    )}
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} py-20`}>
        <h2 className={h2}>How we verify every build before handover</h2>
        <div className="mt-10 overflow-x-auto border border-[#141414]">
          <table className="w-full min-w-[680px] border-collapse bg-white text-left">
            <caption className="sr-only">Verification gates before handover</caption>
            <thead className="bg-[#141414] text-[#F7F3EA]">
              <tr>
                {['Verification Gate', 'What We Check', 'Pass Standard'].map((h) => (
                  <th key={h} scope="col" className="p-4 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {gates.map(([gate, check, pass]) => (
                <tr key={gate} className="border-t border-[#C7C7C7] align-top">
                  <th scope="row" className="p-4 font-semibold whitespace-nowrap">{gate}</th>
                  <td className="p-4">{check}</td>
                  <td className="p-4">{pass}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-[#141414] text-[#F7F3EA]">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>Five steps to a shipped system</h2>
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

      <section className={`${wrap} py-20`}>
        <h2 className={h2}>What you can ask to see on a discovery call</h2>
        <ul className="mt-10 grid gap-x-10 md:grid-cols-2">
          {callItems.map(([title, body]) => (
            <li key={title} className="border-b border-[#C7C7C7] py-5">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 leading-7">{body}</p>
            </li>
          ))}
        </ul>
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
        <h2 className={h2}>Questions about our work</h2>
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
          <h2 className={h2}>Ask us to show you the working system</h2>
          <p className="mt-4 max-w-2xl leading-7">
            Tell us what you want built and which part you would like to inspect first.
          </p>
          <Actions />
          <nav aria-label="Related pages" className="mt-12 border-t border-[#B08D57] pt-6">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm underline underline-offset-4">
              <li><Link href="/pricing" className={focus}>Pricing</Link></li>
              <li><Link href="/free-audit" className={focus}>Free audit</Link></li>
              <li><Link href="/best-seo-agency-jaipur" className={focus}>SEO agency in Jaipur</Link></li>
              <li><Link href="/nextjs-development-agency-india" className={focus}>Next.js development</Link></li>
              <li><Link href="/white-label-partner" className={focus}>For agencies</Link></li>
              <li><Link href="/services/ai-automation-crm" className={focus}>AI automation and CRM</Link></li>
              <li><Link href="/contact" className={focus}>Contact Siyara</Link></li>
            </ul>
          </nav>
        </div>
      </section>
    </div>
  );
}
