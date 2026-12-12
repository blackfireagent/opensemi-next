import React from 'react';
import CategoryPill from '../common/CategoryPill';
import { formatDate } from '../../lib/utils';
import styles from './PostHeader.module.css';

const PostHeader = ({ 
  title,
  headerImage = null,
  headerImageAlt = '',
  author = '',
  date = '',
  readTime = '',
  category = null,
  description = ''
}) => {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: title,
        text: description || title,
        url: window.location.href,
      })
      .catch((error) => console.log('Error sharing', error));
    } else {
      // Fallback for browsers that don't support the Web Share API
      navigator.clipboard.writeText(window.location.href)
        .then(() => {
          alert('Link copied to clipboard!');
        })
        .catch((error) => {
          console.error('Error copying to clipboard:', error);
        });
    }
  };

  return (
    <header className={styles.postHeader}>
      <div className={styles.container}>
        {headerImage && (
          <div className={styles.headerImageWrapper}>
            <img 
              src={headerImage} 
              alt={headerImageAlt || title} 
              className={styles.headerImage} 
            />
          </div>
        )}
        <h1 className={styles.title}>{title}</h1>
        
        <div className={styles.meta}>
          {author && <span>Written by {author}</span>}
          {date && (
            <>
              <span className={styles.metaSeparator}>•</span>
              <span>{formatDate(date)}</span>
            </>
          )}
          {readTime && (
            <>
              <span className={styles.metaSeparator}>•</span>
              <span>{readTime}</span>
            </>
          )}
        </div>
        
        <div className="flex justify-between items-center">
          <div className={styles.categoryWrapper}>
            {category && (
              <CategoryPill 
                category={category} 
                size="medium" 
              />
            )}
          </div>
          
          <div className={styles.shareWrapper}>
            <button 
              className={styles.shareButton}
              onClick={handleShare}
              aria-label="Share article"
            >
              <svg 
                className={styles.shareIcon}
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
                <polyline points="16 6 12 2 8 6"></polyline>
                <line x1="12" y1="2" x2="12" y2="15"></line>
              </svg>
              Share Article
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default PostHeader;
