import React, { useState, useEffect } from 'react';
import styles from './TableOfContents.module.css';

const TableOfContents = ({ headings = [] }) => {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '0px 0px -80% 0px' }
    );

    // Observe all section headings
    const sectionHeadings = document.querySelectorAll('h2, h3, h4');
    sectionHeadings.forEach((heading) => {
      observer.observe(heading);
    });

    return () => {
      sectionHeadings.forEach((heading) => {
        observer.unobserve(heading);
      });
    };
  }, []);

  const handleClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      // Scroll to the element with some offset for header
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
      
      // Update active section
      setActiveId(id);
    }
  };

  if (headings.length === 0) return null;

  return (
    <nav className={styles.tocContainer}>
      <h2 className={styles.tocTitle}>Contents</h2>
      <ul className={styles.tocList}>
        {headings.map((heading) => (
          <li key={heading.id} className={styles.tocItem}>
            <a
              href={`#${heading.id}`}
              className={`${styles.tocLink} ${activeId === heading.id ? styles.tocLinkActive : ''}`}
              onClick={(e) => handleClick(e, heading.id)}
              style={{ paddingLeft: `${(heading.level - 2) * 16 + 8}px` }}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default TableOfContents; 