import React, { useState, useEffect } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

export default function Introduction (){

    return (
        <section className={styles.missionSection}>
            <div className={styles.missionContent}>
            <span className={styles.missionEyebrow}>
                BRIDGES COMMUNITY HOUSE
            </span>

            <h2>A Place to Connect, Grow, and Belong</h2>

            <p className={styles.missionDescription}>
                At Bridges Community House, we believe everyone deserves a
                welcoming place where they feel accepted, supported, and
                connected. We create inclusive, community-based spaces for
                adults navigating mental health challenges to build meaningful
                relationships, develop practical life skills, and grow with
                confidence.
            </p>

            <div className={styles.missionHighlights}>
                <div className={styles.highlight}>
                <span className={styles.highlightIcon}>♡</span>
                <h3>Connection</h3>
                <p>
                    Build genuine relationships, find friendship, and
                    experience the strength of community.
                </p>
                </div>

                <div className={styles.highlight}>
                <span className={styles.highlightIcon}>✦</span>
                <h3>Inclusion</h3>
                <p>
                    Celebrate diversity and create welcoming spaces where
                    everyone feels valued and respected.
                </p>
                </div>

                <div className={styles.highlight}>
                <span className={styles.highlightIcon}>🌱</span>
                <h3>Personal Growth</h3>
                <p>
                    Develop everyday life skills, build confidence, and
                    discover opportunities to thrive.
                </p>
                </div>
            </div>
            </div>
        </section>
    )

}