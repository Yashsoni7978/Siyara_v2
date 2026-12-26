import Link from 'next/link';

const URL = 'https://www.siyaradigitals.com/services/performance-marketing-jaipur';
const WHATSAPP =
  'https://wa.me/919587269209?text=Hi%20Siyara%20team%2C%20I%20want%20to%20discuss%20Google%20or%20Meta%20ads%20for%20my%20business.';
const DESCRIPTION =
  'Performance marketing, Google Search Ads, and Meta Lead Ads in Jaipur with dedicated landing pages, call tracking, and direct ad-account ownership.';

export const metadata = {
  title: 'Google & Meta Ads Agency in Jaipur',
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Google & Meta Ads Agency in Jaipur | Siyara Innovations',
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    images: [
      {
        url: '/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Google and Meta Ads Agency in Jaipur - Siyara Innovations',
      },
    ],
  },
};

const trust = [
  'Direct Ad-Account Ownership',
  'Dedicated Fast Landing Pages',
  'GA4, Pixel & Call Tracking',
  'Weekly Plain-English Reports',
];

const leaks = [
  {
    title: 'Every ad lands on the homepage',
    body: 'Someone searches for one service and arrives on a page about everything. They have to hunt for the offer, the area you serve and a way to contact you. Many go back and tap the next result, after you paid for the visit.',
  },
  {
    title: 'Nobody knows which ad worked',
    body: 'The phone rings and WhatsApp buzzes, but no source is recorded. The monthly report shows impressions and clicks. You cannot tell which keyword or creative brought a paying customer, so budget decisions become guesses.',
  },
  {
    title: 'Leads arrive and nobody replies',
    body: 'Meta lead forms sit in a download file until someone remembers them. By evening the person has forgotten filling the form or bought elsewhere. The ad gets blamed for a follow-up problem.',
  },
];

const services = [
  {
    name: 'Google Search and call ads',
    time: 'Monthly management',
    body: 'As a Google Ads agency in Jaipur, we target people already searching for what you sell. We set keywords, locations, schedules and negative terms, and check real search queries to cut wasted spend.',
    ask: 'Send us: priority services, service areas, budget and business hours.',
  },
  {
    name: 'Meta lead ads on Instagram and Facebook',
    time: 'Monthly management',
    body: 'A Meta lead ads agency in Jaipur has to earn attention from people who were not searching. We test offers, creative and audiences, and add qualifying questions so sales gets more context than a name.',
    ask: 'Send us: offer, photos or videos, page access and past results.',
  },
  {
    name: 'Landing page and conversion tracking',
    time: '7 - 10 days',
    body: 'One fast page per offer, with matching headline, proof, form, call button and WhatsApp button. Conversion events are set up and tested before the first rupee of ad spend.',
    ask: 'Send us: copy points, brand files, real customer proof and domain access.',
  },
  {
    name: 'WhatsApp and CRM lead routing',
    time: 'Scoped separately',
    body: 'New form leads are sent to your CRM or sheet and the right person is alerted. Automated WhatsApp messages use the WhatsApp Business Platform, approved templates and customer consent.',
    ask: 'Send us: your CRM or lead sheet and who handles which enquiries.',
  },
];

const pricing = [
  ['Campaign Setup + Dedicated Landing Page', '7 - 10 days', '₹20,000 - ₹45,000', '$400 - $850'],
  ['Google Search & Call Ads Management', 'Monthly', '₹20,000 - ₹50,000/mo', '$400 - $950/mo'],
  ['Meta (Instagram & Facebook) Lead Ads', 'Monthly', '₹20,000 - ₹50,000/mo', '$400 - $950/mo'],
  ['Combined Google + Meta + Landing Page Retainer', 'Monthly', '₹35,000 - ₹75,000/mo', '$650 - $1,500/mo'],
];

const steps = [
  ['Offer & Numbers', 'We ask what you sell, what a customer is worth, which areas you serve and who answers enquiries.'],
  ['Written Plan & Quote', 'You get the channels, management fee, suggested ad budget, what we will measure and what is excluded.'],
  ['Page & Tracking Build', 'We build the landing page and set up GA4, Meta Pixel, call and WhatsApp click events.'],
  ['Launch & Watch', 'Campaigns go live with a controlled budget. We check search terms, form quality and delivery early.'],
  ['Weekly Report & Changes', 'You see spend, enquiries and cost per enquiry in plain English, with what we will change next.'],
];

const reportItems = [
  ['Spend by campaign', 'What Google and Meta charged, matched to the accounts you can open yourself.'],
  ['Enquiries by source', 'Forms, call taps and WhatsApp clicks, shown separately because they are not equal.'],
  ['Lead quality', 'How many your team marked as relevant, visited or bought. This needs your team to update status.'],
  ['Wasted spend', 'Search terms, placements or audiences we stopped paying for.'],
  ['Next actions', 'What changes this week and why, in a few lines.'],
  ['Honest gaps', 'Anything tracking cannot see, such as a customer who saves your number and calls later.'],
];

const goodFit = [
  'Jaipur and Indian businesses with a clear offer and a defined service area.',
  'Teams that call or message new leads quickly.',
  'Owners who want to see their own ad accounts and spend.',
  'Businesses ready to test for a few months and adjust from evidence.',
];

const badFit = [
  'Anyone who needs guaranteed sales, lead counts or ROAS.',
  'A budget that only covers the management fee and leaves little for ads.',
  'Offers that break Google or Meta advertising policies.',
  'Teams with nobody assigned to answer enquiries.',
];

