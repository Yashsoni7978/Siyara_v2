import Link from 'next/link';

const URL = 'https://www.siyaradigitals.com/services/ai-automation-crm';
const WHATSAPP =
  'https://wa.me/919587269209?text=Hi%20Siyara%20team%2C%20I%20want%20to%20discuss%20a%20custom%20CRM%20or%20workflow%20automation.';
const DESCRIPTION =
  'Custom PostgreSQL CRMs, WhatsApp Business lead routing, and practical AI workflow automation built in Jaipur for Indian and global sales teams.';

export const metadata = {
  title: 'AI Automation & Custom CRM India',
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'AI Automation & Custom CRM India | Siyara Innovations',
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    images: [
      {
        url: '/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'AI Automation and Custom CRM Development India - Siyara Innovations',
      },
    ],
  },
};

const trust = [
  'PostgreSQL & Prisma CRMs',
  'WhatsApp & Webhook Routing',
  'Zero Per-Seat SaaS Lock-In',
  '100% Code & Data Ownership',
];

const pains = [
  {
    title: 'Leads arrive in too many places',
    body: 'Website forms go to email, Meta leads sit in a download, referrals come on WhatsApp and someone keeps a private spreadsheet. The same person gets two calls, or none, and nobody can say which list is correct.',
  },
  {
    title: 'Follow-up depends on memory',
    body: 'A salesperson promises to call on Thursday and writes it nowhere. A quote goes out and is never chased. When that person is on leave or resigns, the history and the next step leave with them.',
  },
  {
    title: 'The subscription does not fit',
    body: 'You pay for every seat and for features nobody opens. The stage you need sits in a higher plan or a workaround, so the team goes back to Excel and the CRM becomes a second job.',
  },
];

const services = [
  {
    name: 'Inbound lead webhook automation',
    time: '5 - 10 days',
    body: 'Website forms and Meta lead ads flow into one sheet or CRM, with source, duplicate checks and an alert to the right person. WhatsApp Business API lead routing uses approved templates and recorded consent.',
    ask: 'Send us: your forms, ad account access and assignment rules.',
  },
  {
    name: 'Sales follow-up and quote automation',
    time: '1 - 2 weeks',
    body: 'Reminders for untouched leads, scheduled follow-ups, quote drafts from your price list and manager alerts. A person approves anything that carries a price or a commitment.',
    ask: 'Send us: sales stages, price list and a sample quote.',
  },
  {
    name: 'Practical AI workflow steps',
    time: '1 - 2 weeks',
    body: 'As an AI workflow automation agency in Jaipur, we use AI where the input is messy: summarising enquiries, sorting messages, pulling fields from documents and drafting replies for review.',
    ask: 'Send us: real sample messages or files with private details removed.',
  },
  {
    name: 'Custom PostgreSQL CRM and operations portal',
    time: '3 - 6 weeks',
    body: 'A Next.js PostgreSQL CRM with your stages, roles, quotes, tasks, visit or job tracking and reports. Custom CRM development in India that starts with the screens your team uses daily.',
    ask: 'Send us: current spreadsheets, user list and the reports you need.',
  },
];

const pricing = [
  ['Lead Capture & WhatsApp Webhook Setup', '5 - 10 days', '₹25,000 - ₹65,000', '$450 - $1,200'],
  ['Workflow & AI Automation Sprint', '1 - 2 weeks', '₹30,000 - ₹85,000', '$550 - $1,600'],
  ['Custom PostgreSQL CRM / Operations Portal', '3 - 6 weeks', '₹90,000 - ₹3,50,000', '$1,600 - $6,000'],
  ['Monthly Automation & CRM Maintenance', 'Monthly', '₹20,000 - ₹50,000/mo', '$400 - $950/mo'],
];

const steps = [
  ['Map the Current Process', 'We follow one lead from first message to payment and note every manual copy and delay.'],
  ['Agree Scope & Data', 'You approve fields, roles, integrations, price and what stays manual in the first release.'],
  ['Build on Test Data', 'We build on staging with sample records, so no real customer is messaged by mistake.'],
  ['Test Failures & Train', 'We break connections on purpose, check alerts and walk your team through daily use.'],
  ['Launch & Hand Over', 'We import records, switch on live sources and give you code, access and notes.'],
];

const checklist = [
  ['Database in your account', 'PostgreSQL with schema and migrations, plus a way to export your records.'],
  ['Source code', 'A GitHub repository you control, with no secrets committed.'],
  ['Roles and access', 'Each user sees what their job needs, and leavers can be removed quickly.'],
  ['Failure alerts and logs', 'Failed webhooks and messages are recorded and someone is told.'],
  ['Backups', 'A backup schedule and a restore that has been tried once before launch.'],
  ['Working notes', 'Which services are connected, who bills them and what to do when one stops.'],
];

const goodFit = [
  'Sales teams losing track of leads across forms, chats and spreadsheets.',
  'Businesses whose process does not fit a standard CRM without workarounds.',
  'Operations teams that repeat the same copy and paste work every day.',
  'Owners who can name one person to own the system and its data.',
];

