import React, { useMemo, useState } from 'react';
import Head from 'next/head';
import VideoGrid from '../components/video/VideoGrid';
import Newsletter from '../components/common/Newsletter';
import { subscribeToNewsletter } from '../lib/firestore';
import { getAllVideos } from '../lib/videos';
import { SITE_NAME } from '../lib/constants';
import styles from './videos.module.css';

export default function VideosPage({ videos = [] }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = useMemo(() => {
    const unique = new Set(videos.map((video) => video.category).filter(Boolean));
    return ['all', ...Array.from(unique).sort()];
  }, [videos]);

  const filteredVideos = useMemo(() => {
    if (activeCategory === 'all') {
      return videos;
    }
    return videos.filter((video) => video.category === activeCategory);
  }, [videos, activeCategory]);

  return (
    <>
      <Head>
        <title>{`Videos | ${SITE_NAME}`}</title>
        <meta
          name="description"
          content={`Educational explainers and deep dives from ${SITE_NAME}.`}
        />
      </Head>

      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>Educational Videos</h1>
          <p className={styles.subtitle}>
            Short explainers and technical deep dives on lithography, devices, etch, and
            advanced packaging.
          </p>
        </header>

        {categories.length > 2 && (
          <div className={styles.filters} role="tablist" aria-label="Filter videos by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`${styles.filter} ${activeCategory === category ? styles.filterActive : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category === 'all' ? 'All categories' : category}
              </button>
            ))}
          </div>
        )}

        <VideoGrid
          videos={filteredVideos}
          title=""
          description=""
          className={styles.gridSection}
        />

        <div className={styles.newsletterSection}>
          <Newsletter
            title="Never miss a briefing"
            description="Written analysis plus the video explainer, delivered to your inbox."
            onSubmit={(email) => subscribeToNewsletter({ email })}
          />
        </div>
      </div>
    </>
  );
}

export async function getStaticProps() {
  return {
    props: {
      videos: getAllVideos(),
    },
  };
}
