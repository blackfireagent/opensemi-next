import React, { useState } from 'react';
import styles from './PostSubscription.module.css';

const PostSubscription = () => {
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
    
    // Here you would submit the email to your API
    console.log('Subscription email:', email);
    
    // Show success message
    setIsSubmitted(true);
    setEmail('');
    
    // Reset after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };
  
  return (
    <section className={styles.subscriptionContainer}>
      <div className={styles.subscriptionInner}>
        <h2 className={styles.subscriptionTitle}>Enjoyed this article?</h2>
        <p className={styles.subscriptionDescription}>
          Subscribe to receive weekly insights on AI, technology, and more.
        </p>
        
        {isSubmitted ? (
          <div className="success-message">
            Thanks for subscribing! We'll be in touch soon.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.subscriptionForm}>
            <input
              type="email"
              className={styles.subscriptionInput}
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
            />
            <button 
              type="submit"
              className={styles.subscriptionButton}
            >
              Subscribe
            </button>
          </form>
        )}
        
        {error && <p className="text-sm mt-sm" style={{ color: '#FF5E62' }}>{error}</p>}
      </div>
    </section>
  );
};

export default PostSubscription; 