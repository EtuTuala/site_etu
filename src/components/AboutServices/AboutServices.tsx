'use client';
import React, { useState } from 'react';
import styles from './AboutServices.module.css';
import FadeUp from '../FadeUp/FadeUp';

const services = [
  {
    id: '01',
    title: 'Brand Identity',
    tags: ['Logo Design', 'Guidelines', 'Color Strategy', 'Art Direction', 'Brand Strategy'],
  },
  {
    id: '02',
    title: 'UI/UX Strategy',
    tags: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing', 'Design Systems'],
  },
  {
    id: '03',
    title: 'Digital Marketing',
    tags: ['SEO', 'Content Strategy', 'Social Media', 'Email Campaigns', 'Analytics'],
  },
  {
    id: '04',
    title: 'Product Design',
    tags: ['Web Design', 'App Design', 'Interaction Design', 'Visual Design', 'Motion Design'],
  },
];

export default function AboutServices() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="about" className={styles.section}>
      {/* About intro */}
      <FadeUp>
        <div className={styles.aboutBlock}>
          <div className={styles.aboutLeft}>
            <span className={styles.sectionLabel}>☆ Nossos serviços</span>
          </div>
          <div className={styles.aboutRight}>
            <p className={styles.aboutText}>
              We combine strategy, creativity, and technology to help brands grow
              in the modern digital landscape. Every project we take on is fueled
              by curiosity, guided by precision.
            </p>
            <a href="#about" className={styles.linkButton}>
              More About Us
              <span className={styles.arrow}>↗</span>
            </a>
          </div>
        </div>
      </FadeUp>

      {/* Services list */}
      <FadeUp delay={0.2}>
        <div className={styles.servicesList}>
          <div className={styles.servicesHeader}>
            <span className={styles.servicesLabel}>View Details</span>
            <span className={styles.servicesLabel}>View Details</span>
            <span className={styles.servicesLabel}>View Details</span>
            <span className={styles.servicesLabel}>View Details</span>
          </div>

          {services.map((service, i) => (
            <div
              key={service.id}
              className={`${styles.serviceItem} ${i === activeIndex ? styles.active : ''}`}
              onMouseEnter={() => setActiveIndex(i)}
            >
              <span className={styles.serviceNumber}>{service.id}</span>
              <h3 className={styles.serviceTitle}>{service.title}</h3>
              <div className={styles.serviceTags}>
                {service.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
              <a href="#" className={styles.serviceArrow}>↗</a>
            </div>
          ))}
        </div>
      </FadeUp>
    </section>
  );
}
