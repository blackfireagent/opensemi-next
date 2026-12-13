import React, { useMemo, useState } from 'react';
import Head from 'next/head';
import PodcastGrid from '../components/podcast/PodcastGrid';
import Newsletter from '../components/common/Newsletter';
import { subscribeToNewsletter } from '../lib/firestore';
import { getAllPodcasts } from '../lib/podcasts';
import { SITE_NAME } from '../lib/constants';
import styles from './podcasts.module.css';

export default function PodcastsPage({ podcasts = [] }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = useMemo(() => {
    const unique = new Set(podcasts.map((podcast) => podcast.category).filter(Boolean));
    return ['all', ...Array.from(unique).sort()];
  }, [podcasts]);

  const filteredPodcasts = useMemo(() => {
    if (activeCategory === 'all') {
      return podcasts;
    }
    return podcasts.filter((podcast) => podcast.category === activeCategory);
  }, [podcasts, activeCategory]);

  return (
    <>
      <Head>
        <title>{`Podcasts | ${SITE_NAME}`}</title>
        <meta
          name="description"
          content={`Audio briefings and interviews from ${SITE_NAME}. Episodes are grouped in a YouTube podcast playlist and play inline here.`}
        />
      </Head>

      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>Podcasts</h1>
          <p className={styles.subtitle}>
            Audio briefings on devices, EDA, manufacturing, lithography, etch, and algorithms.
            Pick an episode from the list and listen here; episodes are also grouped in the
            OpenSemiconductor Podcast playlist on YouTube.
          </p>
        </header>

        {categories.length > 2 && (
          <div className={styles.filters} role="tablist" aria-label="Filter podcasts by category">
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

        <PodcastGrid
          podcasts={filteredPodcasts}
          title=""
          description=""
          className={styles.gridSection}
        />

        <div className={styles.newsletterSection}>
          <Newsletter
            title="Never miss an episode"
            description="Get the written briefing and the podcast link in your inbox."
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
      podcasts: getAllPodcasts(),
    },
  };
}
