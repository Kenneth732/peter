import React, { useState, useEffect } from 'react';
import { FiSearch, FiUser, FiHeart, FiShoppingCart, FiMenu, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import styles from '../styles/Navbar.module.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [cartItemsCount, setCartItemsCount] = useState(5); // Example count
  const [wishlistCount, setWishlistCount] = useState(2); // Example count

  // Categories for dropdown
  const categories = [
    { id: 1, name: 'New Arrivals', href: '/new-arrivals' },
    { id: 2, name: 'Luxury Watches', href: '/watches' },
    { id: 3, name: 'Fine Jewelry', href: '/jewelry' },
    { id: 4, name: 'Designer Bags', href: '/bags' },
    { id: 5, name: 'Accessories', href: '/accessories' },
  ];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Search functionality would go here
    console.log('Searching for:', searchQuery);
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      {/* Top Announcement Bar */}
      <div className={styles.announcementBar}>
        <p>Free worldwide shipping on all orders over $500</p>
      </div>

      {/* Main Navigation */}
      <nav className={styles.nav}>
        <div className={styles.navContainer}>
          {/* Left Side - Logo */}
          <div className={styles.logoContainer}>
            <Link to="/" className={styles.logo}>
              PETTER<span>STORE</span>
            </Link>
          </div>

          {/* Center - Desktop Navigation */}
          <ul className={styles.desktopNav}>
            <li className={styles.navItem}>
              <Link to="/" className={styles.navLink}>
                Home
              </Link>
            </li>
            <li className={`${styles.navItem} ${styles.hasDropdown}`}>
              <Link to="/shop" className={styles.navLink}>
                Shop
              </Link>
              <div className={styles.dropdown}>
                <div className={styles.dropdownContent}>
                  {categories.map((category) => (
                    <Link key={category.id} to={category.href} className={styles.dropdownLink}>
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>
            </li>
            <li className={styles.navItem}>
              <Link to="/collections" className={styles.navLink}>
                Collections
              </Link>
            </li>
            <li className={styles.navItem}>
              <Link to="/about" className={styles.navLink}>
                About
              </Link>
            </li>
            <li className={styles.navItem}>
              <Link to="/contact" className={styles.navLink}>
                Contact
              </Link>
            </li>
          </ul>

          {/* Right Side - Icons */}
          <div className={styles.iconContainer}>
            <button className={styles.iconButton} onClick={toggleSearch} aria-label="Search">
              <FiSearch className={styles.icon} />
            </button>
            <Link to="/account" className={styles.iconButton} aria-label="Account">
              <FiUser className={styles.icon} />
            </Link>
            <Link to="/wishlist" className={styles.iconButton} aria-label="Wishlist">
              <div className={styles.iconWithBadge}>
                <FiHeart className={styles.icon} />
                {wishlistCount > 0 && <span className={styles.badge}>{wishlistCount}</span>}
              </div>
            </Link>
            <Link to="/cart" className={styles.iconButton} aria-label="Cart">
              <div className={styles.iconWithBadge}>
                <FiShoppingCart className={styles.icon} />
                {cartItemsCount > 0 && <span className={styles.badge}>{cartItemsCount}</span>}
              </div>
            </Link>
            <button
              className={`${styles.mobileMenuButton} ${styles.iconButton}`}
              onClick={toggleMobileMenu}
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <FiX className={styles.icon} /> : <FiMenu className={styles.icon} />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className={styles.mobileSearch}
            >
              <form onSubmit={handleSearch} className={styles.searchForm}>
                <input
                  type="text"
                  placeholder="Search for luxury items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={styles.searchInput}
                />
                <button type="submit" className={styles.searchSubmit}>
                  <FiSearch className={styles.icon} />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'tween' }}
              className={styles.mobileMenu}
            >
              <div className={styles.mobileMenuHeader}>
                <button onClick={toggleMobileMenu} className={styles.closeButton}>
                  <FiX className={styles.icon} />
                </button>
              </div>
              <ul className={styles.mobileNav}>
                <li className={styles.mobileNavItem}>
                  <Link to="/" className={styles.mobileNavLink} onClick={toggleMobileMenu}>
                    Home
                  </Link>
                </li>
                <li className={styles.mobileNavItem}>
                  <Link to="/shop" className={styles.mobileNavLink} onClick={toggleMobileMenu}>
                    Shop
                  </Link>
                  <ul className={styles.mobileSubmenu}>
                    {categories.map((category) => (
                      <li key={category.id} className={styles.mobileSubmenuItem}>
                        <Link
                          to={category.href}
                          className={styles.mobileSubmenuLink}
                          onClick={toggleMobileMenu}
                        >
                          {category.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
                <li className={styles.mobileNavItem}>
                  <Link to="/collections" className={styles.mobileNavLink} onClick={toggleMobileMenu}>
                    Collections
                  </Link>
                </li>
                <li className={styles.mobileNavItem}>
                  <Link to="/about" className={styles.mobileNavLink} onClick={toggleMobileMenu}>
                    About
                  </Link>
                </li>
                <li className={styles.mobileNavItem}>
                  <Link to="/contact" className={styles.mobileNavLink} onClick={toggleMobileMenu}>
                    Contact
                  </Link>
                </li>
              </ul>
              <div className={styles.mobileMenuFooter}>
                <div className={styles.mobileMenuActions}>
                  <Link to="/account" className={styles.mobileMenuAction} onClick={toggleMobileMenu}>
                    <FiUser className={styles.icon} />
                    <span>My Account</span>
                  </Link>
                  <Link to="/wishlist" className={styles.mobileMenuAction} onClick={toggleMobileMenu}>
                    <FiHeart className={styles.icon} />
                    <span>Wishlist ({wishlistCount})</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;