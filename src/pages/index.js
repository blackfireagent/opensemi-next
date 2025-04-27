import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FeaturedArticles from '../components/home/FeaturedArticles';
import CategoryPreview from '../components/home/CategoryPreview';
import SocialProof from '../components/home/SocialProof';

export default function Home() {
  return (
    <>
      <div className="container">
        <HeroSection />
        <FeaturedArticles />
        <CategoryPreview />
        <SocialProof />
      </div>
    </>
  );
} 