

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiChevronRight } from 'react-icons/fi';
import styles from '../styles/NewsletterSignup.module.css';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubscribed(true);
      setEmail('');
    }, 1500);
  };

  return (
    <section className={styles.newsletter}>
      <div className={styles.container}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={styles.content}
        >
          <div className={styles.textContent}>
            <h2 className={styles.title}>Join Our Circle of Connoisseurs</h2>
            <p className={styles.subtitle}>
              Subscribe to our newsletter and receive <span className={styles.highlight}>10% off</span> your first purchase, 
              plus exclusive access to private sales and new collections.
            </p>
          </div>

          {!isSubscribed ? (
            <motion.form
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className={styles.form}
            >
              <div className={styles.inputGroup}>
                <FiMail className={styles.inputIcon} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className={styles.input}
                  required
                />
                <button 
                  type="submit" 
                  className={styles.submitButton}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className={styles.loader}></span>
                  ) : (
                    <>
                      Subscribe <FiChevronRight className={styles.buttonIcon} />
                    </>
                  )}
                </button>
              </div>
              <p className={styles.privacyText}>
                We respect your privacy. Unsubscribe at any time.
              </p>
            </motion.form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className={styles.successMessage}
            >
              <h3 className={styles.successTitle}>Welcome to Our Community</h3>
              <p className={styles.successText}>
                Thank you for subscribing! Your 10% discount code has been sent to your email.
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSignup;

