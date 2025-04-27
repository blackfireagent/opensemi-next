import React from 'react';
import AuthorBio from './AuthorBio';
import styles from './PostContent.module.css';

const PostContent = ({
  content,
  featuredImage,
  featuredImageCaption,
  author
}) => {
  return (
    <article className={styles.postContent}>
      {featuredImage && (
        <figure className={styles.featuredImage}>
          <img 
            src={featuredImage} 
            alt={featuredImageCaption || 'Featured image'} 
          />
          {featuredImageCaption && (
            <figcaption className={styles.figureCaption}>
              {featuredImageCaption}
            </figcaption>
          )}
        </figure>
      )}
      
      <div 
        className={styles.content}
        dangerouslySetInnerHTML={{ __html: content }}
      />
      
      {author && (
        <AuthorBio 
          name={author.name} 
          avatar={author.avatar} 
          bio={author.bio} 
        />
      )}
    </article>
  );
};

export default PostContent; 