import React from 'react';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.heroSection}>
      <div className="container">
        <h1 className={styles.title}>Find Your Dream Home<br/>in Accra</h1>
        <p className={styles.subtitle}>
          Discover premium properties across Ghana&apos;s finest neighborhoods
        </p>
        <div className={styles.buttonGroup}>
          <button className="btn-gold">BROWSE PROPERTIES</button>
          <button className="btn-outline-gold">CALL US NOW</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
