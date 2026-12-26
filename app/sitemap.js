import { APPROVED_INDEXABLE_ARTICLES, FEATURED_ARTICLE, BLOG_ARTICLES } from '../src/data/blogArticles.js';
import { getApprovedCaseStudies } from '../src/data/caseStudies.js';

export const dynamic = "force-static";


export default async function sitemap() {
  const baseUrl = 'https://www.siyaradigitals.com';
  const currentDate = new Date().toISOString().split('T')[0];

  // 1. Core Studio & Agency Routes
  const coreRoutes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/services', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/work', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/contact', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/insights', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/industries', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/pricing', priority: 0.9, changeFrequency: 'monthly', lastModified: '2026-12-25' },
    { path: '/free-audit', priority: 0.9, changeFrequency: 'monthly', lastModified: '2026-12-26' },
    { path: '/case-studies', priority: 0.88, changeFrequency: 'monthly', lastModified: '2026-12-26' },
    { path: '/digital-marketing-agency-rajasthan', priority: 0.88, changeFrequency: 'monthly', lastModified: '2026-12-26' },
    { path: '/nextjs-development-agency-india', priority: 0.9, changeFrequency: 'monthly', lastModified: '2026-12-26' },
    { path: '/white-label-partner', priority: 0.88, changeFrequency: 'monthly', lastModified: '2026-12-26' },
    { path: '/best-seo-agency-jaipur', priority: 0.9, changeFrequency: 'monthly', lastModified: '2026-12-26' },
  ].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: route.lastModified || currentDate,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  // 2. Core Services (Secondary legacy services remain noindexed)
  const coreServiceRoutes = [
    { path: '/services/web-design-development', lastModified: currentDate },
    { path: '/services/seo-services', lastModified: currentDate },
    { path: '/services/social-media-marketing', lastModified: currentDate },
    { path: '/services/branding', lastModified: currentDate },
    { path: '/services/ai-automation-crm', lastModified: '2026-12-25' },
    { path: '/services/google-business-profile-jaipur', lastModified: '2026-12-25' },
    { path: '/services/website-redesign-jaipur', lastModified: '2026-12-26' },
    { path: '/services/ecommerce-development-jaipur', lastModified: '2026-12-26' },
    { path: '/services/app-development-jaipur', lastModified: '2026-12-26' },
    { path: '/services/performance-marketing-jaipur', lastModified: '2026-12-26' },
  ].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: route.lastModified,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  // 3. Indexable Industry Verticals
  const indexableIndustryRoutes = [
    { path: '/industries/healthcare', lastModified: currentDate },
    { path: '/industries/interior-design', lastModified: currentDate },
    { path: '/industries/event-management', lastModified: currentDate },
    { path: '/industries/real-estate', lastModified: currentDate },
    { path: '/industries/jewellery-gemstones', lastModified: '2026-12-25' },
    { path: '/industries/hotels-resorts', lastModified: '2026-12-25' },
    { path: '/industries/coaching-education', lastModified: '2026-12-25' },
    { path: '/industries/saas-b2b', lastModified: '2026-12-26' },
  ].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: route.lastModified,
    changeFrequency: 'monthly',
    priority: 0.88,
  }));

  // 4. Legal & Compliance Routes
  const legalRoutes = ['/faq', '/privacy', '/terms'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: 'monthly',
    priority: 0.5,
  }));

  // 5. Core-Industry Showcases & Approved Case Studies
  const coreIndustryWorkSlugs = [
    'dr-rajeshwari-sharma',
    'smilecraft-dental-clinic',
    'varena-hospital',
    'studio-mitti',
    'anchor-ritvika-solanki',
    'bloom-event-design-studio',
    'ember-ivory-events',
    'meridian-properties',
    'shri-property',
  ];
  const approvedStudies = getApprovedCaseStudies();
  const workSlugSet = new Set([
    ...coreIndustryWorkSlugs,
    ...approvedStudies.map((study) => study.slug),
  ]);
  const caseStudyRoutes = [...workSlugSet].map((slug) => ({
    url: `${baseUrl}/work/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // 6. Indexable Editorial Articles ONLY (filtering out 18 noindexed articles)
  const allArticles = [FEATURED_ARTICLE, ...BLOG_ARTICLES];
  const indexableArticles = allArticles.filter((art) => APPROVED_INDEXABLE_ARTICLES.has(art.slug));

  const insightRoutes = indexableArticles.map((article) => {
    let articleDate = currentDate;
    try {
      if (article.date) {
        articleDate = new Date(article.date).toISOString().split('T')[0];
      }
    } catch (e) {
      articleDate = currentDate;
    }

    if (articleDate > currentDate) {
      articleDate = currentDate;
    }


    return {
      url: `${baseUrl}/insights/${article.slug}`,
      lastModified: articleDate,
      changeFrequency: 'monthly',
      priority: 0.75,
    };
  });

  return [
    ...coreRoutes,
    ...coreServiceRoutes,
    ...indexableIndustryRoutes,
    ...legalRoutes,
    ...caseStudyRoutes,
    ...insightRoutes,
  ];
}
