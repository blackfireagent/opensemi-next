import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FeaturedArticles from '../components/home/FeaturedArticles';
import CategoryPreview from '../components/home/CategoryPreview';
import SocialProof from '../components/home/SocialProof';
import VideoGrid from '../components/video/VideoGrid';
import PodcastGrid from '../components/podcast/PodcastGrid';
import { getAllPosts } from '../lib/posts';
import { getFeaturedVideos } from '../lib/videos';
import { getFeaturedPodcasts } from '../lib/podcasts';

export default function Home({ posts = [], videos = [], podcasts = [] }) {
  return (
    <>
      <div className="container">
        <HeroSection />
        <FeaturedArticles articles={posts} />
        <PodcastGrid
          podcasts={podcasts}
          title="Latest Podcasts"
          description="Play briefings right here. Media stays on YouTube."
        />
        <VideoGrid
          videos={videos}
          title="Educational Videos"
          description="Short explainers and technical deep dives to pair with the written briefing."
        />
        <CategoryPreview />
        <SocialProof />
      </div>
    </>
  );
}

export async function getStaticProps() {
  const posts = getAllPosts();
  return {
    props: {
      posts: posts.slice(0, 6),
      videos: getFeaturedVideos(3),
      podcasts: getFeaturedPodcasts(3)
    }
  };
} 