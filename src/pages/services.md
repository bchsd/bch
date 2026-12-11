---
title: Services
description: Explore Bridges Community House programs, including social connection, ESL classes, citizenship support, employment, cooking, and digital skills in San Diego.
---

import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './services.module.css';

<div className={styles.servicesPage}>

  {/* Page introduction */}
  <header className={styles.pageHeader}>
    <h1>Our Services</h1>
    {<p>
      Programs that help individuals build skills, confidence, and belonging.
      Discover opportunities to connect, learn, and grow together.
    </p>}
  </header>

  {/* Service overview */}
  <section className={styles.overview}>
    <div className={styles.serviceGrid}>

      <a href="#social-connection" className={styles.serviceCard}>
        <span className={styles.cardIcon}>♧</span>
        <h2>Social Connection</h2>
        {<p>Build friendships and connect.</p>}
      </a>

      <a href="#esl-classes" className={styles.serviceCard}>
        <span className={styles.cardIcon}>文</span>
        <h2>ESL Classes</h2>
        {<p>Learn English at your own pace.</p>}
      </a>

      <a href="#citizenship" className={styles.serviceCard}>
        <span className={styles.cardIcon}>✓</span>
        <h2>Citizenship</h2>
        {<p>Get help preparing to apply.</p>}
      </a>

      <a href="#employment" className={styles.serviceCard}>
        <span className={styles.cardIcon}>▣</span>
        <h2>Employment</h2>
        {<p>Build skills and find work.</p>}
      </a>

      <a href="#cooking" className={styles.serviceCard}>
        <span className={styles.cardIcon}>♨</span>
        <h2>Cooking</h2>
        {<p>Cook, share, and learn together.</p>}
      </a>

      <a href="#digital-skills" className={styles.serviceCard}>
        <span className={styles.cardIcon}>⌘</span>
        <h2>Digital Skills</h2>
        {<p>Learn computers and online tools.</p>}
      </a>

    </div>
  </section>

  {/* Detailed program showcases */}
  <section className={styles.programs}>

    <div className={styles.programRow} id="social-connection">
      <div className={styles.programImage}>
        <img
          src={useBaseUrl('/img/main-showcase-1.jpg')}
          alt="Community members participating in social activities"
          loading="lazy"
        />
      </div>
      <div className={styles.programContent}>
        <span className={styles.programNumber}>01 — COMMUNITY</span>
        <h2>Social Connection</h2>
        {<p>
          Build friendships, reduce isolation, and strengthen community
          through peer mentorship, intergenerational activities, and
          meaningful social engagement.
        </p>}
      </div>
    </div>

    <div className={`${styles.programRow} ${styles.reverse}`} id="esl-classes">
      <div className={styles.programImage}>
        <img
          src={useBaseUrl('/img/main-showcase-2.jpg')}
          alt="Participants learning English together"
          loading="lazy"
        />
      </div>
      <div className={styles.programContent}>
        <span className={styles.programNumber}>02 — LANGUAGE</span>
        <h2>ESL Classes</h2>
        {<p>
          Learn English through beginner, intermediate, and
          conversation-focused classes designed to support
          participants at different language levels.
        </p>}
      </div>
    </div>

    <div className={styles.programRow} id="citizenship">
      <div className={styles.programImage}>
        <img
          src={useBaseUrl('/img/main-showcase-3.jpg')}
          alt="Citizenship education and preparation activities"
          loading="lazy"
        />
      </div>
      <div className={styles.programContent}>
        <span className={styles.programNumber}>03 — OPPORTUNITY</span>
        <h2>Citizenship Support</h2>
        {<p>
          Receive personalized guidance and small-group support
          to prepare for the citizenship process with confidence.
        </p>}
      </div>
    </div>

    <div className={`${styles.programRow} ${styles.reverse}`} id="employment">
      <div className={styles.programImage}>
        <img
          src={useBaseUrl('/img/main-showcase-4.jpg')}
          alt="Participants developing employment and computer skills"
          loading="lazy"
        />
      </div>
      <div className={styles.programContent}>
        <span className={styles.programNumber}>04 — CAREER</span>
        <h2>Employment Support</h2>
        {<p>
          Develop job-ready skills through computer training,
          online applications, workplace communication,
          resume writing, and interview preparation.
        </p>}
      </div>
    </div>

    <div className={styles.programRow} id="cooking">
      <div className={styles.programImage}>
        <img
          src={useBaseUrl('/img/main-showcase-5.jpg')}
          alt="Community cooking and practical life skills activities"
          loading="lazy"
        />
      </div>
      <div className={styles.programContent}>
        <span className={styles.programNumber}>05 — LIFE SKILLS</span>
        <h2>Cooking &amp; Life Skills</h2>
        {<p>
          Share practical knowledge, learn everyday skills,
          and connect across generations through hands-on
          cooking and community activities.
        </p>}
      </div>
    </div>

    <div className={`${styles.programRow} ${styles.reverse}`} id="digital-skills">
      <div className={styles.programImage}>
        <img
          src={useBaseUrl('/img/main-showcase-6.jpg')}
          alt="Participants learning digital skills and technology"
          loading="lazy"
        />
      </div>
      <div className={styles.programContent}>
        <span className={styles.programNumber}>06 — TECHNOLOGY</span>
        <h2>Digital Skills</h2>
        {<p>
          Learn to use computers, smartphones, email, and
          online services with confidence for everyday life and work.
        </p>}
      </div>
    </div>

  </section>

  {/* Closing call to action */}
  <section className={styles.callToAction}>
    <h2>Everyone deserves a place to belong.</h2>
    {<p>
      Discover how Bridges Community House helps adults build
      relationships, develop skills, and become part of a
      supportive community.
    </p>}
    <Link
      className="button button--primary button--lg"
      to="/contact-us"
    >
      Contact Us
    </Link>
  </section>

</div>