const faqs = [
  [
    'Do we pay Google and Meta directly for ad spend?',
    'Yes. Ad spend is billed by Google and Meta to your own payment method, inside accounts you own. Our management fee is invoiced separately and ad spend is never bundled into it. If we stop working together, the accounts and campaign history stay with you.',
  ],
  [
    'What is a realistic minimum monthly ad budget in Jaipur?',
    'As a planning figure, start with about ₹20,000 - ₹30,000 a month per platform, on top of management. Competitive categories such as real estate, education or healthcare can need more. With a small budget, we would rather run one platform properly than split it across two.',
  ],
  [
    'Do you build fast landing pages for our ads?',
    'Yes. We build a dedicated page for the offer, written for mobile first, with a form, call button and WhatsApp button. Setup with a campaign usually takes 7 - 10 days once we have content and access.',
  ],
  [
    'How are calls and WhatsApp clicks tracked?',
    'Taps on call and WhatsApp buttons are recorded as events in GA4 and, where relevant, sent to Google Ads and Meta. A tap is not a completed conversation. Where call reporting is available we add call duration, and your team confirms which enquiries were real.',
  ],
  [
    'How do you filter junk leads?',
    'We tighten locations and search terms, add negative keywords, ask qualifying questions on forms and screen duplicates and spam. Your team marks lead quality and we adjust from that. No setup removes every weak lead.',
  ],
  [
    'Why do you not promise a guaranteed ROAS or lead count?',
    'Results depend on your price, offer, season, competitors and how fast your team follows up, and ad auctions change daily. We can promise the work: what we set up, what we check, what we report and what we change.',
  ],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'Performance Marketing, Google Ads and Meta Ads in Jaipur',
      serviceType: 'Performance marketing',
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
        { '@type': 'ListItem', position: 3, name: 'Performance Marketing Jaipur', item: URL },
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
        Discuss your ads on WhatsApp
      </a>
      <Link href="/contact" className={secondary}>
        Send us your brief
      </Link>
    </div>
  );
}

export default function PerformanceMarketingJaipurPage() {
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
            GOOGLE ADS &amp; META LEAD GENERATION • JAIPUR &amp; INDIA
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">
            Performance Marketing, Google Ads and Meta Ads in Jaipur
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8">
            <p>
              Ads are worth paying for when you can see what they bring back. We set up the
              campaigns, the landing page and the tracking together, so an enquiry can be traced to
              the ad that produced it wherever the tools allow.
            </p>
            <p>
              Siyara Innovations is a performance marketing agency in Jaipur working with local
              businesses and companies selling across India. Your accounts stay yours and the reports
              are written for owners, not ad specialists.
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
        <h2 className={h2}>Where ad budgets leak</h2>
        <p className={lead}>
          Raising the budget rarely fixes these. It only makes them more expensive.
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
          <h2 className={h2}>What we run for you</h2>
          <p className={lead}>Search catches existing demand. Social creates interest. Your page and follow-up decide what happens next.</p>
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
            We also work on{' '}
            <Link href="/industries/real-estate" className={inline}>real estate lead generation</Link>,{' '}
            <Link href="/industries/hotels-resorts" className={inline}>hotel and resort marketing</Link> and{' '}
            <Link href="/services/google-business-profile-jaipur" className={inline}>Google Business Profile in Jaipur</Link>.
          </p>
        </div>
      </section>

      {/* 4. Pricing */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Performance marketing fees in INR and USD</h2>
        <p className={lead}>
          These are our fees. Ad spend is extra and paid by you directly to Google and Meta.
        </p>
        <div className="mt-10 overflow-x-auto border border-[#141414]">
          <table className="w-full min-w-[640px] border-collapse bg-white text-left">
            <caption className="sr-only">Advertising setup and management fees in INR and USD</caption>
            <thead className="bg-[#141414] text-[#F7F3EA]">
              <tr>
                {['Scope', 'Timeline or billing', 'India (INR)', 'International (USD)'].map((h) => (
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
          GST is added where it applies. Ad spend is never bundled into the management fee. Hosting,
          domains, CRM, WhatsApp message and call tracking charges are billed separately. See{' '}
          <Link href="/pricing" className={inline}>all pricing</Link>.
        </p>
      </section>

      {/* 5. Workflow */}
      <section className="bg-[#141414] text-[#F7F3EA]">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>From first call to weekly reporting</h2>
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

      {/* 6. Reports */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>What your weekly plain-English report covers</h2>
        <ul className="mt-10 grid gap-x-10 md:grid-cols-2">
          {reportItems.map(([title, body]) => (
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
        <h2 className={h2}>Questions to ask before you spend on ads</h2>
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
          <h2 className={h2}>Tell us what one new customer is worth to you</h2>
          <p className="mt-4 max-w-2xl leading-7">
            Send your service, area, current ad spend and how enquiries are handled today. We will
            tell you plainly whether ads are the right next step.
          </p>
          <Actions />
          <nav aria-label="Related pages" className="mt-12 border-t border-[#B08D57] pt-6">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm underline underline-offset-4">
              <li><Link href="/free-audit" className={focus}>Request a free site audit</Link></li>
              <li><Link href="/pricing" className={focus}>Pricing</Link></li>
              <li><Link href="/contact" className={focus}>Contact Siyara</Link></li>
            </ul>
          </nav>
        </div>
      </section>
    </div>
  );
}
