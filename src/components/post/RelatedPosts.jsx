import React from 'react';
import Card from '../common/Card';
import CategoryPill from '../common/CategoryPill';
import styles from './RelatedPosts.module.css';

const RelatedPosts = ({ 
  posts = [],
  currentPostSlug
}) => {
  // Filter out the current post and limit to 3 posts
  const filteredPosts = posts
    .filter(post => post.slug !== currentPostSlug)
    .slice(0, 3);

  if (filteredPosts.length === 0) return null;

  return (
    <section className={styles.relatedPosts}>
      <h2 className={styles.title}>Related Articles</h2>
      <div className={styles.postsGrid}>
        {filteredPosts.map(post => (
          <Card
            key={post.slug}
            title={post.title}
            description={post.description}
            imageUrl={post.imageUrl}
            imageAlt={post.imageAlt || post.title}
            href={`/posts/${post.slug}`}
            meta={
              <>
                <div className="mb-xs">{post.date}</div>
                {post.category && (
                  <CategoryPill 
                    category={post.category} 
                    size="small" 
                    asLink={false}
                  />
                )}
              </>
            }
          />
        ))}
      </div>
    </section>
  );
};

export default RelatedPosts;
