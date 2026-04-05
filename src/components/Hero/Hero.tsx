'use client';
import React, { useRef } from 'react';
import styles from './Hero.module.css';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const letterO = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (!container.current || !letterO.current) return;

    // Create a timeline that scales the 'O' massively to act as a mask transition
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: 'top top',
        end: '+=800px', // Distance over which the scroll animation occurs
        scrub: 1,
        pin: true, // Pins the hero section while scaling
      }
    });

    tl.to(letterO.current, {
      scale: 25,
      opacity: 0, // Fades out as it gets huge
      duration: 1,
      ease: 'power2.inOut'
    });

  }, { scope: container });

  return (
    <section className={styles.heroSection} id="home" ref={container}>
      {/* Background grid pattern */}
      <div className={styles.gridPattern}></div>

      <div className={styles.heroContent}>
        <h1 className={styles.massiveTitle}>
          <span className={styles.letterGroup}>VISI</span>
          <span className={styles.letterO} ref={letterO}>
            <span className={styles.oInner}></span>
          </span>
          <span className={styles.letterGroup}>N</span>
        </h1>
      </div>

      <div className={styles.heroBottom}>
        <div className={styles.heroBottomInner}>
          <p className={styles.heroSubtitle}>
            Na ETU TUALA, unimos criatividade e estratégia para criar
            experiências digitais que impulsionam as marcas.
            Tecnologia que Trabalha por Você.
          </p>
          <a href="#contact" className={styles.heroCta}>
            Get Started Now
            <span className={styles.ctaArrow}>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
