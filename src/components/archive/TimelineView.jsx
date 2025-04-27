import React from 'react';
import PropTypes from 'prop-types';
import Link from 'next/link';
import styles from './TimelineView.module.css';
import CategoryPill from '@/components/common/CategoryPill';

/**
 * TimelineView displays posts in a chronological timeline format
 * 
 * @param {Object} props
 * @param {Object} props.postsData - Object with months as keys and arrays of posts as values
 * @returns {JSX.Element}
 */
const TimelineView = ({ postsData }) => {
  // Get all available months from the postsData
  const months = Object.keys(postsData);

  if (months.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>No posts found. Please try a different search or filter.</p>
      </div>
    );
  }

  return (
    <div className={styles.timelineContainer}>
      {months.map((month) => (
        <div key={month} className={styles.monthSection}>
          <h2 className={styles.monthTitle}>{month}</h2>
          <div className={styles.timelineLine} />
          
          <div className={styles.postsContainer}>
            {postsData[month].map((post, index) => {
              // Determine dot color based on category
              const getDotColorClass = (category) => {
                const category_lower = category.toLowerCase();
                switch (category_lower) {
                  case 'tech':
                    return styles.techDot;
                  case 'business':
                    return styles.businessDot;
                  case 'finance':
                    return styles.financeDot;
                  case 'health':
                    return styles.healthDot;
                  case 'culture':
                    return styles.cultureDot;
                  case 'science':
                    return styles.scienceDot;
                  default:
                    return styles.defaultDot;
                }
              };

              return (
                <div key={post.slug} className={styles.timelineItem}>
                  <div className={`${styles.timelineDot} ${getDotColorClass(post.category)}`} />
                  
                  <div className={styles.postCard}>
                    <div className={styles.postDate}>{post.date}</div>
                    <Link href={`/posts/${post.slug}`} className={styles.postLink}>
                      <h3 className={styles.postTitle}>{post.title}</h3>
                    </Link>
                    <p className={styles.postExcerpt}>{post.excerpt}</p>
                    
                    <div className={styles.postCategory}>
                      <CategoryPill 
                        category={post.category} 
                        size="small" 
                        asLink={true}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

TimelineView.propTypes = {
  postsData: PropTypes.objectOf(
    PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string.isRequired,
        excerpt: PropTypes.string.isRequired,
        slug: PropTypes.string.isRequired,
        date: PropTypes.string.isRequired,
        category: PropTypes.string.isRequired,
      })
    )
  ).isRequired,
};

export default TimelineView; 