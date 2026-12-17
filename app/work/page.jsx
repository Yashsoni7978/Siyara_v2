import Work from '../../src/views/Work';
import { projectsData } from '../../src/data/projectsData';

export const metadata = {
  title: 'Web Design & SEO Portfolio',
  description: 'Explore live Next.js websites, technical SEO builds, and brand systems engineered by Siyara Innovations for fast-growing businesses.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/work',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/work',
    siteName: 'Siyara Innovations',
    title: 'Web Design & SEO Portfolio | Siyara Innovations',
    description: 'Explore live Next.js websites, technical SEO builds, and brand systems engineered by Siyara Innovations for fast-growing businesses.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Web Design & SEO Portfolio · Siyara Innovations',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Design & SEO Portfolio | Siyara Innovations',
    description: 'Explore live Next.js websites, technical SEO builds, and brand systems engineered by Siyara Innovations for fast-growing businesses.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

export default function WorkPage() {
  const liveShowcases = projectsData.filter((p) => p.status === 'LIVE' || p.featured).slice(0, 10);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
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
            'name': 'Work',
            'item': 'https://www.siyaradigitals.com/work',
          },
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.siyaradigitals.com/work#portfolio',
        'url': 'https://www.siyaradigitals.com/work',
        'name': 'Siyara Innovations Client Portfolio & Architectural Showcases',
        'description': 'Delivered client websites, custom web applications, and brand systems engineered for clients in Jaipur and across India.',
        'mainEntity': {
          '@type': 'ItemList',
          'name': 'Featured Delivered Projects',
          'numberOfItems': liveShowcases.length,
          'itemListElement': liveShowcases.map((project, idx) => ({
            '@type': 'ListItem',
            'position': idx + 1,
            'name': project.title || project.name,
            'description': project.description || project.tagline,
            'url': project.link || `https://www.siyaradigitals.com/work#${project.slug}`,
          })),
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Work />
    </>
  );
}
