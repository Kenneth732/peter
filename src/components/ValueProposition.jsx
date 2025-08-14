import React from 'react';
import { motion } from 'framer-motion';
import { FiTruck, FiShield, FiAward, FiCreditCard, FiHeadphones, FiGift } from 'react-icons/fi';
import styles from './ValueProposition.module.css';

const ValueProposition = () => {
  const valueItems = [
    {
      id: 1,
      icon: <FiTruck className={styles.icon} />,
      title: "Global Shipping",
      description: "Free express delivery on orders over $500 worldwide",
      animationDelay: 0.1
    },
    {
      id: 2,
      icon: <FiShield className={styles.icon} />,
      title: "Authenticity Guaranteed",
      description: "All items come with certificates of authenticity",
      animationDelay: 0.2
    },
    {
      id: 3,
      icon: <FiAward className={styles.icon} />,
      title: "Award-Winning Service",
      description: "Recognized for excellence in luxury retail",
      animationDelay: 0.3
    },
    {
      id: 4,
      icon: <FiCreditCard className={styles.icon} />,
      title: "Flexible Payment",
      description: "Multiple secure payment options available",
      animationDelay: 0.4
    },
    {
      id: 5,
      icon: <FiHeadphones className={styles.icon} />,
      title: "24/7 Concierge",
      description: "Dedicated personal shopping assistance",
      animationDelay: 0.5
    },
    {
      id: 6,
      icon: <FiGift className={styles.icon} />,
      title: "Complimentary Gifting",
      description: "Premium packaging and gift wrapping included",
      animationDelay: 0.6
    }
  ];

  return (
    <section className={styles.valueProposition}>
      <div className={styles.container}>
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={styles.sectionHeader}
        >
          <h2 className={styles.sectionTitle}>The Luxe Difference</h2>
          <p className={styles.sectionSubtitle}>Why discerning clients choose our maison</p>
        </motion.div>

        {/* Value Items Grid */}
        <div className={styles.valueGrid}>
          {valueItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: item.animationDelay }}
              viewport={{ once: true, margin: "-50px" }}
              className={styles.valueCard}
              whileHover={{ y: -5 }}
            >
              <div className={styles.iconContainer}>
                {item.icon}
              </div>
              <h3 className={styles.valueTitle}>{item.title}</h3>
              <p className={styles.valueDescription}>{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          viewport={{ once: true }}
          className={styles.trustIndicators}
        >
          <div className={styles.trustItem}>
            <span className={styles.trustNumber}>15+</span>
            <span className={styles.trustLabel}>Years in Luxury</span>
          </div>
          <div className={styles.trustItem}>
            <span className={styles.trustNumber}>98.7%</span>
            <span className={styles.trustLabel}>Client Satisfaction</span>
          </div>
          <div className={styles.trustItem}>
            <span className={styles.trustNumber}>50+</span>
            <span className={styles.trustLabel}>International Awards</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ValueProposition;