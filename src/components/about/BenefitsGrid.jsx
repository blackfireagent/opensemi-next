import React from 'react';
import PropTypes from 'prop-types';
import styles from './BenefitsGrid.module.css';

/**
 * BenefitsGrid component displays subscription benefits in a responsive grid
 * 
 * @param {Object} props
 * @param {string} props.title - Section title
 * @param {Array} props.benefits - Array of benefit objects
 * @returns {JSX.Element}
 */
const BenefitsGrid = ({ title, benefits }) => {
  return (
    <section className={styles.benefitsSection}>
      <h2 className={styles.benefitsTitle}>{title}</h2>
      
      <div className={styles.benefitsGrid}>
        {benefits.map((benefit, index) => (
          <div key={index} className={styles.benefitCard}>
            <div className={`${styles.benefitAccent} ${styles[benefit.accentColor]}`} />
            <h3 className={styles.benefitTitle}>{benefit.title}</h3>
            <p className={styles.benefitDescription}>{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

BenefitsGrid.propTypes = {
  title: PropTypes.string.isRequired,
  benefits: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      accentColor: PropTypes.oneOf(['blue', 'purple', 'red', 'orange']).isRequired,
    })
  ).isRequired,
};

export default BenefitsGrid; 