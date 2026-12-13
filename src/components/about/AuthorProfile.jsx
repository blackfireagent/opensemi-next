import React from 'react';
import PropTypes from 'prop-types';
import Image from 'next/image';
import { withBasePath } from '../../lib/utils';
import styles from './AuthorProfile.module.css';

/**
 * AuthorProfile component displays author information with photo and social links
 * 
 * @param {Object} props
 * @param {Object} props.author - Author information
 * @returns {JSX.Element}
 */
const AuthorProfile = ({ author }) => {
  const { name, role, photo, socialLinks } = author;
  const photoSrc = withBasePath(photo);

  return (
    <div className={styles.authorCard}>
      <div className={styles.profileImageContainer}>
        {photo ? (
          <Image 
            src={photoSrc} 
            alt={name}
            width={160}
            height={160}
            className={styles.profileImage}
          />
        ) : (
          <div className={styles.profileImagePlaceholder} />
        )}
      </div>
      
      <div className={styles.authorInfo}>
        <h2 className={styles.authorName}>{name}</h2>
        <p className={styles.authorRole}>{role}</p>
        
        <div className={styles.socialLinks}>
          {socialLinks.map((link, index) => (
            <a 
              key={index}
              href={link.url}
              className={styles.socialLink}
              aria-label={link.platform}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className={`${styles.socialIcon} ${styles[link.platform.toLowerCase()]}`}>
                {link.platform === 'LinkedIn' && 'in'}
                {link.platform === 'Twitter' && 't'}
                {link.platform === 'Instagram' && 'ig'}
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

AuthorProfile.propTypes = {
  author: PropTypes.shape({
    name: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    photo: PropTypes.string,
    socialLinks: PropTypes.arrayOf(
      PropTypes.shape({
        platform: PropTypes.string.isRequired,
        url: PropTypes.string.isRequired,
      })
    ).isRequired,
  }).isRequired,
};

export default AuthorProfile; 