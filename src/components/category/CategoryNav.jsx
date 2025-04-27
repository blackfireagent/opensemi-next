import React, { useState } from 'react';
import CategoryPill from './CategoryPill';
import styles from './CategoryNav.module.css';

const CategoryNav = ({ categories, onCategorySelect }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    onCategorySelect(category);
  };

  return (
    <div className={styles.categoryNav}>
      <div className={styles.categoryContainer}>
        <CategoryPill
          category="all"
          isActive={activeCategory === 'all'}
          onClick={() => handleCategoryClick('all')}
        />
        {categories.map((category) => (
          <CategoryPill
            key={category}
            category={category}
            isActive={activeCategory === category}
            onClick={() => handleCategoryClick(category)}
          />
        ))}
      </div>
    </div>
  );
};

export default CategoryNav; 