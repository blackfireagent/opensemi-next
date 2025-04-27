import React from 'react';
import styles from './SocialProof.module.css';

const SocialProof = () => {
  // Sample avatar colors - these would typically be images in a real application
  const avatarColors = [
    { bg: 'var(--color-primary-blue)', opacity: 0.8 },
    { bg: 'var(--color-primary-purple)', opacity: 0.8 },
    { bg: 'var(--color-primary-red)', opacity: 0.8 },
    { bg: 'var(--color-primary-orange)', opacity: 0.8 }
  ];

  return (
    <section className={styles.socialProofSection}>
      <div className={styles.socialProofCard}>
        <h3 className={styles.socialProofTitle}>Join Our Community</h3>
        <p className={styles.socialProofText}>
          Trusted by 10,000+ subscribers including professionals from Google, Microsoft, and Apple.
        </p>
        
        <div className={styles.subscribersWrapper}>
          <div className={styles.avatarGroup}>
            {avatarColors.map((color, index) => (
              <div 
                key={index}
                className={styles.avatar}
                style={{ 
                  backgroundColor: color.bg,
                  opacity: color.opacity,
                  zIndex: avatarColors.length - index // Higher z-index for first avatars
                }}
              />
            ))}
          </div>
          <span className={styles.subscriberCount}>+9,996 more subscribers</span>
        </div>
      </div>
    </section>
  );
};

export default SocialProof; 