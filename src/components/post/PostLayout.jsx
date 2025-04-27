import React from 'react';
import styles from './PostLayout.module.css';

const PostLayout = ({ children, sidebar }) => {
  return (
    <div className={styles.layout}>
      <main className={styles.mainContent}>
        {children}
      </main>
      
      {sidebar && (
        <aside className={styles.sidebar}>
          {sidebar}
        </aside>
      )}
    </div>
  );
};

export default PostLayout; 