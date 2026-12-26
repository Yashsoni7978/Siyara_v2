import Link from 'next/link';

const URL = 'https://www.siyaradigitals.com/industries/real-estate';
const WHATSAPP =
  'https://wa.me/919587269209?text=Hi%20Siyara%20team%2C%20I%20want%20to%20discuss%20a%20real%20estate%20website%2C%20ads%2C%20or%20CRM%20setup%20for%20our%20project.';
const DESCRIPTION =
  'Fast property websites, project landing pages, Google and Meta lead generation, and CRM enquiry routing for real estate builders and brokers.';

export const metadata = {
  title: 'Real Estate Web & SEO Agency India',
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Real Estate Web & SEO Agency India | Siyara Innovations',
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    images: [
      {
        url: '/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Real Estate Website, SEO and Lead Generation Agency India - Siyara Innovations',
      },
    ],
  },
};

const trust = [
  'RERA-Ready Project Microsites',
  'Instant WhatsApp & CRM Routing',
  'Direct Ad-Account Ownership',
  'Fast 4G Mobile Floor Plans',
];

const leaks = [
  {
    title: 'The brochure page stalls after the ad click',
    body: 'A buyer taps your ad while on mobile data. The page tries to load a heavy PDF, full-size renders and a video at once. They close it before seeing a floor plan or leaving a number, and you have paid for that click.',
  },
  {
    title: 'Hot enquiries wait in an Excel sheet',
    body: 'Leads are downloaded in the evening and shared over chat. Nobody is sure who called whom. By the time someone rings, the buyer has spoken to another project or forgotten which one was yours.',
  },
  {
    title: 'Portals own the relationship',
    body: 'Listing portals and aggregators can bring enquiries, but your project often sits beside competing ones, and the same buyer may reach several sellers. If people cannot find you directly by name, you keep renting attention.',
  },
];

const services = [
  {
    name: 'Dedicated project launch microsites',
    time: '10 - 15 days',
    body: 'Real estate project microsite development for one launch: location, configurations, amenities, floor plans, gallery, progress updates and enquiry forms. These are fast 4G mobile project microsites, with images sized for phones.',
    ask: 'Send us: project name, RERA details, renders, plans and approved copy.',
  },
  {
    name: 'Builder corporate websites and project directories',
    time: '3 - 5 weeks',
    body: 'Website development for builders and developers with several projects. Buyers filter by city, type and status, and each project keeps its own page, registration details and enquiry route.',
    ask: 'Send us: project list, company profile, photos and who updates what.',
  },
  {
    name: 'Gated floor-plan, price-sheet and brochure funnels',
    time: '5 - 7 days',
    body: 'Property brochure and floor plan lead capture with a short form. The buyer sees enough to stay interested, then shares a number to get the full file. Consent wording sits beside the button.',
    ask: 'Send us: final PDFs, price-sheet rules and the fields sales needs.',
  },
  {
    name: 'Google Search and Meta lead ads for site visits',
    time: '7-day setup + monthly',
    body: 'As your real estate Google and Meta ads agency, we set up campaigns by project, location and budget band, then judge them on qualified enquiries and visits, not raw lead count. Results depend on price, location, offer and follow-up.',
    ask: 'Send us: ad account access, target areas, unit budgets and monthly spend.',
  },
  {
    name: 'Custom real estate CRM and WhatsApp lead routing',
    time: '3 - 5 weeks',
    body: 'Real estate CRM and WhatsApp lead routing built around your sales team: assignment by project or language, follow-up dates, visit stages, duplicate checks and manager views.',
    ask: 'Send us: your lead sheet, sales stages and team assignment rules.',
  },
  {
    name: 'Local SEO, Map Pack and NRI search visibility',
    time: '2-week foundation + monthly',
    body: 'Real estate SEO and lead generation in India starts with your Google Business Profile, project pages and local searches. NRI real estate search visibility needs clear pages on location, possession, payment plan and buying process. Rankings are not guaranteed.',
    ask: 'Send us: office address, Business Profile access and priority projects.',
  },
];

