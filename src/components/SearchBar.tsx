import React from 'react';
import styles from './SearchBar.module.css';

const SearchBar = () => {
  return (
    <div className={`container`}>
      <div className={styles.searchContainer}>
        <form className={styles.searchForm}>
          <div className={styles.inputGroup}>
            <label className={styles.label}>PROPERTY TYPE</label>
            <select className={styles.select}>
              <option>All Types</option>
              <option>House</option>
              <option>Apartment</option>
              <option>Land</option>
            </select>
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label}>LOCATION</label>
            <select className={styles.select}>
              <option>All Locations</option>
              <option>Accra</option>
              <option>Tema</option>
              <option>Kumasi</option>
            </select>
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label}>MIN PRICE (GH₵)</label>
            <input type="number" placeholder="0" className={styles.input} />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label}>MAX PRICE (GH₵)</label>
            <input type="number" placeholder="Any" className={styles.input} />
          </div>
          <div className={styles.inputGroup}>
            <button type="submit" className={`btn-gold ${styles.searchBtn}`}>
              SEARCH
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SearchBar;
