import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import styles from '../styles/HeroPage.module.css';

const HeroPage = () => {
  // Hero slides data
  const slides = [
    {
      id: 1,
      title: "Timeless Elegance Redefined",
      subtitle: "NEW COLLECTION",
      description: "Discover our exquisite selection of handcrafted luxury watches and jewelry.",
      bgImage: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
      productImage: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      ctaPrimary: "Shop Now",
      ctaSecondary: "Explore",
      badge: "Bestseller"
    },
    {
      id: 2,
      title: "Summer Luxury Essentials",
      subtitle: "LIMITED EDITION",
      description: "Curated pieces for the discerning individual who values quality and style.",
      bgImage: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=8",
      productImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=8",
      ctaPrimary: "View Collection",
      ctaSecondary: "Learn More",
      badge: "New Arrival"
    },
    {
      id: 3,
      title: "Craftsmanship Perfected",
      subtitle: "HERITAGE PIECES",
      description: "Celebrating generations of master artisans with our signature collection.",
      bgImage: "https://images.unsplash.com/photo-1601924638867-3a6de6b7a500?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
      productImage: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      ctaPrimary: "Discover",
      ctaSecondary: "Our Story",
      badge: "Exclusive"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-rotate slides
  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setDirection(1);
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 6000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const goToSlide = (index) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToNext = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrev = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  // Parallax effect setup
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setMousePosition({
      x: (e.clientX / window.innerWidth) * 20 - 10,
      y: (e.clientY / window.innerHeight) * 20 - 10
    });
  };

  // Text animation variants
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  return (
    <section 
      className={styles.hero}
      onMouseMove={handleMouseMove}
    >
      {/* Animated Background Slides */}
      <div className={styles.slidesContainer}>
        <AnimatePresence custom={direction}>
          <motion.div
            key={slides[currentSlide].id}
            custom={direction}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className={styles.heroBackground}
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), url(${slides[currentSlide].bgImage})`,
              transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)`
            }}
          />
        </AnimatePresence>
      </div>

      {/* Hero Content */}
      <div className={styles.heroContent}>
        <AnimatePresence custom={direction} mode='wait'>
          <motion.div
            key={slides[currentSlide].id}
            custom={direction}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={textVariants}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={styles.heroText}
          >
            <motion.h5 
              className={styles.subtitle}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {slides[currentSlide].subtitle}
            </motion.h5>
            <motion.h1 
              className={styles.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {slides[currentSlide].title}
            </motion.h1>
            <motion.p 
              className={styles.description}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              {slides[currentSlide].description}
            </motion.p>
            <motion.div 
              className={styles.ctaContainer}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={styles.primaryButton}
              >
                {slides[currentSlide].ctaPrimary} <FiArrowRight className={styles.buttonIcon} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={styles.secondaryButton}
              >
                {slides[currentSlide].ctaSecondary}
              </motion.button>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Product Highlight */}
        <AnimatePresence custom={direction}>
          <motion.div
            key={`product-${slides[currentSlide].id}`}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className={styles.productHighlight}
            style={{
              transform: `translate(${mousePosition.x * 0.3}px, ${mousePosition.y * 0.3}px)`
            }}
          >
            <div className={styles.productBadge}>
              <span>{slides[currentSlide].badge}</span>
            </div>
            <img 
              src={slides[currentSlide].productImage} 
              alt="Featured product" 
              className={styles.productImage}
            />
            <motion.div 
              className={styles.priceTag}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, delay: 1.2 }}
            >
              <span>From $1,850</span>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button className={styles.navArrowLeft} onClick={goToPrev}>
          <FiChevronLeft />
        </button>
        <button className={styles.navArrowRight} onClick={goToNext}>
          <FiChevronRight />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className={styles.slideIndicators}>
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            className={`${styles.indicator} ${index === currentSlide ? styles.active : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scrolling Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className={styles.scrollIndicator}
      >
        <div className={styles.scrollText}>Scroll to Discover</div>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className={styles.scrollLine}
        ></motion.div>
      </motion.div>
    </section>
  );
};

export default HeroPage;