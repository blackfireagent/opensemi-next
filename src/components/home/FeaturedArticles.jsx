import React from 'react';
import Link from 'next/link';
import Card from '../common/Card';
import styles from './FeaturedArticles.module.css';

const FeaturedArticles = ({ articles = [] }) => {
  const featuredArticles = articles;

  return (
    <section className={styles.featuredSection}>
      <h2 className={styles.sectionTitle}>Latest Posts</h2>
      <div className={styles.articlesGrid}>
        {featuredArticles.map((article) => (
          <Card
            key={article.id}
            className={styles.articleCard}
            href={`/posts/${article.slug}`}
            title={article.title}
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
