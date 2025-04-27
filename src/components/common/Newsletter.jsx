import React, { useState } from 'react';
import { Button } from './Button';
import styles from './Newsletter.module.css';

export function Newsletter({ 
  title = "Subscribe to our newsletter", 
  description = "Get the latest news and updates delivered straight to your inbox.", 
  dark = false,
  onSubmit = null
}) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!email) {
      setError('Please enter your email address');
      return;
    }
    
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }
    
    // If custom onSubmit provided, use it
    if (onSubmit) {
      onSubmit(email);
    }
    
    // Show success message and reset form
    setIsSubmitted(true);
    setEmail('');
    
    // Reset success message after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };
  
  return (
    <div className={styles.newsletter}>
      {title && <h3 className={styles.newsletterTitle}>{title}</h3>}
      {description && <p className={styles.newsletterDescription}>{description}</p>}
      
      {isSubmitted ? (
        <div className={styles.success}>
          Thanks for subscribing! We'll be in touch soon.
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <div className={styles.inputWrapper}>
              <span className={styles.inputIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </span>
              <input
                type="email"
                className={styles.input}
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
              />
            </div>
            <Button type="submit" variant="primary" className={styles.submitButton}>
              Subscribe
            </Button>
          </div>
          {error && <p className={styles.error}>{error}</p>}
        </form>
      )}
    </div>
  );
}

export default Newsletter; 