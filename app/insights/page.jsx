import BlogClient from '../blog/BlogClient';
import JsonLd, { buildBreadcrumbs } from '../../src/components/common/JsonLd';

export const metadata = {
  title: 'Web Performance & SEO Insights',
  description: 'Practical engineering, technical SEO, AI search, and conversion guides from Siyara Innovations for founders and growing businesses.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com/insights',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com/insights',
    siteName: 'Siyara Innovations',
    title: 'Web Performance & SEO Insights | Siyara Innovations',
    description: 'Practical engineering, technical SEO, AI search, and conversion guides from Siyara Innovations for founders and growing businesses.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Siyara Innovations Insights · Web Performance & SEO',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Performance & SEO Insights | Siyara Innovations',
    description: 'Practical engineering, technical SEO, AI search, and conversion guides from Siyara Innovations for founders and growing businesses.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

export default function InsightsListPage() {
  const breadcrumbSchema = buildBreadcrumbs([
    { name: 'Home', url: 'https://www.siyaradigitals.com' },
    { name: 'Insights', url: 'https://www.siyaradigitals.com/insights' },
  ]);

  return (
    <>
      <JsonLd schema={breadcrumbSchema} />
      <BlogClient />
    </>
  );
}
