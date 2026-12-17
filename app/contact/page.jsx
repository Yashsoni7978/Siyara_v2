import Contact from '../../src/views/Contact';

export const metadata = {
  title: 'Contact Our Web & SEO Studio',
  description: 'Book a discovery call with Siyara Innovations for custom Next.js web design, technical SEO, branding & growth across India and worldwide.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/contact',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/contact',
    siteName: 'Siyara Innovations',
    title: 'Contact Our Web & SEO Studio | Siyara Innovations',
    description: 'Book a discovery call with Siyara Innovations for custom Next.js web design, technical SEO, branding & growth across India and worldwide.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Contact Siyara Innovations · Web & SEO Studio',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Our Web & SEO Studio | Siyara Innovations',
    description: 'Book a discovery call with Siyara Innovations for custom Next.js web design, technical SEO, branding & growth across India and worldwide.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

export default function ContactPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': 'https://www.siyaradigitals.com',
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'Contact',
        'item': 'https://www.siyaradigitals.com/contact',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Contact />
    </>
  );
}
