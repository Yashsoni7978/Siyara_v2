import dynamic from 'next/dynamic';
import Hero from '../src/components/home/Hero';
import Marquee from '../src/components/home/Marquee';
import SectionConnector from '../src/components/common/SectionConnector';

const WhatWeDo = dynamic(() => import('../src/components/home/WhatWeDo'));
const Problem = dynamic(() => import('../src/components/home/Problem'));
const WhySiyara = dynamic(() => import('../src/components/home/WhySiyara'));
const Results = dynamic(() => import('../src/components/home/Results'));
const SelectedWork = dynamic(() => import('../src/components/home/SelectedWork'));
const Industries = dynamic(() => import('../src/components/home/Industries'));
const Process = dynamic(() => import('../src/components/home/Process'));
const FinalCTA = dynamic(() => import('../src/components/home/FinalCTA'));

export const metadata = {
  title: {
    absolute: 'Web Design, SEO & Branding Studio | Siyara Innovations',
  },
  description:
    'Siyara Innovations builds fast custom Next.js websites, technical SEO and clear brand identities for businesses across India and worldwide.',
  alternates: {
    canonical: 'https://www.siyaradigitals.com',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.siyaradigitals.com',
    siteName: 'Siyara Innovations',
    title: 'Web Design, SEO & Branding Studio | Siyara Innovations',
    description:
      'Siyara Innovations builds fast custom Next.js websites, technical SEO and clear brand identities for businesses across India and worldwide.',
    images: [
      {
        url: 'https://www.siyaradigitals.com/images/siyara_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Siyara Innovations · Web Design, SEO & Branding Studio',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Design, SEO & Branding Studio | Siyara Innovations',
    description:
      'Siyara Innovations builds fast custom Next.js websites, technical SEO and clear brand identities for businesses across India and worldwide.',
    images: ['https://www.siyaradigitals.com/images/siyara_og_image.png'],
  },
};

export default function HomePage() {
  return (
    <>
      {/* 00 HERO - 4-SLIDE SLIDER */}
      <Hero />

      {/* MARQUEE */}
      <Marquee />

      {/* 01 WHAT WE DO - 4 CORE SERVICES */}
      <div className="content-visibility-auto">
        <WhatWeDo />
      </div>

      {/* Connector: DARK → IVORY */}
      <SectionConnector fromDark={true} />

      {/* 02 THE PROBLEM */}
      <div className="content-visibility-auto">
        <Problem />
      </div>

      {/* 03 WHY SIYARA */}
      <div className="content-visibility-auto">
        <WhySiyara />
      </div>

      {/* 04 OUR STANDARDS */}
      <div className="content-visibility-auto">
        <Results />
      </div>

      {/* Connector: IVORY → DARK */}
      <SectionConnector fromDark={false} />

      {/* 05 SELECTED WORK */}
      <div className="content-visibility-auto">
        <SelectedWork />
      </div>

      {/* 06 INDUSTRIES */}
      <div className="content-visibility-auto">
        <Industries />
      </div>

      {/* 07 HOW WE WORK */}
      <div className="content-visibility-auto">
        <Process />
      </div>

      {/* Connector: DARK → IVORY */}
      <SectionConnector fromDark={true} />

      {/* 08 START A PROJECT */}
      <div className="content-visibility-auto">
        <FinalCTA />
      </div>
    </>
  );
}
