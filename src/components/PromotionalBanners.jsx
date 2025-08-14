import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import styles from '../styles/PromotionalBanners.module.css';

const PromotionalBanners = () => {
  // Banner data
  const banners = [
    {
      id: 1,
      title: "Summer Collection",
      subtitle: "New Arrivals",
      description: "Discover our exclusive summer pieces",
      image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      ctaText: "Shop Now",
      link: "/summer-collection",
      variant: "light",
      textPosition: "left"
    },
    {
      id: 2,
      title: "Luxury Timepieces",
      subtitle: "Up to 30% Off",
      description: "Select watches from our heritage collection",
      image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      ctaText: "Explore Watches",
      link: "/watches",
      variant: "dark",
      textPosition: "right"
    },
    {
      id: 3,
      title: "Fine Jewelry",
      subtitle: "Limited Edition",
      description: "Handcrafted pieces for the discerning collector",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      ctaText: "View Collection",
      link: "/jewelry",
      variant: "light",
      textPosition: "center"
    }
  ];

  return (
    <section className={styles.promotionalBanners}>
      <div className={styles.container}>
        {/* Main Promotional Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={`${styles.mainBanner} ${styles[banners[0].variant]}`}
          style={{ backgroundImage: `url(${banners[0].image})` }}
        >
          <div className={`${styles.bannerContent} ${styles[banners[0].textPosition]}`}>
            <h3 className={styles.bannerSubtitle}>{banners[0].subtitle}</h3>
            <h2 className={styles.bannerTitle}>{banners[0].title}</h2>
            <p className={styles.bannerDescription}>{banners[0].description}</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={styles.bannerButton}
            >
              {banners[0].ctaText} <FiArrowRight className={styles.buttonIcon} />
            </motion.button>
          </div>
        </motion.div>

        {/* Secondary Banners */}
        <div className={styles.secondaryBanners}>
          {banners.slice(1).map((banner) => (
            <motion.div
              key={banner.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={`${styles.secondaryBanner} ${styles[banner.variant]}`}
              style={{ backgroundImage: `url(${banner.image})` }}
            >
              <div className={`${styles.bannerContent} ${styles[banner.textPosition]}`}>
                <h3 className={styles.bannerSubtitle}>{banner.subtitle}</h3>
                <h2 className={styles.bannerTitle}>{banner.title}</h2>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={styles.bannerButton}
                >
                  {banner.ctaText} <FiArrowRight className={styles.buttonIcon} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromotionalBanners;