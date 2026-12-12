import React from 'react';
import PropTypes from 'prop-types';
import Link from 'next/link';
import Image from 'next/image';
import styles from './ArticleGrid.module.css';

/**
 * ArticleGrid displays articles in a responsive grid layout
 * 
 * @param {Object} props
 * @param {Array} props.articles - Array of article objects to display
 * @returns {JSX.Element}
 */
const ArticleGrid = ({ articles }) => {
  if (articles.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>No articles found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className={styles.articleGrid}>
      {articles.map((article) => {
        const postImg = article.coverImage || article.imageUrl;
        return (
          <div key={article.slug || article.id} className={styles.articleCard}>
            <Link href={`/posts/${article.slug || article.id}`} className={styles.articleLink}>
              <div className={styles.imageContainer}>
                {postImg ? (
                  <img
                    src={postImg}
                    alt={article.title}
                    className={styles.articleImage}
                  />
                ) : (
                  <div className={styles.placeholderImage} />
                )}
              </div>
            <div className={styles.articleContent}>
              <h3 className={styles.articleTitle}>{article.title}</h3>
              <p className={styles.articleExcerpt}>{article.excerpt}</p>
              <div className={styles.articleMeta}>
                <span className={styles.articleDate}>{article.date}</span>
                <span className={styles.dotSeparator}>•</span>
                <span className={styles.readTime}>{article.readTime}</span>
              </div>
            </div>
          </Link>
          </div>
        );
      })}
    </div>
  );
};

ArticleGrid.propTypes = {
  articles: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
      title: PropTypes.string.isRequired,
      excerpt: PropTypes.string.isRequired,
      coverImage: PropTypes.string,
      date: PropTypes.string.isRequired,
      readTime: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default ArticleGrid; 