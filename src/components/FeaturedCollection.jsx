

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiShoppingBag, FiHeart, FiEye, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import styles from '../styles/FeaturedCollection.module.css';

const FeaturedCollection = () => {
  const [activeTab, setActiveTab] = useState('featured');
  const [hoveredProduct, setHoveredProduct] = useState(null);

  // Sample product data
const featuredProducts = [
  {
    id: 1,
    name: "Prestige Chronograph",
    category: "Luxury Watches",
    price: 3850,
    oldPrice: 4250,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    isNew: true,
    isBestSeller: false,
    description: "Swiss-made automatic movement with 42-hour power reserve, sapphire crystal, and alligator leather strap."
  },
  {
    id: 2,
    name: "Celestial Diamond Necklace",
    category: "Fine Jewelry",
    price: 6250,
    oldPrice: 0,
    image: "https://scontent-mba2-1.xx.fbcdn.net/v/t39.30808-6/486200404_9769415949770601_669042366712602723_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=127cfc&_nc_ohc=dVgNebCo4BgQ7kNvwHtmLtw&_nc_oc=AdlicrYRBpQSW1lUViSnL7IeSXnYKXDP3X_IMurPIkuuJgo5T7FN2qBXa37GPgGxHks&_nc_zt=23&_nc_ht=scontent-mba2-1.xx&_nc_gid=Be3Wwxkn2PmC8Kpx7SIJkg&oh=00_AfVgpssRX2WKiHwH2tCt85a_BxuDPxg6LY9QePUmK_V2Kg&oe=68A3D032",
    isNew: false,
    isBestSeller: true,
    description: "18k white gold necklace featuring 2.5 carats of brilliant-cut diamonds in a celestial constellation pattern."
  },
  {
    id: 3,
    name: "Heritage Leather Briefcase",
    category: "Accessories",
    price: 1850,
    oldPrice: 2200,
    image: "https://scontent-mba2-1.xx.fbcdn.net/v/t39.30808-6/486259988_9769415959770600_7748358112914254436_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=127cfc&_nc_ohc=nWpv1FFfLs0Q7kNvwFmI2bp&_nc_oc=AdmevvGcIEGaA1n4Ij27R4F9DANpZNHoTaRt4_iZHyyxPUW2G00ugi9hzOEB3yETLMA&_nc_zt=23&_nc_ht=scontent-mba2-1.xx&_nc_gid=T3fNqNk67bIoEP9g0Ahgkw&oh=00_AfVz10LikW_kayHdEsqckdLdPXwjxjFbaezEpm2rp-y8wg&oe=68A3BF38",
    isNew: true,
    isBestSeller: false,
    description: "Handcrafted from full-grain Italian leather with brass hardware and suede-lined interior compartments."
  },
  {
    id: 4,
    name: "Eternal Rose Gold Bracelet",
    category: "Fine Jewelry",
    price: 2950,
    oldPrice: 0,
    image: "https://scontent-mba2-1.xx.fbcdn.net/v/t39.30808-6/486568864_9769415943103935_5537248250571605908_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=127cfc&_nc_ohc=xpXmp1FNvy4Q7kNvwEHXOUh&_nc_oc=Adm7jyvQdqFAB1hpWwGIlklGZ7QJI6bWVXGoCP8dlI9voI9cJ7vUAaXlE517fH4-TSs&_nc_zt=23&_nc_ht=scontent-mba2-1.xx&_nc_gid=88YPhR_zoQgXVeyy2GxiTA&oh=00_AfUC1BoTqliyv-Cxa2EHJttkg1T0pofZ_SxOFSokcUvSOA&oe=68A3A1AF",
    isNew: false,
    isBestSeller: true,
    description: "18k rose gold bangle bracelet with a delicate diamond-accented clasp, adjustable sizing."
  },
  {
    id: 9,
    name: "Royal Oak Perpetual Calendar",
    category: "Luxury Watches",
    price: 89500,
    oldPrice: 92500,
    image: "https://scontent-mba2-1.xx.fbcdn.net/v/t39.30808-6/486451479_9769415626437300_1631720372510140537_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=127cfc&_nc_ohc=pKTtY61wpYoQ7kNvwGhi8Vk&_nc_oc=AdmNieY_dVcd2h-BN7B6Bz_uN5wpHrBkQ5YFg-LFpPM5TdFsbrL-nSgAXRlR3-mMfvA&_nc_zt=23&_nc_ht=scontent-mba2-1.xx&_nc_gid=s697hYgbnXtHq9tbCj9Rmw&oh=00_AfUaQPsOa1fuLItqeKbaa0ww3ilf7FPjECVb88UZHz6jdQ&oe=68A3BB5F",
    isNew: false,
    isBestSeller: true,
    description: "Ultra-thin perpetual calendar with moonphase display in 18k white gold, limited edition of 50 pieces."
  },
  {
    id: 10,
    name: "Couture Evening Clutch",
    category: "Accessories",
    price: 3200,
    oldPrice: 0,
    image: "https://scontent-mba2-1.xx.fbcdn.net/v/t39.30808-6/486812002_9769415636437299_8159388463061503562_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=127cfc&_nc_ohc=EFONbJR_bW0Q7kNvwGZDcsu&_nc_oc=AdmtNgiEMdC0WlKI7uCyZyvmuYgrmhKPNYn6nzDM_DOIoMNNTI3pKhkPnnro1Xf1JWU&_nc_zt=23&_nc_ht=scontent-mba2-1.xx&_nc_gid=QEO8uIFYJFtBMHQPzvt0aQ&oh=00_AfX9ZZGJv_BT3FeyxirdWiHyVYmZSsM24foDtA52DrvzpA&oe=68A39C92",
    isNew: true,
    isBestSeller: false,
    description: "Hand-beaded silk clutch with 24k gold thread embroidery and mother-of-pearl clasp."
  }
];

const newArrivals = [
  {
    id: 5,
    name: "Ladies Yellow Tracksuits For",
    category: "Ladies Yellow Tracksuits For",
    price: 800,
    oldPrice: 0,
    image: "https://scontent-mba2-1.xx.fbcdn.net/v/t1.6435-9/75456928_2746452715400328_7808027905908277248_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=127cfc&_nc_ohc=LQ_7vpM24iMQ7kNvwEaBHxJ&_nc_oc=AdmnRUM441rfafxOKmLRFVkxAa65FniI8V11J7XdSozRUUU8SB0BAvIbhKXzRZao0CY&_nc_zt=23&_nc_ht=scontent-mba2-1.xx&_nc_gid=WQ5WdZ_P2hCp2gMEsTf81w&oh=00_AfUDieo24ehg_d2aYBwfA1n3bEE34Pmkmu6aOCYOVnRbLw&oe=68C54380",
    isNew: true,
    isBestSeller: false,
    description: "adies stylish tracksuits for sale. you can buy this tracksuit from our store today. Available in all sizes and different colours ."
  },
  {
    id: 6,
    name: "Allegra K Women's Peter Pan Collar Contrast",
    category: "Ladies Allegra K Women's Peter Pan Collar Contrast Printed A-Line Short Dresses",
    price: 1200,
    oldPrice: 0,
    image: "https://scontent-mba2-1.xx.fbcdn.net/v/t1.6435-9/73458799_2746452692066997_8537030460453158912_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=127cfc&_nc_ohc=M9cYVZW6c9QQ7kNvwHZ-tS1&_nc_oc=Adk_7tX5Wx59B4t8qRwOWEHru7nXmE9iSvmMQIQxLmRz-OryOGoClbrfm8M7eqHnAqs&_nc_zt=23&_nc_ht=scontent-mba2-1.xx&_nc_gid=aLPFl2QEDc8JqTBBHo404g&oh=00_AfVmdbJWJGr_d0syzVwIam96WOa3LyCxfhYOtR5Us11r-A&oe=68C56CF0",
    isNew: true,
    isBestSeller: false,
    description: "Regular Fit, Peter Pan Collar, Long Sleeves, Contrast Collar And Cuffs, A Line"
  },
  {
    id: 7,
    name: "Men Diagonal Patch Button Up",
    category: "Men Diagonal Patch Button Up",
    price: 1000,
    oldPrice: 0,
    image: "https://scontent-mba2-1.xx.fbcdn.net/v/t1.6435-9/67873551_2575687315810203_3728855666828247040_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=Luc_mmiAeW4Q7kNvwFle5h_&_nc_oc=AdlM9WqQD6S1TAUSGTINp6eGFxDOEvaY0MVAI2Ul1W4svjM0gA5p-wyp0-XvF5n04lI&_nc_zt=23&_nc_ht=scontent-mba2-1.xx&_nc_gid=aDQmEbUVEGR0IXtoT9UdjQ&oh=00_AfWM-AW5SJ1LUPOjykICv8bZiZndBCoEn5vfOm0x9g7TWQ&oe=68C567A0",
    isNew: true,
    isBestSeller: false,
    description: "Men's White Button up Dress Shirt with Diagonal Patches. Handmade, In-house with African Wax Cotton Fabric."
  },
  {
    id: 8,
    name: "House of Sunny White Moon",
    category: "Ladies House of Sunny Blue Moon",
    price: 1600,
    oldPrice: 0,
    image: "https://scontent-mba2-1.xx.fbcdn.net/v/t1.6435-9/70656947_2786824138029852_6971338920546009088_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=127cfc&_nc_ohc=GZdlPBKxV6YQ7kNvwHjwTa8&_nc_oc=AdnEUGOwNjBv8ajWkT-RD9JSEsUoLX4Tw7Dxsdk7gUylCj63JVkxMkOA6yuw2Bx-HdE&_nc_zt=23&_nc_ht=scontent-mba2-1.xx&_nc_gid=eVfLXqGAEEoNmUc9La91VQ&oh=00_AfXTzUJPQkAoi-yiCl16IcbcZiS2i8Njgyp6xjjHX6-eWw&oe=68C5451D",
    isNew: true,
    isBestSeller: false,
    description: "Minimalist platinum cufflinks with a subtle brushed finish, presented in velvet gift box."
  },
  {
    id: 11,
    name: "Imperial Pearl Strand",
    category: "Fine Jewelry",
    price: 7800,
    oldPrice: 0,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e",
    isNew: true,
    isBestSeller: false,
    description: "42-inch strand of AAA-grade South Sea pearls with 18k gold and diamond clasp."
  },
  {
    id: 12,
    name: "Vintage Cognac Travel Case",
    category: "Accessories",
    price: 2450,
    oldPrice: 2800,
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91",
    isNew: true,
    isBestSeller: false,
    description: "Hand-stitched cognac-colored leather travel case with monogramming service available."
  },
  {
    id: 13,
    name: "Lumière Diamond Ring",
    category: "Fine Jewelry",
    price: 18500,
    oldPrice: 0,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e",
    isNew: true,
    isBestSeller: true,
    description: "5.2 carat emerald-cut center diamond with tapered baguette side stones in platinum setting."
  },
  {
    id: 14,
    name: "Horizon GMT Worldtimer",
    category: "Luxury Watches",
    price: 22500,
    oldPrice: 0,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49",
    isNew: true,
    isBestSeller: false,
    description: "Automatic GMT movement with 24-hour world time display and 200m water resistance."
  }
];

  const productsToShow = activeTab === 'featured' ? featuredProducts : newArrivals;

  return (
    <section className={styles.featuredCollection}>
      <div className={styles.container}>
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={styles.sectionHeader}
        >
          <h2 className={styles.sectionTitle}>Curated Collections</h2>
          <p className={styles.sectionSubtitle}>Discover our most exquisite pieces</p>
          
          <div className={styles.tabs}>
            <button
              className={`${styles.tabButton} ${activeTab === 'featured' ? styles.active : ''}`}
              onClick={() => setActiveTab('featured')}
            >
              Featured
            </button>
            <button
              className={`${styles.tabButton} ${activeTab === 'new' ? styles.active : ''}`}
              onClick={() => setActiveTab('new')}
            >
              New Arrivals
            </button>
          </div>
        </motion.div>

        {/* Product Grid */}
        <div className={styles.productGrid}>
          {productsToShow.map((product) => (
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
                {product.isNew && (
                  <span className={`${styles.badge} ${styles.newBadge}`}>New</span>
                )}
                {product.isBestSeller && (
                  <span className={`${styles.badge} ${styles.bestSellerBadge}`}>Bestseller</span>
                )}
                {product.oldPrice > 0 && (
                  <span className={`${styles.badge} ${styles.saleBadge}`}>
                    {Math.round((1 - product.price / product.oldPrice) * 100)}% Off
                  </span>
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
                  <button className={styles.quickActionButton}>
                    <FiEye />
                  </button>
                </motion.div>
              </div>

              {/* Product Info */}
              <div className={styles.productInfo}>
                <p className={styles.productCategory}>{product.category}</p>
                <h3 className={styles.productName}>{product.name}</h3>
                <div className={styles.priceContainer}>
                  <span className={styles.currentPrice}>${product.price.toLocaleString()}</span>
                  {product.oldPrice > 0 && (
                    <span className={styles.oldPrice}>${product.oldPrice.toLocaleString()}</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className={styles.navigation}>
          <button className={styles.navButton}>
            <FiChevronLeft />
          </button>
          <button className={styles.navButton}>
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
            View All {activeTab === 'featured' ? 'Featured' : 'New Arrivals'}
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedCollection;


