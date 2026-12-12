import React from 'react';
import Newsletter from '../common/Newsletter';
import { subscribeToNewsletter } from '../../lib/firestore';
import styles from './HeroSection.module.css';

const HeroSection = () => {
  const handleSubscribe = (email) => subscribeToNewsletter({ email });

  return (
    <section className={styles.heroSection}>
      <div className={styles.heroBackground}></div>
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>
          Silicon Frontier Intelligence,<br />
          Delivered Daily.
        </h1>
        <p className={styles.heroDescription}>
          Curated technical breakthroughs, foundry yield advances, EUV lithography, and device physics research.
        </p>
        
        <div className={styles.subscribeForm}>
          <Newsletter 
            title=""
            description=""
            dark
            onSubmit={handleSubscribe}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection; 