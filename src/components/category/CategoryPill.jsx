import React from 'react';
import styles from './CategoryPill.module.css';

/**
 * CategoryPill component for displaying individual category options
 * 
 * @param {Object} props
 * @param {string} props.name - The name of the category
 * @param {boolean} props.isActive - Whether this category is currently active
 * @param {Function} props.onClick - Click handler for when this pill is selected
 * @returns {JSX.Element}
 */
const CategoryPill = ({ name, isActive, onClick }) => {
  return (
    <button
      className={`${styles.categoryPill} ${isActive ? styles.active : ''}`}
      onClick={onClick}
      aria-pressed={isActive}
    >
      {name}
    </button>
  );
};

export default CategoryPill; 