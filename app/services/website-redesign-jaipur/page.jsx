import Link from 'next/link';

const URL = 'https://www.siyaradigitals.com/services/website-redesign-jaipur';
const WHATSAPP =
  'https://wa.me/919587269209?text=Hi%20Siyara%20team%2C%20I%20want%20to%20discuss%20a%20website%20redesign.';
const DESCRIPTION =
  'Fast Next.js website redesigns and WordPress or Wix migrations in Jaipur with full 301 redirect mapping, mobile speed fixes, and clean lead capture.';

export const metadata = {
  title: 'Website Redesign Agency in Jaipur',
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Website Redesign Agency in Jaipur | Siyara Innovations',
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    images: [
      {
        url: '/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Website Redesign Agency in Jaipur - Siyara Innovations',
      },
    ],
  },
};

const trust = [
  'Full 301 Redirect Mapping',
  'Mobile-First Next.js Builds',
  'Zero-Downtime DNS Switch',
  '100% Domain & Code Ownership',
];

const pains = [
  {
    title: 'It crawls on a phone',
    body: 'Large images, old themes and stacked plugins keep a visitor waiting on mobile data. The menu jumps while loading and the button moves just as they tap it. Many leave before they learn what you do.',
  },
  {
    title: 'It no longer describes your business',
    body: 'Services have changed, the team has grown and the photos are from another time. Sales staff stop sending people to the site and share a PDF instead, because the website undersells the company.',
  },
  {
    title: 'Enquiries quietly go nowhere',
    body: 'A form sends mail to an inbox nobody checks, or fails without any error. The phone number cannot be tapped. You assume the site brings no leads, when some may simply never arrive.',
  },
];

const services = [
  {
    name: 'Business website redesign in Next.js',
    time: '2 - 3 weeks',
    body: 'As a website redesign company in Jaipur, we start from what visitors need to do: understand, trust and contact. New layout, clearer copy structure, fast templates and tested lead capture.',
    ask: 'Send us: current site, what must change and sites you like.',
  },
  {
    name: 'WordPress or Wix to Next.js migration',
    time: '2 - 4 weeks',
    body: 'WordPress to Next.js migration in Jaipur and Wix to Next.js website redesign, with a full URL list, a redirect map, content and metadata carried over and editing needs agreed first.',
    ask: 'Send us: CMS, domain, DNS and Search Console access.',
  },
  {
    name: 'E-commerce store redesign',
    time: '3 - 5 weeks',
    body: 'Cleaner category and product pages and a shorter checkout. Products, orders and customer data are planned separately, so nothing important is dropped during the move.',
    ask: 'Send us: store access, catalogue export and payment gateway details.',
  },
  {
    name: 'Core Web Vitals, SEO and UX cleanup',
    time: '1 - 2 weeks',
    body: 'A Core Web Vitals and mobile speed fix when a rebuild is not needed: images, scripts, layout shift, broken links, headings, metadata and forms. We report what we measured before and after.',
    ask: 'Send us: site access and the pages that matter most.',
  },
];

const pricing = [
  ['Business Website Redesign (Next.js)', '2 - 3 weeks', '₹40,000 - ₹1,20,000', '$750 - $2,200'],
  ['WordPress / Wix to Next.js Migration', '2 - 4 weeks', '₹45,000 - ₹1,50,000', '$850 - $3,000'],
  ['E-Commerce Store Redesign', '3 - 5 weeks', '₹60,000 - ₹2,50,000', '$1,100 - $4,500'],
  ['Core Web Vitals, SEO & UX Cleanup', '1 - 2 weeks', '₹20,000 - ₹55,000', '$400 - $1,000'],
];

const steps = [
  ['Audit the Current Site', 'We list URLs, traffic, rankings, forms and speed so we know what must be protected.'],
  ['Approve Scope & Design', 'You agree the page list, layouts, content responsibilities, price and dates.'],
  ['Build on Staging', 'Your live site keeps running while you review the new one on a private link.'],
  ['Test Everything', 'Phones, forms, redirects, metadata, analytics and speed are checked before launch.'],
  ['Switch & Monitor', 'We change DNS at a quiet hour, verify redirects and watch Search Console afterwards.'],
];

const checklist = [
  ['Redirect map', 'Every changed URL points to its closest new page with a permanent redirect.'],
  ['Kept what works', 'Pages earning traffic keep their address, content and intent wherever possible.'],
  ['Email left alone', 'Mail records are recorded before the DNS change and not altered.'],
  ['Rollback plan', 'The old site stays available until the new one is confirmed working.'],
  ['Tested lead capture', 'Forms, call buttons and WhatsApp links checked on real phones.'],
  ['Your accounts', 'Domain, code, hosting and analytics stay under your control.'],
];

const goodFit = [
  'Jaipur and Indian businesses whose site is slow, dated or hard to edit.',
  'B2B website revamp projects in India where sales needs clearer service pages.',
  'Teams moving off Wix or a plugin-heavy WordPress build.',
  'Owners who can approve content and share account access.',
];

const badFit = [
  'A healthy site that only needs a few text changes.',
  'Anyone needing a guarantee that rankings will not move.',
  'A full redesign wanted overnight with no content ready.',
  'Copying another company\'s design and text.',
];

