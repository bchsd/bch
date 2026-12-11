---
title: Donation
description: Support Bridges Community House and help provide community-based mental health support, life skills training, and meaningful connections for adults in San Diego.
---

import styles from './donation.module.css';
import ConvergePayButton from '@site/src/components/ConvergePayButton';

<div className={styles.donationSection}>

  <div className={styles.donationHeader}>
    <h1>Support Our Mission</h1>

    {<p>
      Your support helps us continue our mission and make a meaningful impact in our community. Every contribution, big or small, strengthens the work we do and brings us closer to creating lasting change.
    </p>}
  </div>

  <div className={styles.donationContent}>

    {<p className={styles.recurringText}>
      <strong>Make a Difference</strong>
    </p>}

    {<p>
      Help Bridges Community House continue creating welcoming spaces,
      building relationships, and supporting adults facing mental
      health challenges.
    </p>}

    <!-- <div className={styles.recurringOption}>
      <label>
        <input
          id="recurring"
          type="checkbox"
        />
        <span>
          Click here to set up a secure monthly recurring donation.
        </span>
      </label>
    </div> -->

    <div style={{ textAlign: 'center' }}>
      <ConvergePayButton />
    </div>

    {<p className={styles.thankYou}>
      Thank you for supporting Bridges Community House!
    </p>}

  </div>
</div>
