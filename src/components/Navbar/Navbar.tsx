'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`${styles.navbarWrapper} ${scrolled ? styles.scrolled : ''}`}>
      <nav className={styles.navbar}>
        <a href="#home" className={styles.logo}>
          <div className={styles.logoImage}>
            <Image src="/images/logo-etu.jpg" alt="ETU TUALA Logo" width={32} height={32} style={{ borderRadius: '50%' }} />
          </div>
          <span>ETU TUALA</span>
        </a>

        <ul className={styles.navLinks}>
          <li><a href="#home" className={styles.active}>Lar</a></li>
          <li><a href="#about">Sobre nós</a></li>
          <li><a href="#services">Serviços</a></li>
          <li><a href="#works">Funciona</a></li>
          <li><a href="#contact">Contato</a></li>
        </ul>

        <a href="#services" className={styles.ctaButton}>
          View All Services
          <span className={styles.arrowIcon}>↗</span>
        </a>
      </nav>
    </div>
  );
}
