import Link from 'next/link';

const URL = 'https://www.siyaradigitals.com/services/app-development-jaipur';
const WHATSAPP =
  'https://wa.me/919587269209?text=Hi%20Siyara%20team%2C%20I%20want%20to%20discuss%20a%20web%20or%20mobile%20app.';
const DESCRIPTION =
  'Custom web apps, SaaS MVPs, internal business portals, and React Native mobile apps built in Jaipur with Next.js, PostgreSQL, and full code ownership.';

export const metadata = {
  title: 'Web & Mobile App Development Jaipur',
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Web & Mobile App Development Jaipur | Siyara Innovations',
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    images: [
      {
        url: '/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Web and Mobile App Development in Jaipur - Siyara Innovations',
      },
    ],
  },
};

const trust = [
  'Next.js & React Native',
  'PostgreSQL & Prisma Schemas',
  'Role-Based Auth & APIs',
  '100% GitHub & Cloud Ownership',
];

const pains = [
  {
    title: 'The first version tries to do everything',
    body: 'Every idea goes into release one. The budget stretches, the date slips and no real user touches the product for months. When they do, half the features turn out to be unnecessary.',
  },
  {
    title: 'The business runs on spreadsheets',
    body: 'Orders, stock, staff tasks and payments live in separate files. People overwrite each other, totals disagree and the owner waits for someone to prepare a report before deciding anything.',
  },
  {
    title: 'Nobody else can maintain the code',
    body: 'The old developer holds the server password, there are no setup notes and the database has grown without a plan. A small change becomes a long investigation and switching teams feels impossible.',
  },
];

const services = [
  {
    name: 'Internal business portals and admin tools',
    time: '3 - 5 weeks',
    body: 'Internal business portal development for orders, staff tasks, approvals, inventory or reports, with role-based access so each person sees what their job needs.',
    ask: 'Send us: current spreadsheets, user roles and the reports you need.',
  },
  {
    name: 'Custom web apps and SaaS MVPs',
    time: '4 - 8 weeks',
    body: 'A Next.js PostgreSQL SaaS MVP with login, the core workflow, an admin view and billing if needed. As an app development company in Jaipur, we keep release one small enough to test.',
    ask: 'Send us: who the users are and the main job they must finish.',
  },
  {
    name: 'React Native mobile apps and PWAs',
    time: '6 - 10 weeks',
    body: 'React Native mobile app development for Android and iOS from one codebase, or a PWA when a browser-based app is enough. Camera, location and notifications are planned early.',
    ask: 'Send us: target devices, key screens and offline needs.',
  },
  {
    name: 'API, WhatsApp and payment integration sprints',
    time: '1 - 2 weeks',
    body: 'API and WhatsApp webhook integration, payment gateways and CRM connections, with validation, retries where safe and logs when something fails.',
    ask: 'Send us: API documents, sandbox access and account owners.',
  },
];

const pricing = [
  ['Internal Business Portal / Admin Tool', '3 - 5 weeks', '₹90,000 - ₹2,50,000', '$1,600 - $4,500'],
  ['Custom Web App / SaaS MVP', '4 - 8 weeks', '₹1,50,000 - ₹5,00,000', '$2,800 - $9,000'],
  ['Cross-Platform Mobile App (React Native / PWA)', '6 - 10 weeks', '₹1,80,000 - ₹5,50,000', '$3,200 - $10,000'],
  ['API, WhatsApp & Payment Integration Sprint', '1 - 2 weeks', '₹30,000 - ₹85,000', '$550 - $1,600'],
];

const steps = [
  ['Problem & Users', 'We define who uses the product, what they must finish and how you will judge the first release.'],
  ['Scope & Schema', 'You approve features, exclusions, database structure, integrations, price and timeline.'],
  ['Build in Slices', 'Working pieces appear on staging so you can correct direction early.'],
  ['Test Roles & Failures', 'We check permissions, bad input, failed payments or APIs and real devices.'],
  ['Release & Handover', 'We deploy, help with store submission where needed and hand over code and notes.'],
];

const checklist = [
  ['GitHub repository', 'Source code and history under your control, with no secrets committed.'],
  ['Database and migrations', 'PostgreSQL in your account, with a versioned schema and an export route.'],
  ['Cloud accounts', 'Hosting, storage and domains billed to you, with access you can revoke.'],
  ['Store accounts', 'Apple and Google developer accounts registered to your business.'],
  ['Backups and error logs', 'A backup routine and a place to see what failed and when.'],
  ['Setup notes', 'How to run, deploy and configure the product for the next developer.'],
];

const goodFit = [
  'Founders with a defined problem and early users to test with.',
  'Jaipur and Indian businesses replacing manual operations.',
  'Teams with one decision maker who can review work weekly.',
  'Owners who want code, data and accounts in their name.',
];

