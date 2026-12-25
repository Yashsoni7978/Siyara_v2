/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // 1. Featured article old slug redirect (Task 3)
      {
        source: '/insights/new-digital-ecosystem-strategy-technology-growth',
        destination: '/insights',
        permanent: true,
      },
      // 2. Hospitality, Education & Jewellery industry redirects
      {
        source: '/industries/hospitality',
        destination: '/industries/hotels-resorts',
        permanent: true,
      },
      {
        source: '/industries/education',
        destination: '/industries/coaching-education',
        permanent: true,
      },
      {
        source: '/industries/jewellery-luxury',
        destination: '/industries/jewellery-gemstones',
        permanent: true,
      },
      // 3. Approved consolidation & GSC 404 recovery redirects
      {
        source: '/insights/how-to-choose-digital-architecture-studio-rajasthan',
        destination: '/insights/how-to-choose-a-web-design-agency-in-jaipur',
        permanent: true,
      },
      {
        source: '/insights/clinic-hospital-website-design-jaipur',
        destination: '/insights/clinic-hospital-website-design-local-seo-jaipur',
        permanent: true,
      },
      {
        source: '/insights/real-estate-website-development-jaipur-rera',
        destination: '/insights/real-estate-website-design-jaipur-lead-generation',
        permanent: true,
      },
      {
        source: '/insights/how-to-rank-chatgpt-perplexity-india',
        destination: '/insights/how-to-rank-in-chatgpt-google-ai-overviews-india',
        permanent: true,
      },
      {
        source: '/industries/realestate',
        destination: '/industries/real-estate',
        permanent: true,
      },
      {
        source: '/industries/automotive',
        destination: '/industries',
        permanent: true,
      },
      {
        source: '/services/google-business',
        destination: '/services/seo-services',
        permanent: true,
      },
      {
        source: '/insights/why-businesses-collect-data-but-struggle-to-use-it',
        destination: '/insights',
        permanent: true,
      },
      {
        source: '/insights/what-is-digital-architecture',
        destination: '/services/web-design-development',
        permanent: true,
      },
      {
        source: '/insights/how-ai-automation-changing-modern-business',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/insights/business-automation-where-to-start',
        destination: '/services',
        permanent: true,
      },
      // 4. Portfolio and service legacy aliases
      {
        source: '/portfolio',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/our-work',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/industries/fitness',
        destination: '/industries',
        permanent: true,
      },
      {
        source: '/services/app-development',
        destination: '/services/app-development-jaipur',
        permanent: true,
      },
      {
        source: '/services/ecommerce',
        destination: '/services/ecommerce-development-jaipur',
        permanent: true,
      },
      {
        source: '/services/performance-marketing',
        destination: '/services/performance-marketing-jaipur',
        permanent: true,
      },
      {
        source: '/services/ai-agents',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/digital-architecture-studio-jaipur',
        destination: '/',
        permanent: true,
      },
      {
        source: '/nextjs-web-development-jaipur',
        destination: '/services/web-design-development',
        permanent: true,
      },
      {
        source: '/geo-agency-india',
        destination: '/services/seo-services',
        permanent: true,
      },
      {
        source: '/services/web-development',
        destination: '/services/web-design-development',
        permanent: true,
      },
      {
        source: '/services/seo-geo',
        destination: '/services/seo-services',
        permanent: true,
      },
      {
        source: '/services/brand-strategy',
        destination: '/services/branding',
        permanent: true,
      },
      // 5. /blog -> /insights Canonical Unification
      {
        source: '/blog/what-is-digital-architecture',
        destination: '/services/web-design-development',
        permanent: true,
      },
      {
        source: '/blog',
        destination: '/insights',
        permanent: true,
      },
      {
        source: '/blog/:slug*',
        destination: '/insights/:slug*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
