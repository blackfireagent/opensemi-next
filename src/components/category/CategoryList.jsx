import React from 'react';
import PropTypes from 'prop-types';
import CategoryPill from './CategoryPill';
import styles from './CategoryList.module.css';

/**
 * CategoryList component displays a list of category options without duplicate "All"
 * 
 * @param {Object} props - Component props
 * @param {Array} props.categories - Array of category names
 * @param {string} props.activeCategory - Currently selected category
 * @param {Function} props.onCategoryClick - Handler for category selection
 * @returns {React.ReactElement} Component JSX
 */
const CategoryList = ({ categories, activeCategory, onCategoryClick }) => {
  // Filter out any "All" entry from categories to guarantee exactly one "All" pill
  const otherCategories = categories.filter((category) => category !== 'All');

  return (
    <div className={styles.categoryList}>
      <CategoryPill 
        name="All" 
        isActive={activeCategory === 'All'} 
        onClick={() => onCategoryClick('All')}
      />
      
      {otherCategories.map((category) => (
        <CategoryPill
          key={category}
          name={category}
          isActive={category === activeCategory}
          onClick={() => onCategoryClick(category)}
        />
      ))}
    </div>
  );
};

CategoryList.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
  activeCategory: PropTypes.string.isRequired,
  onCategoryClick: PropTypes.func.isRequired,
};

export default CategoryList;
