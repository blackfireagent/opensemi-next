import React, { useState } from 'react';
import { subscribeToNewsletter } from '../../lib/firestore';
import styles from './PostSubscription.module.css';

const PostSubscription = ({ topic = '', stylePreference = '' }) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState("Thanks for subscribing! We'll be in touch soon.");
  const [error, setError] = useState('');

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email address');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    const result = await subscribeToNewsletter({
      email,
      topics: topic ? [topic] : [],
      stylePreference,
    });
    setIsSubmitting(false);

    if (!result.ok) {
      setError(result.message || 'Subscription failed. Please try again.');
      return;
    }

    setSuccessMessage(result.message);
    setIsSubmitted(true);
    setEmail('');

    setTimeout(() => setIsSubmitted(false), 6000);
  };

  return (
    <section className={styles.subscriptionContainer}>
      <div className={styles.subscriptionInner}>
        <h2 className={styles.subscriptionTitle}>Enjoyed this article?</h2>
        <p className={styles.subscriptionDescription}>
          Get the next briefing in your inbox. No spam, just engineering signal.
        </p>

        {isSubmitted ? (
          <div className={styles.successMessage} role="status">
            {successMessage}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.subscriptionForm} noValidate>
            <input
              type="email"
              className={styles.subscriptionInput}
              placeholder="Your email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-label="Email address"
              aria-invalid={Boolean(error)}
              disabled={isSubmitting}
              required
            />
            <button
              type="submit"
              className={styles.subscriptionButton}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Subscribing…' : 'Subscribe'}
            </button>
          </form>
        )}

        {error && (
          <p className={styles.errorMessage} role="alert">
            {error}
          </p>
        )}
      </div>
    </section>
  );
};

export default PostSubscription;
