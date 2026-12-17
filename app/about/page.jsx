import About from '../../src/views/About';

export const metadata = {
  title: 'About Our Web & SEO Studio',
  description: 'Meet Siyara Innovations—an engineering-led web design, Next.js, technical SEO & branding studio in Jaipur serving businesses across India & worldwide.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/about',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/about',
    siteName: 'Siyara Innovations',
    title: 'About Our Web & SEO Studio | Siyara Innovations',
    description: 'Meet Siyara Innovations—an engineering-led web design, Next.js, technical SEO & branding studio in Jaipur serving businesses across India & worldwide.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'About Siyara Innovations · Web & SEO Studio',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Our Web & SEO Studio | Siyara Innovations',
    description: 'Meet Siyara Innovations—an engineering-led web design, Next.js, technical SEO & branding studio in Jaipur serving businesses across India & worldwide.',
    images: ['https://www.siyaradigitals.com/images/siyaradigitals_og_image.png'],
  },
};

export default function AboutPage() {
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
        'name': 'About',
        'item': 'https://www.siyaradigitals.com/about',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <About />
    </>
  );
}
