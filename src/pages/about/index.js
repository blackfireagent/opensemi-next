import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import AuthorProfile from '@/components/about/AuthorProfile';
import StorySection from '@/components/about/StorySection';
import BenefitsGrid from '@/components/about/BenefitsGrid';
import { SITE_NAME, SITE_DESCRIPTION } from '@/lib/constants';

const authorData = {
  name: 'OpenSemiconductor Editorial Team',
  role: 'Semiconductor Research & Intelligence',
  photo: '/images/author-photo.jpg',
  socialLinks: [
    {
      platform: 'LinkedIn',
      url: 'https://linkedin.com/',
    },
    {
      platform: 'Twitter',
      url: 'https://twitter.com/',
    },
    {
      platform: 'GitHub',
      url: 'https://github.com/blackfireagent/opensemi',
    }
  ]
};

const storyParagraphs = [
  'OpenSemiconductor was created to bridge the gap between academic device physics research and commercial semiconductor fabrication intelligence.',
  'Every weekday, we synthesize technical breakthroughs, foundry yield advances, EUV lithography developments, and advanced packaging trends into actionable intelligence for engineers and executives.',
  'Our mission is to remain an independent, deeply technical intelligence publication exploring the silicon frontier.'
];

const benefitsData = [
  {
    title: 'Daily Technical Deep Dives',
    description: 'Focused analysis covering semiconductor, lithography, etch, device physics, and machine learning.',
    accentColor: 'blue',
  },
  {
    title: 'Automated Audio Briefings',
    description: 'Listen to every newsletter on the go with Kokoro neural voice narration.',
    accentColor: 'purple',
  },
  {
    title: 'Research Paper Tracking',
    description: 'Curated ArXiv papers and patent disclosures summarized with engineering rigor.',
    accentColor: 'red',
  },
  {
    title: 'Executive Infographics',
    description: 'Crisp technical architecture diagrams and data cards generated with every issue.',
    accentColor: 'orange',
  }
];

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>{`About | ${SITE_NAME}`}</title>
        <meta name="description" content={SITE_DESCRIPTION} />
      </Head>

      <header className="about-header">
        <div className="about-container">
          <h1 className="about-title">{`About ${SITE_NAME}`}</h1>
          <p className="about-subtitle">Daily intelligence on semiconductors, lithography, etch, and devices</p>
        </div>
      </header>

      <div className="about-container">
        <AuthorProfile author={authorData} />

        <StorySection title="Our Mission" paragraphs={storyParagraphs} />

        <BenefitsGrid title="Why Subscribe?" benefits={benefitsData} />

        <div className="newsletter-cta">
          <p className="newsletter-cta-text">Stay ahead of the silicon frontier. Subscribe to our newsletter.</p>
          <Link href="/posts" className="newsletter-cta-button">
            Browse Posts
          </Link>
        </div>
      </div>
    </>
  );
}