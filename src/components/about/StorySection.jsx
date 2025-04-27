import React from 'react';
import PropTypes from 'prop-types';
import styles from './StorySection.module.css';

/**
 * StorySection component displays the story/background of the newsletter
 * 
 * @param {Object} props
 * @param {string} props.title - Section title
 * @param {Array} props.paragraphs - Array of paragraphs to display
 * @returns {JSX.Element}
 */
const StorySection = ({ title, paragraphs }) => {
  return (
    <section className={styles.storySection}>
      <h2 className={styles.storyTitle}>{title}</h2>
      <div className={styles.storyContent}>
        {paragraphs.map((paragraph, index) => (
          <p key={index} className={styles.storyParagraph}>
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
};

StorySection.propTypes = {
  title: PropTypes.string.isRequired,
  paragraphs: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default StorySection; 