import React from 'react';
import Link from 'next/link';
import { CATEGORIES } from '../../lib/constants';
import styles from './CategoryPreview.module.css';

const CategoryPreview = ({ categories = [] }) => {
  // Use provided categories or default to our constants
  const categoriesList = categories.length > 0 ? categories : CATEGORIES.map(cat => ({
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
    className: styles[cat.slug.toLowerCase()]
  }));

  return (
    <section className={styles.categorySection}>
      <h2 className={styles.sectionTitle}>Explore Categories</h2>
      <div className={styles.categoriesContainer}>
        {categoriesList.map((category) => (
          <Link
            key={category.id}
            href={`/categories/${category.slug}`}
            className={`${styles.categoryPill} ${category.className}`}
          >
            {category.name}
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryPreview; 