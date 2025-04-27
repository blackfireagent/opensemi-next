import React from 'react';
import Link from 'next/link';
import Card from '../common/Card';
import styles from './FeaturedArticles.module.css';

const FeaturedArticles = ({ articles = [] }) => {
  // Sample articles data if none provided
  const featuredArticles = articles.length > 0 ? articles : [
    {
      id: 1,
      slug: 'the-future-of-ai',
      title: 'The Future of AI',
      description: 'How artificial intelligence is transforming industries in 2023 and beyond. Insights from leading experts in the field.',
      imageUrl: '/images/ai-future.jpg',
      imageAlt: 'AI concept illustration',
      date: 'June 12, 2023',
      readTime: '5 min read',
      category: 'Technology',
      bgColor: '#e9e9ff'
    },
    {
      id: 2,
      slug: 'remote-work-trends',
      title: 'Remote Work Trends',
      description: 'New data reveals surprising shifts in how teams collaborate and maintain productivity in distributed environments.',
      imageUrl: '/images/remote-work.jpg',
      imageAlt: 'Person working remotely',
      date: 'June 8, 2023',
      readTime: '7 min read',
      category: 'Business',
      bgColor: '#ffe9e9'
    },
    {
      id: 3,
      slug: 'financial-outlook',
      title: 'Financial Outlook',
      description: 'Expert predictions for market trends in the coming quarter and strategies for navigating economic uncertainty.',
      imageUrl: '/images/finance.jpg',
      imageAlt: 'Financial charts and graphs',
      date: 'June 5, 2023',
      readTime: '6 min read',
      category: 'Finance',
      bgColor: '#e9fff0'
    }
  ];

  return (
    <section className={styles.featuredSection}>
      <h2 className={styles.sectionTitle}>Latest Insights</h2>
      <div className={styles.articlesGrid}>
        {featuredArticles.map((article) => (
          <Card
            key={article.id}
            className={styles.articleCard}
            href={`/posts/${article.slug}`}
            title={article.title}
            description={article.description}
            imageUrl={article.imageUrl || null}
            imageAlt={article.imageAlt || article.title}
            hover={true}
            meta={
              <div className={styles.articleDate}>
                <span>{article.date}</span> • 
                <span className={styles.readTime}>{article.readTime}</span>
              </div>
            }
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedArticles; 