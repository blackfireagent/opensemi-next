import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Card.module.css';

const Card = ({
  title,
  description,
  imageUrl,
  imageAlt = '',
  meta,
  href,
  variant = 'default',
  size = 'medium',
  hover = true,
  footer,
  className = '',
  children,
  ...rest
}) => {
  const cardClasses = `
    ${styles.card}
    ${styles[variant]}
    ${styles[size]}
    ${hover ? styles.cardHover : ''}
    ${className}
  `;

  const cardContent = (
    <>
      {imageUrl && (
        <div className={styles.cardImageWrapper}>
          {typeof imageUrl === 'string' ? (
            <img
              src={imageUrl}
              alt={imageAlt}
              className={styles.cardImage}
            />
          ) : (
            <Image
              src={imageUrl}
              alt={imageAlt}
              className={styles.cardImage}
              width={500}
              height={300}
            />
          )}
        </div>
      )}
      <div className={styles.cardContent}>
        {title && <h3 className={styles.cardTitle}>{title}</h3>}
        {description && <p className={styles.cardDescription}>{description}</p>}
        {meta && <div className={styles.cardMeta}>{meta}</div>}
        {children}
      </div>
      {footer && <div className={styles.cardFooter}>{footer}</div>}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cardClasses} {...rest}>
        {cardContent}
      </Link>
    );
  }

  return (
    <div className={cardClasses} {...rest}>
      {cardContent}
    </div>
  );
};

export default Card; 