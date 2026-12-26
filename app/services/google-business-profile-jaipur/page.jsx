import Link from 'next/link';

const URL = 'https://www.siyaradigitals.com/services/google-business-profile-jaipur';
const WHATSAPP =
  'https://wa.me/919587269209?text=Hi%20Siyara%20team%2C%20I%20want%20help%20with%20our%20Google%20Business%20Profile%20in%20Jaipur.';
const DESCRIPTION =
  'Google Business Profile optimization, local SEO, review workflows, and Map Pack visibility for clinics, showrooms, and service businesses in Jaipur.';

export const metadata = {
  title: 'Google Business Profile SEO Jaipur',
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Google Business Profile SEO Jaipur | Siyara Innovations',
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    images: [
      {
        url: '/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Google Business Profile and Local SEO in Jaipur - Siyara Innovations',
      },
    ],
  },
};

const trust = [
  'Primary & Secondary Category Audit',
  'Direct Profile Ownership Stays Yours',
  'Real Photo & Review Workflows',
  'Call & Direction Click Tracking',
];

const pains = [
  {
    title: 'The wrong category is doing the talking',
    body: 'A dental clinic listed only as a clinic, or a showroom listed as a manufacturer, can be missed for the searches that matter. Categories are one of the clearest signals you control, and many profiles were set up once in a hurry.',
  },
  {
    title: 'The details disagree',
    body: 'An old phone number on a directory, a former address on Facebook and different timings on your website leave customers unsure. They call a dead number or arrive to a closed door, and Google has conflicting facts about you.',
  },
  {
    title: 'The profile looks abandoned',
    body: 'The photos are years old, reviews sit unanswered and holiday hours are never updated. A customer comparing three nearby options will often pick the one that looks open and looked after.',
  },
];

const services = [
  {
    name: 'GBP audit, category and profile overhaul',
    time: '5 - 7 days',
    body: 'Google Business Profile optimization in Jaipur starts with categories, services, hours, service area, description, photos and links. We compare nearby competitors and change what is wrong or missing, without stuffing keywords into your business name.',
    ask: 'Send us: manager access, current photos, services and correct hours.',
  },
  {
    name: 'Multi-location setup and local citations',
    time: '1 - 2 weeks',
    body: 'Multi-location local SEO needs one accurate profile and one useful page for each real branch. We clean up name, address and phone details across relevant directories and flag duplicates.',
    ask: 'Send us: every branch address, phone number and existing listing.',
  },
  {
    name: 'Suspension recovery and reinstatement',
    time: '1 - 3 weeks',
    body: 'For GBP suspension recovery in India, we check the likely policy problem, correct it, gather proof and prepare the appeal. Google makes the decision and its review time can vary.',
    ask: 'Send us: Google emails, business proof, signage photos and past edits.',
  },
  {
    name: 'Monthly local SEO and review workflow',
    time: 'Monthly',
    body: 'As a local SEO agency in Jaipur, we keep the profile current, publish updates, set up local citations and a review workflow, draft replies and improve the website pages your profile points to.',
    ask: 'Send us: new photos, offers and one person to approve replies.',
  },
];

const pricing = [
  ['GBP Audit, Category & Profile Overhaul', '5 - 7 days', '₹12,000 - ₹25,000', '$250 - $500'],
  ['Multi-Location GBP Setup & Local Citations', '1 - 2 weeks', '₹25,000 - ₹60,000', '$450 - $1,100'],
  ['GBP Suspension Recovery & Reinstatement', '1 - 3 weeks', '₹15,000 - ₹35,000', '$300 - $650'],
  ['Monthly Local SEO & Map Pack Retainer', 'Monthly', '₹15,000 - ₹35,000/mo', '$300 - $650/mo'],
];

const steps = [
  ['Access & Baseline', 'You add us as a manager. We record current categories, reviews, calls, direction requests and visibility across areas.'],
  ['Audit & Plan', 'You get a list of problems in order of importance and a written quote.'],
  ['Fix the Profile', 'We correct facts and categories with your approval, in a controlled order, and note each change.'],
  ['Build Proof', 'Real photos, a simple review request routine, citations and clearer website pages.'],
  ['Report & Adjust', 'You see calls, direction clicks, website clicks and search terms, with what we will do next.'],
];

const reviewRules = [
  ['Ask every real customer', 'Share your review link after a visit or completed job. Do not pick only the happy ones.'],
  ['No payments or gifts', 'Discounts or rewards in exchange for reviews break Google\'s rules.'],
  ['Reply like a person', 'Thank people, answer complaints calmly and keep private details out of replies.'],
  ['Use real photos', 'Your premises, team and work, taken with permission. Not stock images.'],
  ['Report, do not retaliate', 'Flag reviews that break policy. Google decides whether they are removed.'],
  ['Keep a record', 'Note when customers were asked, so the routine survives staff changes.'],
];

const goodFit = [
  'Clinics, showrooms and service businesses that serve customers in Jaipur and Rajasthan.',
  'Brands with several genuine branches and messy listings.',
  'Owners whose profile is suspended, unverified or controlled by a former vendor.',
  'Teams willing to ask customers for honest reviews and share real photos.',
];

const badFit = [
  'Anyone who wants a guaranteed number one Map Pack position.',
  'Requests to buy, write or filter reviews.',
  'Fake addresses or virtual offices used to appear in more areas.',
  'Businesses that do not meet Google\'s eligibility rules for a profile.',
];

