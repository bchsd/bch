
import React from 'react';
import OriginalFooter from '@theme-original/Footer';
import styles from './styles.module.css';

export default function Footer() {
  return (
    <>
      <OriginalFooter />

      <div className={styles.socialFooter}>
        <div className={styles.container}>
          <div className={styles.socialLinks}>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              f
            </a>

            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
            >
              x
            </a>

            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              i
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
