import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContainer}`}>
        <div className={styles.logoArea}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <Image 
              src="/logo.png" 
              alt="FairHaven Properties Logo" 
              width={60} 
              height={60} 
              className={styles.logoImage}
            />
            <div className={styles.logoTextContainer}>
              <span className={styles.logoTitle}>FAIRHAVEN<br/>PROPERTIES</span>
              <span className={styles.logoSubtitle}>PRIME REAL ESTATE</span>
            </div>
          </Link>
        </div>
        <nav className={styles.nav}>
          <Link href="/" className={styles.navLink}>HOME</Link>
          <Link href="/about" className={styles.navLink}>ABOUT US</Link>
          <Link href="/services" className={styles.navLink}>OUR SERVICES</Link>
          <Link href="/properties" className={styles.navLink}>PROPERTIES</Link>
          <Link href="/blog" className={styles.navLink}>BLOG</Link>
          <Link href="/careers" className={styles.navLink}>CAREERS</Link>
          <Link href="/contact" className={styles.navLink}>CONTACT US</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