const faqs = [
  [
    'Why does our business show up in one part of Jaipur on Google Maps but disappear 5 km away?',
    'Google Maps ranking in Jaipur depends mainly on relevance, distance and prominence. The further a searcher is from your location, the harder you are to show ahead of closer businesses. Better categories, reviews and website content can widen your reach, but they cannot remove distance.',
  ],
  [
    'Do you buy or post fake Google reviews to boost our rating?',
    'No. We do not buy, write or post fake reviews, or screen out unhappy customers. It breaks Google\'s policies and can lead to removed reviews or restrictions on your profile. We help you ask real customers consistently and reply well.',
  ],
  [
    'Can you help recover a suspended or unverified Google Business Profile?',
    'Yes, we can help you fix the likely cause, prepare evidence and submit the appeal or verification. We cannot guarantee reinstatement, because Google decides. Avoid creating a second profile while the first is suspended.',
  ],
  [
    'Do we keep primary owner access to our Google Business Profile?',
    'Yes. You stay the primary owner and add us as a manager. You can remove our access at any time. If a former agency holds ownership, we help you request it through Google.',
  ],
  [
    'How long does local SEO take to show more calls and direction requests?',
    'Fixing wrong details can help quickly, but a fair view usually takes about 2 to 3 months, and competitive categories can take longer. Results vary with location, competition, reviews and season, so we compare against your own starting numbers.',
  ],
  [
    'Do we still need a website if most of our leads come from Google Maps?',
    'Usually yes. A website explains services, prices and proof in more detail, supports your profile and gives you a place you control. If a profile is ever suspended, it also means customers can still find and contact you.',
  ],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'Google Business Profile Management and Local SEO in Jaipur',
      serviceType: 'Local SEO',
      description: DESCRIPTION,
      url: URL,
      provider: { '@type': 'Organization', name: 'Siyara Innovations', url: 'https://www.siyaradigitals.com' },
      areaServed: ['Jaipur', 'Rajasthan'],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.siyaradigitals.com' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.siyaradigitals.com/services' },
        { '@type': 'ListItem', position: 3, name: 'Google Business Profile Jaipur', item: URL },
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
        Discuss your profile on WhatsApp
      </a>
      <Link href="/contact" className={secondary}>
        Send us your brief
      </Link>
    </div>
  );
}

export default function GoogleBusinessProfileJaipurPage() {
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
            GOOGLE BUSINESS PROFILE &amp; LOCAL SEO • JAIPUR &amp; RAJASTHAN
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">
            Google Business Profile Management and Local SEO in Jaipur
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8">
            <p>
              When someone nearby searches for what you do, your Google profile is often the first
              thing they see. We make sure it is accurate, in the right categories, backed by real
              photos and reviews, and easy to act on.
            </p>
            <p>
              Siyara Innovations works from Jaipur with clinics, showrooms and service businesses
              across the city and Rajasthan. The profile stays in your name.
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
        <h2 className={h2}>Why good businesses get passed over on Google Maps</h2>
        <p className={lead}>Start with what a customer sees. These problems are common and fixable.</p>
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
          <h2 className={h2}>What we do for your profile</h2>
          <p className={lead}>A one-time fix, a recovery case or ongoing monthly work.</p>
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
            <Link href="/services/performance-marketing-jaipur" className={inline}>Google and Meta ads</Link>,{' '}
            <Link href="/industries/real-estate" className={inline}>real estate</Link>,{' '}
            <Link href="/industries/hotels-resorts" className={inline}>hotels and resorts</Link> and{' '}
            <Link href="/industries/jewellery-gemstones" className={inline}>jewellery and gemstones</Link>.
          </p>
        </div>
      </section>

      {/* 4. Pricing */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Local SEO pricing in INR and USD</h2>
        <p className={lead}>
          The quote depends on the number of locations, the state of your listings and competition.
        </p>
        <div className="mt-10 overflow-x-auto border border-[#141414]">
          <table className="w-full min-w-[640px] border-collapse bg-white text-left">
            <caption className="sr-only">Google Business Profile and local SEO pricing</caption>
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
          GST is added where applicable. Paid directory listings and photography are billed
          separately. We never promise a number one Map Pack position and never buy fake reviews.
          See <Link href="/pricing" className={inline}>all pricing</Link>.
        </p>
      </section>

      {/* 5. Workflow */}
      <section className="bg-[#141414] text-[#F7F3EA]">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>How the work runs</h2>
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

      {/* 6. Review rules */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Our rules for photos and reviews</h2>
        <ul className="mt-10 grid gap-x-10 md:grid-cols-2">
          {reviewRules.map(([title, body]) => (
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
        <h2 className={h2}>Google Maps and local SEO questions</h2>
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
          <h2 className={h2}>Send us your Google Maps link</h2>
          <p className="mt-4 max-w-2xl leading-7">
            Tell us your main services, the areas customers come from and what seems wrong. We will
            tell you what to fix first.
          </p>
          <Actions />
          <nav aria-label="Related pages" className="mt-12 border-t border-[#B08D57] pt-6">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm underline underline-offset-4">
              <li><Link href="/free-audit" className={focus}>Request a free site audit</Link></li>
              <li><Link href="/pricing" className={focus}>Pricing</Link></li>
              <li><Link href="/case-studies" className={focus}>Case studies</Link></li>
              <li><Link href="/contact" className={focus}>Contact Siyara</Link></li>
            </ul>
          </nav>
        </div>
      </section>
    </div>
  );
}
