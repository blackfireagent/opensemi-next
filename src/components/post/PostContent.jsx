import React from 'react';
import AuthorBio from './AuthorBio';
import styles from './PostContent.module.css';

const PostContent = ({
  content,
  author
}) => {
  return (
    <article className={styles.postContent}>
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
