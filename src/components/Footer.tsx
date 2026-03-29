import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <h2 className={styles.title}>Contact Us</h2>
        <p className={styles.subtitle}>Get in touch with our team today</p>

        <div className={styles.contactCard}>
          <div className={styles.contactItem}>
            <div className={styles.contactLabel}>
              📍 Visit Our Office
            </div>
            <div className={styles.contactText}>
              No C95. Rosewood Street, Tseaddo, Accra
            </div>
          </div>

          <div className={styles.contactItem}>
            <div className={styles.contactLabel}>
              📞 Call Us
            </div>
            <div className={styles.contactText}>
              +233 54 700 8503
            </div>
          </div>

          <div className={styles.contactItem}>
            <div className={styles.contactLabel}>
              ✉️ Email Us
            </div>
            <div className={styles.contactText}>
              fairhavenmail@gmail.com
            </div>
          </div>
        </div>

        <p className={styles.availability}>
          Our team is available Monday to Saturday, 9:00 AM - 6:00 PM
        </p>

        <div className={styles.buttonContainer}>
          <button className="btn-gold">BROWSE PROPERTIES</button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
