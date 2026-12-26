import Link from 'next/link';

const URL = 'https://www.siyaradigitals.com/white-label-partner';
const WHATSAPP =
  'https://wa.me/919587269209?text=Hi%20Siyara%20team%2C%20I%20run%20an%20agency%20and%20want%20to%20discuss%20a%20white-label%20partnership.';
const DESCRIPTION =
  'Reliable white-label Next.js development, technical SEO, and custom web app engineering under NDA for marketing agencies and design studios.';

export const metadata = {
  title: 'White-Label Next.js & SEO Partner',
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'White-Label Next.js & SEO Partner | Siyara Innovations',
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    images: [
      {
        url: '/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'White-Label Next.js and Technical SEO Partner - Siyara Innovations',
      },
    ],
  },
};

const trust = [
  'Mutual NDA & Non-Solicitation',
  'Zero Siyara Footprints in Code',
  'Neutral Staging Links for Client QA',
  'IST Overlap with UAE, UK & US',
];

const pains = [
  {
    title: 'The freelancer goes quiet',
    body: 'You sold a launch date. Then your developer takes a full-time job or stops replying in the last week. Your account manager spends days apologising, you pay someone else to decode half-finished files, and the margin on that project is gone.',
  },
  {
    title: 'The Figma file gets butchered',
    body: 'Your designers set the spacing and type with care. The build comes back with guessed padding, the wrong font weights and a mobile layout nobody designed. Now your creative director is doing QA instead of the next pitch.',
  },
  {
    title: 'A slow site drags down the retainer',
    body: 'A WordPress site stacked with plugins loads slowly on mobile. Your ad clicks cost the same, fewer visitors stay, and your SEO report gets harder to defend. The client blames the marketing, not the build.',
  },
];

const services = [
  {
    name: 'Figma to Next.js white-label development',
    time: '10 - 18 days',
    body: 'Marketing sites built section by section from your approved design. We ask about missing mobile, hover and error states before we build them, not after. Content fields and forms are agreed in the scope.',
    ask: 'Send us: Figma access, copy, fonts and licences.',
  },
  {
    name: 'WordPress, Wix or Webflow to Next.js migration',
    time: '2 - 3 weeks',
    body: 'A white-label WordPress to Next.js migration starts with a crawl of the old site. We map every URL, keep titles and content that already rank, and set 301 redirects before the switch.',
    ask: 'Send us: CMS access and Search Console access.',
  },
  {
    name: 'Technical SEO and GEO execution',
    time: '5 - 10 days',
    body: 'As your white-label technical SEO partner, we fix indexing, canonicals, redirects, sitemaps, internal links, schema and page speed. GEO work makes facts clear and readable for AI search tools. No ranking or citation is guaranteed.',
    ask: 'Send us: your audit, or ask us to prepare one.',
  },
  {
    name: 'Custom e-commerce storefronts',
    time: '3 - 5 weeks',
    body: 'Product listing, product pages, cart and checkout with the payment gateway your client uses. We confirm tax, shipping, stock and refund rules in writing before the quote is fixed.',
    ask: 'Send us: catalogue, gateway details and store rules.',
  },
  {
    name: 'Client portals and lightweight CRMs',
    time: '3 - 6 weeks',
    body: 'PostgreSQL-backed tools for leads, bookings, documents or project status. User roles, fields and reports are listed up front so the first release stays small enough to ship and test.',
    ask: 'Send us: the current spreadsheet or process.',
  },
  {
    name: 'Paid-ads landing page sprints',
    time: '3 - 5 days',
    body: 'Fast single pages for your Google and Meta campaigns, with forms, WhatsApp buttons and the conversion events your media buyer asks for. Built to match the ad, so the message does not change after the click.',
    ask: 'Send us: ad creative, offer and tracking IDs.',
  },
];

const pricing = [
  ['Fixed-Scope Project Build', 'One website or app with a clear brief', '₹25,000 - ₹1,20,000', '$450 - $2,200'],
  ['Technical SEO & Migration Pack', 'Audit fixes or a platform move', '₹15,000 - ₹45,000', '$300 - $850'],
  ['Monthly White-Label Sprint Retainer', 'A steady queue of builds and changes', '₹40,000 - ₹90,000/mo', '$800 - $1,800/mo'],
];

