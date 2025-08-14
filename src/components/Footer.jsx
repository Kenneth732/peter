import React from 'react';
import { motion } from 'framer-motion';
import { FiInstagram, FiTwitter, FiFacebook, FiLinkedin, FiCreditCard } from 'react-icons/fi';
import styles from '../styles/Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Main Footer Content */}
        <div className={styles.mainFooter}>
          {/* Brand Column */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className={styles.brandColumn}
          >
            <h2 className={styles.logo}>PETTER<span>STORE</span></h2>
            <p className={styles.brandDescription}>
              Curating the finest in luxury goods since 2010. Our commitment to excellence 
              and attention to detail defines every piece in our collection.
            </p>
            <div className={styles.socialLinks}>
              <a href="#" aria-label="Instagram" className={styles.socialLink}>
                <FiInstagram />
              </a>
              <a href="#" aria-label="Twitter" className={styles.socialLink}>
                <FiTwitter />
              </a>
              <a href="#" aria-label="Facebook" className={styles.socialLink}>
                <FiFacebook />
              </a>
              <a href="#" aria-label="LinkedIn" className={styles.socialLink}>
                <FiLinkedin />
              </a>
            </div>
          </motion.div>

          {/* Links Columns */}
          <div className={styles.linksColumns}>
            {/* Quick Links */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className={styles.linksColumn}
            >
              <h3 className={styles.columnTitle}>Quick Links</h3>
              <ul className={styles.linksList}>
                <li><a href="#" className={styles.link}>Home</a></li>
                <li><a href="#" className={styles.link}>Shop</a></li>
                <li><a href="#" className={styles.link}>Collections</a></li>
                <li><a href="#" className={styles.link}>About Us</a></li>
                <li><a href="#" className={styles.link}>Contact</a></li>
              </ul>
            </motion.div>

            {/* Customer Service */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className={styles.linksColumn}
            >
              <h3 className={styles.columnTitle}>Customer Service</h3>
              <ul className={styles.linksList}>
                <li><a href="#" className={styles.link}>FAQs</a></li>
                <li><a href="#" className={styles.link}>Shipping & Returns</a></li>
                <li><a href="#" className={styles.link}>Store Policy</a></li>
                <li><a href="#" className={styles.link}>Payment Methods</a></li>
                <li><a href="#" className={styles.link}>Product Care</a></li>
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className={styles.linksColumn}
            >
              <h3 className={styles.columnTitle}>Contact Us</h3>
              <ul className={styles.linksList}>
                <li className={styles.contactItem}>
                  Nairobi<br />
                  Isili
                </li>
                <li className={styles.contactItem}>
                  Phone: +254 725 911177
                </li>
                <li className={styles.contactItem}>
                  Email: petstars330@gmail.com
                </li>
                <li className={styles.contactItem}>
                  Mon-Fri: 9AM - 6PM EST
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className={styles.footerBottom}>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className={styles.paymentMethods}
          >
            <FiCreditCard className={styles.paymentIcon} />
            <span>We accept:</span>
            <div className={styles.paymentIcons}>
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visa/visa-original.svg" alt="Visa" />
              <img src="https://cdn.jsdelivr.net/gh/devicon/devicon/icons/mastercard/mastercard-original.svg" alt="Mastercard" />
              <img src="https://cdn.jsdelivr.net/gh/devicon/devicon/icons/apple/apple-original.svg" alt="Apple Pay" />
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/paypal/paypal-original.svg" alt="PayPal" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className={styles.copyright}
          >
            <p>&copy; {currentYear} LuxeStore. All rights reserved.</p>
            <div className={styles.legalLinks}>
              <a href="#" className={styles.legalLink}>Privacy Policy</a>
              <a href="#" className={styles.legalLink}>Terms of Service</a>
              <a href="#" className={styles.legalLink}>Cookie Policy</a>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;