const pricing = [
  ['Single Project Launch Microsite', 'One-time', '₹25,000 - ₹75,000', '$500 - $1,500'],
  ['Builder Website & Project Directory', 'One-time', '₹80,000 - ₹2,50,000', '$1,500 - $4,500'],
  ['Custom Sales CRM & WhatsApp Routing', 'One-time', '₹90,000 - ₹3,50,000', '$1,600 - $6,000'],
  ['Monthly Ads & Local SEO Management', 'Per month', '₹25,000 - ₹75,000', '$500 - $1,500'],
];

const steps = [
  ['Project & RERA Brief', 'You share the project, units, price band, launch date, buyer profile and registration details.'],
  ['Written Quote & Funnel Plan', 'We set out pages, forms, ad channels, lead routing, price, timeline and what we need from you.'],
  ['Mobile Microsite & Form Build', 'We build on a private staging link. Your sales, marketing and legal people review it on their phones.'],
  ['CRM Routing & Tracking QA', 'Test leads go through every form and ad source. We check who receives each one and what gets recorded.'],
  ['Launch & Site-Visit Reporting', 'The site goes live. Reports show source, enquiry quality and visits, using the outcomes your team records.'],
];

const checklist = [
  ['Fast 4G mobile load', 'WebP project renders, sized images and floor plans that open without a large download.'],
  ['RERA number and disclaimers', 'Registration number, state authority website, QR code where your state requires it and your approved legal text.'],
  ['Verified lead forms', 'Floor-plan and brochure forms tested on real phones.'],
  ['Instant WhatsApp and CRM delivery', 'Webhooks tested for instant WhatsApp and CRM lead assignment, with a fallback alert if delivery fails.'],
  ['Conversion tracking', 'GA4, Meta Pixel and call clicks set up for site-visit enquiry tracking and attribution.'],
  ['Project and local schema', 'JSON-LD that matches the facts visible on the page.'],
  ['Full ownership', 'GitHub repository, domain and ad accounts in your name, once agreed fees are paid.'],
  ['14-day bug warranty', 'Defects against the agreed scope are fixed at no extra charge for 14 days after launch.'],
];

const goodFit = [
  'Developers launching plotted, residential or commercial projects.',
  'Luxury property brokers who handle fewer, higher-value enquiries.',
  'Builders who want less dependence on aggregators.',
  'Teams with a named person who calls leads and updates their status.',
];

const badFit = [
  'Guaranteed-sales deals, or zero-budget commission-only arrangements.',
  'Copy-paste broker portals filled with other people\'s listings.',
  'Projects without clear project details or the RERA registration they require.',
  'Teams that cannot follow up enquiries.',
];

