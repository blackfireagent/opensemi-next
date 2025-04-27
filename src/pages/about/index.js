import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import AuthorProfile from '@/components/about/AuthorProfile';
import StorySection from '@/components/about/StorySection';
import BenefitsGrid from '@/components/about/BenefitsGrid';

// Sample author data
const authorData = {
  name: 'Sarah Johnson',
  role: 'Founder and Editor-in-Chief',
  photo: '/images/authors/sarah.jpg',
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
      platform: 'Instagram',
      url: 'https://instagram.com/',
    }
  ]
};

// Sample story paragraphs
const storyParagraphs = [
  'InsightMail began in 2020 as a personal project to share industry insights with colleagues. What started as an email to 10 friends has grown into a community of over 10,000 subscribers worldwide.',
  'Our mission is to deliver thoughtful, well-researched content that helps you stay ahead of trends and make informed decisions in your professional life. Each newsletter is carefully crafted to respect your time while providing maximum value.',
  'We are proud to be an independent publication funded directly by our readers.'
];

// Sample benefits data
const benefitsData = [
  {
    title: 'Expert Analysis',
    description: 'Deep insights from industry leaders and researchers, distilled into readable content.',
    accentColor: 'blue',
  },
  {
    title: 'Weekly Delivery',
    description: 'Consistent, timely content delivered directly to your inbox every Wednesday.',
    accentColor: 'purple',
  },
  {
    title: 'Ad-Free Experience',
    description: 'Clean, distraction-free content with no sponsored posts or third-party advertisements.',
    accentColor: 'red',
  },
  {
    title: 'Community Access',
    description: 'Join discussions with like-minded professionals and expand your network.',
    accentColor: 'orange',
  }
];

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About | InsightMail</title>
        <meta name="description" content="Discover the story behind our newsletter and the team that creates it" />
      </Head>
      
      <header className="about-header">
        <div className="about-container">
          <h1 className="about-title">About InsightMail</h1>
          <p className="about-subtitle">Discover the story behind our newsletter and the team that creates it</p>
        </div>
      </header>
      
      <div className="about-container">
        <AuthorProfile author={authorData} />
        
        <StorySection title="Our Story" paragraphs={storyParagraphs} />
        
        <BenefitsGrid title="Why Subscribe?" benefits={benefitsData} />
        
        <div className="newsletter-cta">
          <p className="newsletter-cta-text">Ready to join? Subscribe to our newsletter</p>
          <Link href="/subscribe" className="newsletter-cta-button">
            Subscribe Now
          </Link>
        </div>
      </div>
    </>
  );
} 