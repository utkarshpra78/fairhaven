import React from 'react';
import styles from './AboutUs.module.css';

const AboutUs = () => {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className={styles.title}>About FairHaven Properties</h2>
        <p className={styles.subtitle}>
          Your Trusted Partner in Real Estate Excellence
        </p>
        <p className={styles.content}>
          Welcome to <span className={styles.highlight}>FairHaven Properties</span>, your premier real estate partner in Accra, Ghana. We are a trusted and dedicated real estate company committed to providing exceptional services to clients looking to buy, sell, or rent properties across Ghana&apos;s most sought-after locations.
        </p>
      </div>
    </section>
  );
};

export default AboutUs;