const faqs = [
  [
    'Can you build separate landing pages for each residential or commercial project?',
    'Yes. Each project gets its own page or microsite with its own content, registration details, forms, tracking and lead routing. That lets you see which project and campaign produced an enquiry, and stops details from different projects getting mixed up.',
  ],
  [
    'How do brochure downloads and ad leads reach our sales team without delay?',
    'Website forms and Meta lead forms can send each enquiry to your CRM through a webhook, assign it to a salesperson and trigger a WhatsApp alert. Automated messages need the WhatsApp Business Platform, approved templates and buyer consent. We test delivery before launch.',
  ],
  [
    'Do we pay Google and Meta directly, or does our ad spend go through your agency?',
    'You pay Google and Meta directly from accounts you own. Our management fee is billed separately. This gives you direct Google and Meta ad-account ownership, so your spend, campaign history and audience data stay visible to you.',
  ],
  [
    'How do you filter out junk or out-of-budget real estate leads?',
    'We show the starting price or budget band where you approve it, ask one or two qualifying questions, check for duplicates and exclude poor search terms. Your sales team marks lead quality, and we adjust campaigns from that. Some weak leads will still come through.',
  ],
  [
    'Can you target NRI property buyers in the UAE, UK, and US?',
    'Yes. We can run campaigns and build pages for buyers in those countries. Google and Meta limit some targeting for housing ads, especially in the US, so we plan around the current rules. Your legal team should also confirm what can be advertised abroad.',
  ],
  [
    'How fast can a new project microsite go live before launch day?',
    'Usually 10 - 15 days once we have RERA details, approved content, plans and images. A brochure funnel alone takes 5 - 7 days. Contact us at least three weeks before launch so there is time for legal review and lead testing.',
  ],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'Real Estate Website, SEO, Lead Generation and CRM Services',
      serviceType: 'Real estate digital marketing and web development',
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
        { '@type': 'ListItem', position: 3, name: 'Real Estate', item: URL },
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

export default function RealEstatePage() {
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
            REAL ESTATE WEB, ADS &amp; CRM • INDIA &amp; NRI MARKETS
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">
            Websites, Lead Generation and CRM Systems for Real Estate Builders and Brokers
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8">
            <p>
              A property enquiry is only useful if someone calls, the buyer visits and you know where
              they came from. We build the pages, run the ads and set up the routing that connects
              those steps.
            </p>
            <p>
              Siyara Innovations is a real estate website development agency in India, based in
              Jaipur, working with builders, project heads and brokers who sell to buyers here and to
              NRIs in the UAE, UK and US.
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

      {/* 2. Leaks */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Where real estate enquiries leak before the site visit</h2>
        <p className={lead}>
          Before you raise the ad budget, check what happens to the enquiries you already pay for.
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {leaks.map((p) => (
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
          <h2 className={h2}>Six services built for builders and brokers</h2>
          <p className={lead}>
            Take one or combine several. Timelines start once content, approvals and account access
            are ready.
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
            More detail:{' '}
            <Link href="/services/performance-marketing-jaipur" className={inline}>performance marketing</Link>,{' '}
            <Link href="/services/ai-automation-crm" className={inline}>AI automation and CRM</Link> and{' '}
            <Link href="/services/google-business-profile-jaipur" className={inline}>Google Business Profile</Link>.
          </p>
        </div>
      </section>

      {/* 4. Pricing */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Scope and pricing in INR and USD</h2>
        <p className={lead}>
          Planning ranges for agency fees. Your written quote depends on the number of projects,
          integrations, content and deadline.
        </p>
        <div className="mt-10 overflow-x-auto border border-[#141414]">
          <table className="w-full min-w-[640px] border-collapse bg-white text-left">
            <caption className="sr-only">Real estate service pricing in INR and USD</caption>
            <thead className="bg-[#141414] text-[#F7F3EA]">
              <tr>
                {['Scope', 'Billing', 'India (INR)', 'International (USD)'].map((h) => (
                  <th key={h} scope="col" className="p-4 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pricing.map(([name, billing, inr, usd]) => (
                <tr key={name} className="border-t border-[#C7C7C7]">
                  <th scope="row" className="p-4 font-semibold">{name}</th>
                  <td className="p-4 whitespace-nowrap">{billing}</td>
                  <td className="p-4 whitespace-nowrap">{inr}</td>
                  <td className="p-4 whitespace-nowrap">{usd}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-6">
          GST is added where it applies. Ad spend is not included: you pay Google and Meta directly.
          Domains, hosting, WhatsApp message charges, call tracking and other third-party fees are
          billed separately. See <Link href="/pricing" className={inline}>general pricing</Link>.
        </p>
      </section>

      {/* 5. Workflow */}
      <section className="bg-[#141414] text-[#F7F3EA]">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>Five steps from project brief to launch</h2>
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
        <p className={lead}>
          RERA-ready real estate landing pages leave the right places for your disclosures. Your
          legal team confirms the wording and compliance before launch.
        </p>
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
        <h2 className={h2}>Questions builders and brokers ask us</h2>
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
          <h2 className={h2}>Planning a launch? Start before the hoardings go up</h2>
          <p className="mt-4 max-w-2xl leading-7">
            Send us the project location, unit types, launch date and how your team handles leads
            today. We will tell you what to fix first.
          </p>
          <Actions />
          <nav aria-label="Related pages" className="mt-12 border-t border-[#B08D57] pt-6">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm underline underline-offset-4">
              <li><Link href="/industries" className={focus}>All industries</Link></li>
              <li><Link href="/pricing" className={focus}>Pricing</Link></li>
              <li><Link href="/free-audit" className={focus}>Request a free site audit</Link></li>
              <li><Link href="/contact" className={focus}>Contact Siyara</Link></li>
            </ul>
          </nav>
        </div>
      </section>
    </div>
  );
}