const faqs = [
  [
    'Will redesigning our website hurt our existing Google rankings?',
    'It can if URLs, content or metadata change carelessly. We record what ranks now, keep it where we can, redirect what moves and monitor Search Console after launch. Some short-term movement is possible, and no one can guarantee there will be none.',
  ],
  [
    'Should we fix our current WordPress site or rebuild it in Next.js?',
    'Fix it if the theme is sound, your team edits it comfortably and the problems are images, plugins or hosting. Rebuild when the theme blocks changes, speed stays poor or you need custom features. We look before recommending either.',
  ],
  [
    'Will our website go offline during the redesign and domain switch?',
    'Your current site stays live while we build on staging. At launch we change DNS with the old site still running, so visitors reach one version or the other. We aim for no downtime, though DNS changes can take a while to reach everyone.',
  ],
  [
    'Can you keep our existing blog posts, URLs, and business email accounts untouched?',
    'Usually yes. We can import blog posts and keep the same URLs where the new structure allows, with 301 redirects otherwise. Email runs on separate DNS records, which we note and leave unchanged. If your email is tied to your current web host, we plan that before cancelling anything.',
  ],
  [
    'How do you test mobile speed and forms before the new site goes live?',
    'We test real page templates on phones and with Lighthouse on staging, then submit every form and confirm it arrives. After launch we repeat the form tests. Field data for Core Web Vitals builds up over several weeks.',
  ],
  [
    'How long does a full website redesign usually take once we approve the scope?',
    'A business website usually takes 2 - 3 weeks, a migration 2 - 4 weeks and a store redesign 3 - 5 weeks. This assumes content, access and feedback arrive on time.',
  ],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'Website Redesign and Speed Overhaul in Jaipur',
      serviceType: 'Website redesign and migration',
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
        { '@type': 'ListItem', position: 3, name: 'Website Redesign Jaipur', item: URL },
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
        Discuss your redesign on WhatsApp
      </a>
      <Link href="/contact" className={secondary}>
        Send us your brief
      </Link>
    </div>
  );
}

export default function WebsiteRedesignJaipurPage() {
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
            WEBSITE REDESIGN &amp; MIGRATIONS • JAIPUR &amp; PAN-INDIA
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">
            Website Redesign and Speed Overhaul in Jaipur Without Losing SEO
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8">
            <p>
              A redesign should make your site faster and easier to buy from without throwing away
              the search traffic you already earned. We plan what to keep before we change anything.
            </p>
            <p>
              Siyara Innovations is based in Jaipur and rebuilds websites for businesses across
              India. You review the new site on staging while the old one keeps working.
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
        <h2 className={h2}>Signs your website is costing you enquiries</h2>
        <p className={lead}>Open your own site on a phone, on mobile data, and check these.</p>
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
          <h2 className={h2}>Four ways we can help</h2>
          <p className={lead}>Rebuild, migrate or repair. We recommend the smallest one that solves it.</p>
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
            <Link href="/nextjs-development-agency-india" className={inline}>Next.js development</Link>,{' '}
            <Link href="/services/ecommerce-development-jaipur" className={inline}>e-commerce development</Link> and{' '}
            <Link href="/services/performance-marketing-jaipur" className={inline}>performance marketing</Link>.
          </p>
        </div>
      </section>

      {/* 4. Pricing */}
      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Website redesign pricing in INR and USD</h2>
        <p className={lead}>
          Page count, content work, integrations and store data decide where your quote falls.
        </p>
        <div className="mt-10 overflow-x-auto border border-[#141414]">
          <table className="w-full min-w-[640px] border-collapse bg-white text-left">
            <caption className="sr-only">Website redesign and migration pricing</caption>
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
          GST is added where it applies. Domain, hosting, paid plugins and gateway fees are billed
          separately. See <Link href="/pricing" className={inline}>all pricing</Link>.
        </p>
      </section>

      {/* 5. Workflow */}
      <section className="bg-[#141414] text-[#F7F3EA]">
        <div className={`${wrap} py-20`}>
          <h2 className={h2}>Five steps from old site to new</h2>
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
        <h2 className={h2}>How we protect what you already have</h2>
        <p className={lead}>
          Every step we run to keep your rankings, business emails, and lead forms intact during the switch.
        </p>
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
        <h2 className={h2}>Redesign questions worth asking first</h2>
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
          <h2 className={h2}>Send us your current website</h2>
          <p className="mt-4 max-w-2xl leading-7">
            Tell us what bothers you about it and what you want visitors to do. We will say whether
            it needs a repair, a migration or a rebuild.
          </p>
          <Actions />
          <nav aria-label="Related pages" className="mt-12 border-t border-[#B08D57] pt-6">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm underline underline-offset-4">
              <li><Link href="/free-audit" className={focus}>Request a free site audit</Link></li>
              <li><Link href="/case-studies" className={focus}>Case studies</Link></li>
              <li><Link href="/pricing" className={focus}>Pricing</Link></li>
            </ul>
          </nav>
        </div>
      </section>
    </div>
  );
}
