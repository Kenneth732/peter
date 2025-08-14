

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiShoppingBag, FiHeart, FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import styles from '../styles/BestSellers.module.css';

const BestSellers = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [hoveredProduct, setHoveredProduct] = useState(null);

  // Sample product data
  const products = [
    {
      id: 1,
      name: "Prestige Chronograph",
      category: "Luxury Watches",
      price: 3850,
      rating: 4.8,
      reviewCount: 124,
      image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      isBestSeller: true,
      isTrending: false
    },
    {
      id: 2,
      name: "Celestial Diamond Necklace",
      category: "Fine Jewelry",
      price: 6250,
      rating: 4.9,
      reviewCount: 89,
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      isBestSeller: true,
      isTrending: true
    },
    {
      id: 3,
      name: "Heritage Leather Briefcase",
      category: "Accessories",
      price: 1850,
      rating: 4.7,
      reviewCount: 56,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      isBestSeller: false,
      isTrending: true
    },
    {
      id: 4,
      name: "Eternal Rose Gold Bracelet",
      category: "Fine Jewelry",
      price: 2950,
      rating: 4.6,
      reviewCount: 112,
      image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      isBestSeller: true,
      isTrending: false
    },
    {
      id: 5,
      name: "Aurora Diamond Earrings",
      category: "Fine Jewelry",
      price: 4200,
      rating: 4.9,
      reviewCount: 78,
      image: "https://images.unsplash.com/photo-1603974372035-96e2400a1d50?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      isBestSeller: false,
      isTrending: true
    },
    {
      id: 6,
      name: "Grand Tourbillon",
      category: "Luxury Watches",
      price: 12500,
      rating: 5.0,
      reviewCount: 42,
      image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      isBestSeller: true,
      isTrending: false
    }
  ];

  const filteredProducts = activeTab === 'all' 
    ? products 
    : activeTab === 'bestsellers' 
      ? products.filter(product => product.isBestSeller) 
      : products.filter(product => product.isTrending);

  return (
    <section className={styles.bestSellers}>
      <div className={styles.container}>
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={styles.sectionHeader}
        >
          <h2 className={styles.sectionTitle}>Our Most Coveted Pieces</h2>
          <p className={styles.sectionSubtitle}>Beloved by our discerning clientele</p>
          
          <div className={styles.tabs}>
            <button
              className={`${styles.tabButton} ${activeTab === 'all' ? styles.active : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All Popular
            </button>
            <button
              className={`${styles.tabButton} ${activeTab === 'bestsellers' ? styles.active : ''}`}
              onClick={() => setActiveTab('bestsellers')}
            >
              Best Sellers
            </button>
            <button
              className={`${styles.tabButton} ${activeTab === 'trending' ? styles.active : ''}`}
              onClick={() => setActiveTab('trending')}
            >
              Trending Now
            </button>
          </div>
        </motion.div>

        {/* Product Carousel */}
        <div className={styles.carousel}>
          <button className={styles.carouselButton}>
            <FiChevronLeft />
          </button>
          
          <div className={styles.productGrid}>
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true, margin: "-50px" }}
                className={styles.productCard}
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                {/* Product Badges */}
                <div className={styles.badgeContainer}>
                  {product.isBestSeller && (
                    <span className={`${styles.badge} ${styles.bestSellerBadge}`}>Bestseller</span>
                  )}
                  {product.isTrending && (
                    <span className={`${styles.badge} ${styles.trendingBadge}`}>Trending</span>
                  )}
                </div>

                {/* Product Image */}
                <div className={styles.imageContainer}>
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className={styles.productImage}
                  />

                  {/* Quick Actions */}
                  <motion.div 
                    className={styles.quickActions}
                    initial={{ opacity: 0 }}
                    animate={{ 
                      opacity: hoveredProduct === product.id ? 1 : 0,
                      y: hoveredProduct === product.id ? 0 : 10
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <button className={styles.quickActionButton}>
                      <FiShoppingBag />
                    </button>
                    <button className={styles.quickActionButton}>
                      <FiHeart />
                    </button>
                  </motion.div>
                </div>

                {/* Product Info */}
                <div className={styles.productInfo}>
                  <p className={styles.productCategory}>{product.category}</p>
                  <h3 className={styles.productName}>{product.name}</h3>
                  
                  {/* Rating */}
                  <div className={styles.ratingContainer}>
                    <div className={styles.stars}>
                      {[...Array(5)].map((_, i) => (
                        <FiStar 
                          key={i} 
                          className={`${styles.star} ${i < Math.floor(product.rating) ? styles.filled : ''}`}
                        />
                      ))}
                    </div>
                    <span className={styles.ratingText}>
                      {product.rating} ({product.reviewCount})
                    </span>
                  </div>
                  
                  <div className={styles.priceContainer}>
                    <span className={styles.currentPrice}>${product.price.toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <button className={styles.carouselButton}>
            <FiChevronRight />
          </button>
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className={styles.viewAllContainer}
        >
          <button className={styles.viewAllButton}>
            View All {activeTab === 'all' ? 'Popular' : activeTab === 'bestsellers' ? 'Best Sellers' : 'Trending'} Products
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default BestSellers;

