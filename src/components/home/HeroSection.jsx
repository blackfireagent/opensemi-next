import React from 'react';
import Newsletter from '../common/Newsletter';
import styles from './HeroSection.module.css';

const HeroSection = () => {
  const handleSubscribe = (email) => {
    // In a real application, you would send this to your API
    console.log('Subscribed email:', email);
  };

  return (
    <section className={styles.heroSection}>
      <div className={styles.heroBackground}></div>
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>
          Insights That Matter,<br />
          Delivered Weekly.
        </h1>
        <p className={styles.heroDescription}>
          Join 10,000+ readers receiving curated insights from industry experts.
        </p>
        
        <div className={styles.subscribeForm}>
          <Newsletter 
            title=""
            description=""
            onSubmit={handleSubscribe}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection; 