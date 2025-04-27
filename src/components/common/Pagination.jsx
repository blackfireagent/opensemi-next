import React from 'react';
import PropTypes from 'prop-types';
import styles from './Pagination.module.css';

/**
 * Pagination component for navigating through pages
 * 
 * @param {Object} props
 * @param {number} props.currentPage - The current active page
 * @param {number} props.totalPages - Total number of pages
 * @param {Function} props.onPageChange - Callback when page is changed
 * @returns {JSX.Element}
 */
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  // Don't render pagination if there's only one page
  if (totalPages <= 1) return null;

  // Calculate page numbers to show
  const getPageNumbers = () => {
    const pageNumbers = [];
    
    if (totalPages <= 5) {
      // If 5 or fewer pages, show all
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      // Always show first page
      pageNumbers.push(1);
      
      // Calculate middle numbers
      if (currentPage <= 3) {
        // Near beginning
        pageNumbers.push(2, 3, 4, '...');
      } else if (currentPage >= totalPages - 2) {
        // Near end
        pageNumbers.push('...', totalPages - 3, totalPages - 2, totalPages - 1);
      } else {
        // Middle
        pageNumbers.push('...', currentPage - 1, currentPage, currentPage + 1, '...');
      }
      
      // Always show last page
      pageNumbers.push(totalPages);
    }
    
    return pageNumbers;
  };

  return (
    <div className={styles.pagination}>
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`${styles.navButton} ${styles.prevButton}`}
        aria-label="Previous page"
      >
        ← Previous
      </button>
      
      <div className={styles.pageNumbers}>
        {getPageNumbers().map((page, index) => (
          page === '...' ? (
            <span key={`ellipsis-${index}`} className={styles.ellipsis}>...</span>
          ) : (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`${styles.pageNumber} ${currentPage === page ? styles.active : ''}`}
              aria-label={`Page ${page}`}
              aria-current={currentPage === page ? 'page' : undefined}
            >
              {page}
            </button>
          )
        ))}
      </div>
      
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`${styles.navButton} ${styles.nextButton}`}
        aria-label="Next page"
      >
        Next →
      </button>
    </div>
  );
};

Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
};

export default Pagination; 