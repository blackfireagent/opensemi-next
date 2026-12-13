import React from 'react';
import { withBasePath } from '../../lib/utils';
import styles from './AuthorBio.module.css';

const AuthorBio = ({ 
  name, 
  avatar, 
  bio 
}) => {
  // Fallback avatar if none provided
  const avatarSrc = withBasePath(avatar || '/images/default-avatar.png');

  return (
    <div className={styles.authorBio}>
      <div className={styles.authorAvatar}>
        {typeof avatarSrc === 'string' ? (
          <img 
            src={avatarSrc} 
            alt={`${name} avatar`} 
            className={styles.authorAvatarImg}
          />
        ) : (
          <div 
            className={styles.authorAvatarImg}
            style={{
              backgroundColor: '#E0E0E0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#555',
              fontSize: '24px',
            }}
          >
            {name ? name.charAt(0).toUpperCase() : 'A'}
          </div>
        )}
      </div>
      
      <div className={styles.authorInfo}>
        <h3 className={styles.authorName}>{name}</h3>
        <p>{bio}</p>
      </div>
    </div>
  );
};

export default AuthorBio; 