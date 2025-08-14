

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// import { FiStar, FiChevronLeft, FiChevronRight, FiQuote } from 'react-icons/fi';
import { FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaQuoteLeft } from 'react-icons/fa';
import styles from '../styles/Testimonials.module.css';

const Testimonials = () => {
  const [currentReview, setCurrentReview] = useState(0);

  const reviews = [
    {
      id: 1,
      name: "Eleanor Montgomery",
      role: "Fashion Editor, Vogue",
      rating: 5,
      content: "The craftsmanship of my Prestige Chronograph is unparalleled. It's become my daily wear and receives compliments at every event. The attention to detail is what you'd expect from true luxury.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      date: "June 15, 2023"
    },
    {
      id: 2,
      name: "James Wellington",
      role: "CEO, Wellington Holdings",
      rating: 5,
      content: "I've purchased from many luxury retailers, but the personalized service I received here was exceptional. My Celestial Diamond Necklace arrived beautifully packaged with a handwritten note - a touch that makes all the difference.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      date: "May 2, 2023"
    },
    {
      id: 3,
      name: "Sophia Chen-Rutherford",
      role: "Lifestyle Influencer",
      rating: 4,
      content: "The Heritage Leather Briefcase is both stylish and functional. While I wish it came in more color options, the quality is impeccable. Customer service was prompt when I had questions about care.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      date: "April 18, 2023"
    },
    {
      id: 4,
      name: "Alexander von Habsburg",
      role: "Art Collector",
      rating: 5,
      content: "As someone who appreciates fine craftsmanship, I can confidently say the Grand Tourbillon watch is a masterpiece. The packaging alone felt like unboxing a museum piece. Worth every penny.",
      image: "https://images.unsplash.com/photo-1557862921-37829c790f19?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      date: "March 30, 2023"
    }
  ];

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const goToReview = (index) => {
    setCurrentReview(index);
  };

  // Auto-rotate reviews
  React.useEffect(() => {
    const interval = setInterval(() => {
      nextReview();
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.testimonials}>
      <div className={styles.container}>
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={styles.sectionHeader}
        >
          <h2 className={styles.sectionTitle}>Voices of Distinction</h2>
          <p className={styles.sectionSubtitle}>What our discerning clients say about us</p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className={styles.carousel}>
          <button 
            className={styles.navButton} 
            onClick={prevReview}
            aria-label="Previous testimonial"
          >
            <FiChevronLeft />
          </button>

          <div className={styles.carouselContent}>
            <AnimatePresence mode='wait' custom={currentReview}>
              <motion.div
                key={reviews[currentReview].id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.6 }}
                className={styles.testimonialCard}
              >
                <div className={styles.quoteIcon}>
                  {/* <FiQuote /> */}
                </div>
                
                <div className={styles.reviewContent}>
                  <p className={styles.reviewText}>{reviews[currentReview].content}</p>
                  
                  <div className={styles.reviewerInfo}>
                    <div className={styles.avatarContainer}>
                      <img 
                        src={reviews[currentReview].image} 
                        alt={reviews[currentReview].name} 
                        className={styles.avatar}
                      />
                    </div>
                    <div className={styles.reviewerDetails}>
                      <h4 className={styles.reviewerName}>{reviews[currentReview].name}</h4>
                      <p className={styles.reviewerRole}>{reviews[currentReview].role}</p>
                      <div className={styles.rating}>
                        {[...Array(5)].map((_, i) => (
                          <FiStar 
                            key={i} 
                            className={`${styles.star} ${i < reviews[currentReview].rating ? styles.filled : ''}`}
                          />
                        ))}
                      </div>
                      <p className={styles.reviewDate}>{reviews[currentReview].date}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button 
            className={styles.navButton} 
            onClick={nextReview}
            aria-label="Next testimonial"
          >
            <FiChevronRight />
          </button>
        </div>

        {/* Indicators */}
        <div className={styles.indicators}>
          {reviews.map((_, index) => (
            <button
              key={index}
              className={`${styles.indicator} ${index === currentReview ? styles.active : ''}`}
              onClick={() => goToReview(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className={styles.trustBadges}
        >
          <div className={styles.badge}>
            <span className={styles.badgeNumber}>10,000+</span>
            <span className={styles.badgeText}>Satisfied Clients</span>
          </div>
          <div className={styles.badge}>
            <span className={styles.badgeNumber}>4.9/5</span>
            <span className={styles.badgeText}>Average Rating</span>
          </div>
          <div className={styles.badge}>
            <span className={styles.badgeNumber}>24/7</span>
            <span className={styles.badgeText}>Customer Support</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;

