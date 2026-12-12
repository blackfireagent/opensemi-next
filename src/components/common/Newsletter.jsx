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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("Thanks for subscribing! We'll be in touch soon.");
  const [error, setError] = useState('');
  
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };
  
  const handleSubmit = async (e) => {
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

    if (onSubmit) {
      setIsSubmitting(true);
      try {
        const result = await onSubmit(email);
        if (result && result.ok === false) {
          setError(result.message || 'Subscription failed. Please try again.');
          return;
        }
        if (result && result.message) {
          setSuccessMessage(result.message);
        }
      } catch (submitError) {
        setError('Subscription failed. Please try again.');
        return;
      } finally {
        setIsSubmitting(false);
      }
    }

    setIsSubmitted(true);
    setEmail('');
    
    setTimeout(() => {
      setIsSubmitted(false);
    }, 6000);
  };
  
  return (
    <div className={`${styles.newsletter} ${dark ? styles.onAccent : ''}`}>
      {title && <h3 className={styles.newsletterTitle}>{title}</h3>}
      {description && <p className={styles.newsletterDescription}>{description}</p>}
      
      {isSubmitted ? (
        <div className={styles.success} role="status">
          {successMessage}
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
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
                aria-invalid={Boolean(error)}
                disabled={isSubmitting}
                required
              />
            </div>
            <Button type="submit" variant="primary" className={styles.submitButton} disabled={isSubmitting}>
              {isSubmitting ? 'Subscribing…' : 'Subscribe'}
            </Button>
          </div>
          {error && <p className={styles.error} role="alert">{error}</p>}
        </form>
      )}
    </div>
  );
}

export default Newsletter; 