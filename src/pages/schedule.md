---
title: Schedule
description: View the daily schedule at Bridges Community House, including social activities, ESL classes, citizenship support, employment, wellness, and shared meals.
---

import styles from './schedule.module.css';

<div className={styles.schedulePage}>

  {/* Page Header */}
  <header className={styles.pageHeader}>
    <h1>Daily Schedule</h1>
    <div className={styles.pageDescription}>
      A welcoming daily routine filled with opportunities to learn,
      connect, develop skills, and build meaningful relationships.
    </div>
  </header>

  {/* Schedule List */}
  <section className={styles.scheduleContainer}>

    {/* 9:00 - 9:30 */}
    <div className={styles.scheduleItem}>
      <div className={styles.time}>9:00 – 9:30 AM</div>
      <div className={styles.activity}>
        <h2>Open Social Time</h2>
        {<p>All participants</p>}
      </div>
      <div className={styles.activityIcon}>☕</div>
    </div>

    {/* 9:30 - 10:30 */}
    <div className={styles.scheduleItem}>
      <div className={styles.time}>9:30 – 10:30 AM</div>
      <div className={styles.activity}>
        <h2>ESL / Citizenship</h2>
        {<p>Group activities organized by learning level</p>}
      </div>
      <div className={styles.activityIcon}>📚</div>
    </div>

    {/* 10:30 - 11:00 */}
    <div className={`${styles.scheduleItem} ${styles.breakItem}`}>
      <div className={styles.time}>10:30 – 11:00 AM</div>
      <div className={styles.activity}>
        <h2>Break</h2>
        {<p>Time to relax and recharge</p>}
      </div>
      <div className={styles.activityIcon}>☕</div>
    </div>

    {/* 11:00 - 12:00 */}
    <div className={styles.scheduleItem}>
      <div className={styles.time}>11:00 – 12:00 PM</div>
      <div className={styles.activity}>
        <h2>Breakout Sessions</h2>
        {<p>Activities tailored to participants' interests and needs</p>}

        <div className={styles.breakoutList}>
          <div className={styles.breakoutItem}>
            <span className={styles.breakoutDot}></span>
            <div>
              <strong>Employment Support</strong>
              <span>Younger adults</span>
            </div>
          </div>

          <div className={styles.breakoutItem}>
            <span className={styles.breakoutDot}></span>
            <div>
              <strong>Social / Wellness Group</strong>
              <span>Older adults</span>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.activityIcon}>👥</div>
    </div>

    {/* 12:00 - 1:00 */}
    <div className={styles.scheduleItem}>
      <div className={styles.time}>12:00 – 1:00 PM</div>
      <div className={styles.activity}>
        <h2>Cooking &amp; Shared Meal</h2>
        {<p>Everyone comes together to cook, share, and connect</p>}
      </div>
      <div className={styles.activityIcon}>🍽️</div>
    </div>

    {/* 1:00 - 2:00 */}
    <div className={styles.scheduleItem}>
      <div className={styles.time}>1:00 – 2:00 PM</div>
      <div className={styles.activity}>
        <h2>Flexible Activities</h2>
        {<p>Mixed-group or individual activities based on interests</p>}
      </div>
      <div className={styles.activityIcon}>🌱</div>
    </div>

  </section>

  {/* Schedule Note */}
  <div className={styles.scheduleNote}>
    <span className={styles.noteIcon}>ℹ</span>
    {<p>
      Our daily activities are designed to encourage participation,
      personal growth, and meaningful connections. Activities may
      be adjusted to accommodate participants' interests and needs.
    </p>}
  </div>

</div>