const steps = [
  ['Mutual NDA & Scope Review', 'We sign first. Then you share the brief, designs and deadline. We list what is included, what is not and what is still unclear.'],
  ['Fixed Quote Within 24 Hours', 'Once the scope is complete, you get a written price, timeline and revision terms within 24 hours. New requests are quoted separately before we start them.'],
  ['Private Build on Neutral Staging', 'We build on a staging address that does not carry our name. Search engines are blocked from it. You decide when your client sees it.'],
  ['Structured QA & Revisions', 'You send feedback in one consolidated list. We mark each item as a bug, a revision or new scope, so nobody argues about it later.'],
  ['Clean Handover Under Your Brand', 'After approval and payment as agreed, we transfer the code and access. You present the launch as your own work.'],
];

const checklist = [
  ['Clean GitHub repository', 'Zero Siyara mentions in code, comments, package files or commit authors.'],
  ['Neutral staging URL', 'A preview link you can forward to your client, kept out of search.'],
  ['Semantic HTML and SEO basics', 'One clear heading structure, canonicals, meta tags and an XML sitemap.'],
  ['JSON-LD schema', 'Structured data that matches what is visible on each page.'],
  ['Mobile QA', 'Layout, menus, tap targets and forms checked on small screens.'],
  ['WebP and Core Web Vitals', 'Compressed images, sized media and a Lighthouse report from staging.'],
  ['Wired forms', 'Submissions tested and delivered to the inbox or tool you name.'],
  ['14-day bug warranty', 'Defects against the agreed scope are fixed at no extra charge for 14 days.'],
];

const goodFit = [
  'Marketing agencies that sell websites but do not want a full development bench.',
  'Branding studios with strong Figma work and no one to build it faithfully.',
  'SEO consultants whose recommendations sit unimplemented in client backlogs.',
  'Agencies that need overflow engineering capacity during busy launch months.',
  'Founders who can give one point of contact and written feedback.',
];

const badFit = [
  'Projects that need a finished site by tomorrow with no written scope.',
  'Buyers looking only for the lowest possible price.',
  'Work that depends on copying another company\'s design or content.',
  'Anyone who wants guaranteed rankings or guaranteed AI mentions.',
  'Native Swift or Kotlin mobile apps. This white-label desk focuses on Next.js web builds, technical SEO, and web apps.',
];

const faqs = [
  [
    'Will you contact or poach our clients?',
    'No. We sign a mutual NDA with a non-solicitation clause before you share client details. We talk to your client only if you ask us to, and then under your agency name, on channels you approve. We also do not show your project in our portfolio without written permission.',
  ],
  [
    'How closely will the build match our Figma file?',
    'We follow your spacing, type, colour and component rules. Browsers render fonts a little differently from Figma, and screens come in more sizes than any design file. Where a state or breakpoint is missing, we propose one and wait for your approval.',
  ],
  [
    'How does the time zone overlap work for UAE, UK and US agencies?',
    'India is 1.5 hours ahead of the UAE, so most of the working day is shared. UK mornings line up with our afternoon. US teams overlap with our evening, so we agree a fixed call slot and handle the rest through written updates. Daylight saving changes the UK and US gap by an hour.',
  ],
  [
    'Who owns the repository and the Vercel account?',
    'You or your client do, once the agreed fee is paid. We can build inside your GitHub and Vercel accounts from day one, or transfer them at handover. Third-party libraries, fonts and paid services keep their own licences and bills.',
  ],
  [
    'How do revisions and the 14-day bug warranty work?',
    'Your written quote states the revision rounds. A revision changes something within the agreed scope. A bug is something that does not work as agreed, and we fix it free for 14 days after handover. New pages or features are quoted separately.',
  ],
  [
    'How long does a project take?',
    'Landing pages usually take 3 - 5 days, technical SEO work 5 - 10 days, Figma to Next.js sites 10 - 18 days, migrations 2 - 3 weeks, stores 3 - 5 weeks and portals 3 - 6 weeks. The clock starts when the scope, designs, content and access are ready.',
  ],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'White-Label Next.js Development and Technical SEO',
      serviceType: 'White-label web development and technical SEO',
      description: DESCRIPTION,
      url: URL,
      provider: {
        '@type': 'Organization',
        name: 'Siyara Innovations',
        url: 'https://www.siyaradigitals.com',
      },
      areaServed: ['India', 'United Arab Emirates', 'United Kingdom', 'United States'],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.siyaradigitals.com' },
        { '@type': 'ListItem', position: 2, name: 'White-Label Partner', item: URL },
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

function Actions() {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={primary}>
        Discuss a partnership on WhatsApp
      </a>
      <Link href="/contact" className={secondary}>
        Send us your brief
      </Link>
    </div>
  );
}