const badFit = [
  'A small team that is happy on a free or low-cost CRM plan.',
  'Bulk messaging to bought or scraped phone numbers.',
  'AI that replies, quotes or decides with nobody checking important cases.',
  'A process that changes daily and has not been agreed inside the team.',
];

const faqs = [
  [
    'When should a business build a custom CRM instead of paying per seat for Zoho or HubSpot?',
    'Build when seat costs keep rising, your process needs workarounds or you need it tied to your own product or operations. Stay with Zoho or HubSpot if a standard plan already fits. Compare two or three years of subscription against the build, hosting and maintenance before deciding.',
  ],
  [
    'How does automated WhatsApp lead routing work without getting our number banned?',
    'We use the official WhatsApp Business Platform, message only people who opted in, use approved templates where required, offer a way to stop and hand over to a person. This follows the rules and lowers risk. No one can promise a number will never be limited, because Meta watches quality and complaints.',
  ],
  [
    'What practical AI tasks actually save time for a sales or operations team?',
    'Summarising long enquiries, tagging leads by need, extracting details from documents, drafting follow-ups and searching your own notes. These work best when a person checks the output. Fixed rules are cheaper and more reliable for assignment and reminders, so we use AI only where rules fall short.',
  ],
  [
    'Can you connect our website forms, Meta lead ads, and existing spreadsheets into one pipeline?',
    'Yes, in most cases. Forms and Meta lead ads can post to one database through webhooks, and existing sheets can be cleaned and imported. We agree how duplicates are matched first. Tools without an API or export may need a manual step.',
  ],
  [
    'Who owns the PostgreSQL database, customer records, and source code?',
    'You do. Customer records are yours throughout, and the code is yours once the agreed fee is paid. We can build inside your accounts from the start. Third-party platforms and open-source libraries keep their own terms.',
  ],
  [
    'What happens if a webhook or third-party API fails after launch?',
    'The system should log the failure, retry where it is safe and alert a named person, so the lead can be followed up by hand. Outages at Meta, an AI provider or a host are outside our control. Ongoing fixes are covered by the maintenance plan if you take it.',
  ],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'Custom CRM Development and AI Workflow Automation',
      serviceType: 'CRM development and business process automation',
      description: DESCRIPTION,
      url: URL,
      provider: { '@type': 'Organization', name: 'Siyara Innovations', url: 'https://www.siyaradigitals.com' },
      areaServed: ['Jaipur', 'India', 'Worldwide'],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.siyaradigitals.com' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.siyaradigitals.com/services' },
        { '@type': 'ListItem', position: 3, name: 'AI Automation & CRM', item: URL },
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
        Discuss your workflow on WhatsApp
      </a>
      <Link href="/contact" className={secondary}>
        Send us your brief
      </Link>
    </div>
  );
}

export default function AiAutomationCrmPage() {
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
            CUSTOM CRM &amp; PRACTICAL AI AUTOMATION • JAIPUR &amp; INDIA
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">
            Custom CRM Development and Practical AI Workflow Automation
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8">
            <p>
              Most sales problems we are asked to automate are simple to describe. A lead came in,
              nobody owned it and the follow-up was forgotten. We build the system that records it,
              assigns it and keeps asking until someone acts.
            </p>
            <p>
              Siyara Innovations is based in Jaipur and builds CRMs and automation for sales and
              operations teams in India and abroad. AI is used where it saves real time, not on every
              screen.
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
        <h2 className={h2}>Where sales and operations work breaks down</h2>
        <p className={lead}>Fix the process first. Software then keeps people to it.</p>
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
          <p className={lead}>Start small with lead capture, or replace the spreadsheet altogether.</p>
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
            <Link href="/services/app-development-jaipur" className={inline}>app development in Jaipur</Link>,{' '}
            <Link href="/nextjs-development-agency-india" className={inline}>Next.js development</Link>,{' '}
            <Link href="/industries/real-estate" className={inline}>real estate CRM</Link> and{' '}
            <Link href="/industries/saas-b2b" className={inline}>SaaS and B2B</Link>.
          </p>
        </div>
      </section>

      {/* 4. Pricing */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>CRM and automation pricing in INR and USD</h2>
        <p className={lead}>
          Planning ranges. Integrations, user roles, data cleanup and testing decide the quote.
        </p>
        <div className="mt-10 overflow-x-auto border border-[#141414]">
          <table className="w-full min-w-[640px] border-collapse bg-white text-left">
            <caption className="sr-only">CRM and automation pricing in INR and USD</caption>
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
          GST is added where it applies. You pay WhatsApp Business Platform message fees, OpenAI or
          other LLM API usage, and hosting and database bills directly. See{' '}
          <Link href="/pricing" className={inline}>all pricing</Link>.
        </p>
      </section>

      {/* 5. Workflow */}
      <section className="bg-[#141414] text-[#F7F3EA]">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>Five steps from messy process to working system</h2>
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
        <h2 className={h2}>CRM and automation questions, answered plainly</h2>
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
          <h2 className={h2}>Show us the spreadsheet your team works from</h2>
          <p className="mt-4 max-w-2xl leading-7">
            Remove private customer details, then tell us who uses it and where leads get lost. We
            will say whether a small automation or a full CRM makes more sense.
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
