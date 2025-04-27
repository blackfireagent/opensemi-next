import React from 'react';
import Link from 'next/link';
import styles from './CategoryPill.module.css';

const CategoryPill = ({
  category,
  size = 'medium', // small, medium, large
  className = '',
  asLink = true,
  ...props
}) => {
  const categoryLower = typeof category === 'string' 
    ? category.toLowerCase() 
    : category.name.toLowerCase();
  
  const categoryName = typeof category === 'string' ? category : category.name;
  const categorySlug = typeof category === 'string' ? categoryLower : category.slug || categoryLower;
  
  // Determine category style or use a default
  let categoryStyle = styles.tech; // Default
  
  if (styles[categoryLower]) {
    categoryStyle = styles[categoryLower];
  }
  
  const pillClasses = `
    ${styles.categoryPill}
    ${styles[size]}
    ${categoryStyle}
    ${className}
  `.trim();
  
  if (asLink) {
    return (
      <Link
        href={`/categories/${categorySlug}`}
        className={pillClasses}
        {...props}
      >
        {categoryName}
      </Link>
    );
  }
  
  return (
    <span className={pillClasses} {...props}>
      {categoryName}
    </span>
  );
};

export default CategoryPill; 