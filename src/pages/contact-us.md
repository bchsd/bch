---
title: Contact Us
description: Contact Bridges Community House in San Diego, California. Reach us by email, phone, or visit our community location.
---

import Link from '@docusaurus/Link';
import styles from './contact-us.module.css';

<div className={styles.contactPage}>

  {/* Page Header */}
  <header className={styles.pageHeader}>
    <h1>Contact Us</h1>
    {<p>
      Have questions or need support? We're here to help.
      Reach out to us or visit Bridges Community House.
    </p>}
  </header>

  {/* Contact Information */}
  <section className={styles.contactContainer}>

    <div className={styles.contactHeader}>
      <h2>Have questions or need support?</h2>
      {<p>We're here to help Monday – Friday, 9 AM – 5 PM PST.</p>}
    </div>

    <div className={styles.contactGrid}>

      {/* Email */}
      <div className={styles.contactItem}>
        <div className={styles.contactIcon}>✉</div>
        <div>
          <h3>Email</h3>
          <Link to="mailto:bridgescommunityhouse@gmail.com">
            {'bridgescommunityhouse@gmail.com'}
          </Link>
        </div>
      </div>

      {/* Phone */}
      <div className={styles.contactItem}>
        <div className={styles.contactIcon}>☎</div>
        <div>
          <h3>Phone</h3>
          <Link to="tel:+18583308172">
            {'(858) 330-8172'}
          </Link>
        </div>
      </div>

      {/* Address */}
      <div className={styles.contactItem}>
        <div className={styles.contactIcon}>⌖</div>
        <div>
          <h3>Address</h3>
          {<p>
            9504 Carroll Canyon Rd,
            <br />
            San Diego, CA 92126
          </p>}
          <Link
            to="https://www.google.com/maps/search/?api=1&query=9504+Carroll+Canyon+Rd+San+Diego+CA+92126"
            target="_blank"
            rel="noopener noreferrer"
          >
            {'Get Directions →'}
          </Link>
        </div>
      </div>

      {/* Business Hours */}
      <div className={styles.contactItem}>
        <div className={styles.contactIcon}>◷</div>
        <div>
          <h3>Business Hours</h3>
          {<p>Monday – Friday</p>}
          {<p>9:00 AM – 5:00 PM PST</p>}
          <span className={styles.hoursNote}>
            Closed Saturday & Sunday
          </span>
        </div>
      </div>

    </div>

    {/* Email Button */}
    <div className={styles.contactAction}>
      {<p>We look forward to hearing from you!</p>}
      <Link
        className="button button--primary button--lg"
        to="mailto:bridgescommunityhouse@gmail.com"
      >
        <span className={styles.buttonIcon}>✉</span>
        Email Us
      </Link>
    </div>

  </section>

  {/* Closing Message */}
  <section className={styles.closingMessage}>
    <h2>We're here for our community.</h2>
    {<p>
      Whether you have questions about our programs, need assistance,
      or want to learn more about Bridges Community House,
      please don't hesitate to contact us.
    </p>}
  </section>

</div>
