import React from 'react';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.heroSection}>
      <div className="container">
        <div className={styles.heroContent}>
          
          <div className={styles.awardsBanner}>
            <span className={styles.awardsTitle}>AFRICAN PROPERTY AWARDS</span>
            <span className={styles.awardsYear}>2022-<br/>2023</span>
          </div>

          <p className={styles.subtitleTop}>
            GHANA&apos;S REAL ESTATE EXPERTS
          </p>
          <h1 className={styles.title}>
            WELCOME TO <br/>
            FAIRHAVEN <br/>
            PROPERTIES
          </h1>
          <p className={styles.subtitleBottom}>
            Discover premium homes, investment opportunities and curated neighborhoods across Accra through a refined modern property experience.
          </p>

        </div>
      </div>
    </section>
  );
};

export default Hero;
