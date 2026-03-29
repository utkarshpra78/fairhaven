import React from 'react';
import styles from './FeaturedProperties.module.css';

const FeaturedProperties = () => {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className={styles.title}>Featured Properties</h2>
        <p className={styles.subtitle}>
          Handpicked selection of the finest properties in Accra
        </p>
        {/* Placeholder for future property cards */}
      </div>
    </section>
  );
};

export default FeaturedProperties;
