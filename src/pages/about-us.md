---
title: About Us
description: Learn about Bridges Community House, our mission, and our commitment to inclusive community-based mental health support in San Diego.
---

import styles from './about-us.module.css';

<div className={styles.aboutSection}>

  <div className={styles.sectionHeader}>
    <h1>About Us</h1>
    {<p>Who We Are & What We Stand For</p>}
  </div>

  <div className={styles.aboutGrid}>

    {/* Left Column: Our Mission */}
    <div className={styles.missionCard}>
      <div className={styles.quoteIcon}>❝</div>

      <h2>Our Mission</h2>

      {<p className={styles.missionText}>
        To support adults (18+) facing mental health challenges by creating welcoming, community-based spaces where people can connect, learn practical life skills, and feel supported in their everyday lives.
      </p>}

      {<p className={styles.missionNote}>
        We focus on building genuine relationships, reducing isolation, and helping individuals grow with confidence and stability.
      </p>}
    </div>

    {/* Right Column: Diversity */}
    <div className={styles.commitment}>
      <h2>Our Commitment to Diversity</h2>

      {<p className={styles.commitmentIntro}>
        We are committed to serving diverse communities, including immigrants and refugees, by offering programs that respect cultural and language needs.
      </p>}

      <div className={styles.pillar}>
        <div className={styles.pillarIcon}>👥</div>
        <div>
          <h3>Community Partnerships</h3>
          {<p>
            Collaborating locally to expand access to meaningful connections.
          </p>}
        </div>
      </div>

      <div className={styles.pillar}>
        <div className={styles.pillarIcon}>♥</div>
        <div>
          <h3>Inclusive Spaces</h3>
          {<p>
            Ensuring everyone has a safe, supportive place to belong and thrive.
          </p>}
        </div>
      </div>
    </div>

  </div>
</div>
