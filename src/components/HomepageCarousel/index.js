
import React, { useState, useEffect } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const images = [
  'main-showcase-1.jpg',
  'main-showcase-2.jpg',
  'main-showcase-3.jpg',
  'main-showcase-4.jpg',
  'main-showcase-5.jpg',
  'main-showcase-6.jpg',
];

export default function HomepageCarousel() {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const previous = () => {
    setCurrent((prev) =>
      (prev - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.carousel}>
      {images.map((image, index) => (
        <img
          key={image}
          src={useBaseUrl(`/img/${image}`)}
          alt={`Organization showcase ${index + 1}`}
          className={`${styles.slide} ${
            index === current ? styles.active : ''
          }`}
        />
      ))}

      <button
        className={`${styles.arrow} ${styles.previous}`}
        onClick={previous}
        aria-label="Previous image"
      >
        &#10094;
      </button>

      <button
        className={`${styles.arrow} ${styles.next}`}
        onClick={next}
        aria-label="Next image"
      >
        &#10095;
      </button>

      <div className={styles.indicators}>
        {images.map((image, index) => (
          <button
            key={image}
            aria-label={`Go to slide ${index + 1}`}
            className={
              index === current
                ? styles.activeDot
                : styles.dot
            }
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </section>
  );
}