const badFit = [
  'A simple brochure website with no logins or workflow.',
  'A copy of a large marketplace or social app on a starter budget.',
  'Projects where scope cannot be agreed in writing.',
  'Anyone who needs guaranteed app store approval or user growth.',
];

const faqs = [
  [
    'Should we build a web app, a PWA, or a React Native mobile app?',
    'Build a web app for desktop work and easy access by link. Add PWA features if people want it on their home screen. Choose React Native when you need app store presence, reliable notifications or deeper use of the phone. Start with the cheapest option that fits how users behave.',
  ],
  [
    'Who owns the GitHub repository, PostgreSQL database, and cloud accounts?',
    'You do, once the agreed fee is paid. Your data is yours throughout. We can build inside your accounts from the start, and third-party libraries and services keep their own terms.',
  ],
  [
    'How long does it take to launch a usable SaaS MVP or internal portal?',
    'An internal portal usually takes 3 - 5 weeks and a SaaS MVP 4 - 8 weeks. Mobile apps take 6 - 10 weeks. These assume a clear scope and timely feedback. Store review and third-party approvals can add time.',
  ],
  [
    'Can you integrate WhatsApp Business webhooks, Razorpay/Stripe, and existing CRMs?',
    'Yes, where the provider allows it and your account is approved. WhatsApp automation needs the Business Platform and customer consent. Stripe is invite-only for new Indian business accounts. A CRM needs an API, webhook or export we can use.',
  ],
  [
    'How do Apple App Store and Google Play Store submissions work?',
    'You register developer accounts in your business name and pay the store fees. We prepare the build and listing details and submit with you. Apple and Google review each app and may ask for changes or reject it. Some new Google accounts must complete a testing period first.',
  ],
  [
    'What post-launch support and bug-fix warranty do you include?',
    'Defects against the agreed scope are fixed at no extra charge for 14 days after launch. New features are quoted separately. Ongoing maintenance can be arranged monthly, with hours and response time written into the agreement.',
  ],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'Web App, SaaS and Mobile App Development in Jaipur',
      serviceType: 'Web and mobile application development',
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
        { '@type': 'ListItem', position: 3, name: 'App Development Jaipur', item: URL },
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
        Discuss your app on WhatsApp
      </a>
      <Link href="/contact" className={secondary}>
        Send us your brief
      </Link>
    </div>
  );
}

export default function AppDevelopmentJaipurPage() {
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
            WEB APPS, SAAS &amp; MOBILE ENGINEERING • JAIPUR &amp; INDIA
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">
            Web App, SaaS and Mobile App Development in Jaipur
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8">
            <p>
              An app is worth building when it saves real work or lets customers do something they
              could not before. We help you find the smallest version that proves that.
            </p>
            <p>
              Siyara Innovations offers custom web app development in Jaipur for startups and
              businesses across India, from internal portals to SaaS products and mobile apps.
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
        <h2 className={h2}>Problems we are usually asked to fix</h2>
        <p className={lead}>Most app projects start with one of these.</p>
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
          <h2 className={h2}>What we build</h2>
          <p className={lead}>Web first where it fits, mobile where the phone matters.</p>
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
        <h2 className={h2}>App development pricing</h2>
        <p className={lead}>Planning ranges. Screens, roles and integrations decide your quote.</p>
        <div className="mt-10 overflow-x-auto border border-[#141414]">
          <table className="w-full min-w-[680px] border-collapse bg-white text-left">
            <caption className="sr-only">App development pricing in INR and USD</caption>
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
          GST is added where applicable. Cloud hosting, PostgreSQL database, Apple and Google
          developer accounts and paid APIs are billed directly to your accounts. See{' '}
          <Link href="/pricing" className={inline}>all pricing</Link>.
        </p>
      </section>

      {/* 5. Workflow */}
      <section className="bg-[#141414] text-[#F7F3EA]">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>From problem to release</h2>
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

      {/* 6. Ownership */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>What you own at handover</h2>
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
        <h2 className={h2}>App development questions</h2>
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
          <h2 className={h2}>Describe the one job your app must do well</h2>
          <p className="mt-4 max-w-2xl leading-7">
            Tell us who will use it, how they manage today and your target date. We will suggest a
            sensible first release.
          </p>
          <Actions />
          <nav aria-label="Related pages" className="mt-12 border-t border-[#B08D57] pt-6">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm underline underline-offset-4">
              <li><Link href="/services/ai-automation-crm" className={focus}>AI automation and CRM</Link></li>
              <li><Link href="/nextjs-development-agency-india" className={focus}>Next.js development</Link></li>
              <li><Link href="/industries/saas-b2b" className={focus}>SaaS and B2B</Link></li>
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
