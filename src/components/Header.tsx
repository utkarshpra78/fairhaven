import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContainer}`}>
        <div className={styles.logoArea}>
          {/* We assume logo.png is in public folder. Adjusting width and height. */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <Image 
              src="/logo.png" 
              alt="FairHaven Properties Logo" 
              width={40} 
              height={40} 
              className={styles.logoImage}
            />
            <span className={styles.logoText}>FAIRHAVEN PROPERTIES</span>
          </Link>
        </div>
        <nav className={styles.nav}>
          <Link href="/" className={styles.navLink}>Home</Link>
          <Link href="/properties" className={styles.navLink}>Properties</Link>
          <Link href="/about" className={styles.navLink}>About</Link>
          <Link href="/contact" className={styles.navLink}>Contact</Link>
          <button className="btn-gold">Agent Login</button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
