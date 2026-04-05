import React from 'react';
import styles from './CallToAction.module.css';
import FadeUp from '../FadeUp/FadeUp';

export default function CallToAction() {
  return (
    <section id="contact" className={styles.section}>
      <FadeUp>
        <div className={styles.content}>
          <h2 className={styles.ctaTitle}>
            TEM ALGO<br />
            EM MENTE?
          </h2>
          <a href="mailto:contato@etutuala.com" className={styles.ctaCircle}>
            <span className={styles.ctaArrow}>↗</span>
          </a>
          <p className={styles.ctaSubtext}>
            Vamos conversar sobre o seu próximo projeto e criar
            algo extraordinário juntos.
          </p>
        </div>
      </FadeUp>
    </section>
  );
}