export default function WhiteLabelPartnerPage() {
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
            WHITE-LABEL ENGINEERING PARTNER • NDA PROTECTED
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">
            White-Label Next.js, Technical SEO and Web App Engineering for Agencies
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8">
            <p>
              You keep the client, the strategy and the invoice. We build the part you do not want to
              hire for. Siyara Innovations is a Jaipur-based white-label web development partner for
              agencies in India, the UAE, the UK and the US.
            </p>
            <p>
              Think of us as the NDA white-label engineering partner in your back room. You send a
              design, an audit or a problem. We send back a written quote, a staging link and, after
              your approval, code your team can own.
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

      {/* 2. Margin leaks */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Why agencies lose margin on web projects</h2>
        <p className={lead}>
          The quote usually looks profitable on day one. The loss shows up later, in rework, delays
          and unpaid hours from your senior people.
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
          <h2 className={h2}>Six services you can resell under your brand</h2>
          <p className={lead}>
            Our white-label React and Next.js developers work to your scope. Timelines are typical
            ranges and start once we have everything listed.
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
        </div>
      </section>

      {/* 4. Pricing */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>White-label Next.js pricing and agency margins</h2>
        <p className={lead}>
          These are partner rates, not the price your client sees. You set your own markup. Your
          final quote depends on page count, integrations, content readiness and deadline.
        </p>
        <div className="mt-10 overflow-x-auto border border-[#141414]">
          <table className="w-full min-w-[640px] border-collapse bg-white text-left">
            <caption className="sr-only">Partner engagement models with INR and USD price ranges</caption>
            <thead className="bg-[#141414] text-[#F7F3EA]">
              <tr>
                {['Engagement model', 'Best for', 'India (INR)', 'International (USD)'].map((h) => (
                  <th key={h} scope="col" className="p-4 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pricing.map(([model, fit, inr, usd]) => (
                <tr key={model} className="border-t border-[#C7C7C7]">
                  <th scope="row" className="p-4 font-semibold">{model}</th>
                  <td className="p-4">{fit}</td>
                  <td className="p-4 whitespace-nowrap">{inr}</td>
                  <td className="p-4 whitespace-nowrap">{usd}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-6">
          Indian invoices carry GST where it applies. International work is invoiced in USD, and bank
          or payment platform charges are confirmed in the quote. Hosting, domains and paid tools are
          billed separately. Retainer capacity is agreed in writing each month.
        </p>
        <p className="mt-6 max-w-2xl leading-7">
          A simple way to price it: add your project management and QA hours to our quote, then apply
          the margin your agency needs. For example, if our fee is ₹60,000, your own time costs
          ₹10,000 and you bill ₹1,10,000, you keep ₹40,000 before tax. This is an illustration, not a
          promised return.
        </p>
      </section>

      {/* 5. Workflow */}
      <section className="bg-[#141414] text-[#F7F3EA]">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>A five-step workflow your client never has to see</h2>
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

      {/* 6. Handover checklist */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>What a zero-footprint GitHub repository handover includes</h2>
        <p className={lead}>
          Check this list before you release the site to your client. Where a project has no forms or
          public pages, the quote says which items do not apply.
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

      {/* 7. Fit filter */}
      <section className="bg-white">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>Who this partnership is for, and who it is not for</h2>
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
        <h2 className={h2}>Questions agency founders ask us to answer first</h2>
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
          <h2 className={h2}>Have a project your team cannot take on this month?</h2>
          <p className="mt-4 max-w-2xl leading-7">
            Send the brief without client names if the NDA is not signed yet. Include the type of
            work, page count, deadline and budget range. We will tell you plainly whether we can do it.
          </p>
          <Actions />
          <nav aria-label="Related pages" className="mt-12 border-t border-[#B08D57] pt-6">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm underline underline-offset-4">
              <li><Link href="/nextjs-development-agency-india" className={focus}>Next.js development in India</Link></li>
              <li><Link href="/case-studies" className={focus}>Case studies</Link></li>
              <li><Link href="/pricing" className={focus}>Direct client pricing</Link></li>
              <li><Link href="/free-audit" className={focus}>Request a free site audit</Link></li>
              <li><Link href="/contact" className={focus}>Contact Siyara</Link></li>
            </ul>
          </nav>
        </div>
      </section>
    </div>
  );
}
