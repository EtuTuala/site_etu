'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import styles from './Testimonials.module.css';
import FadeUp from '../FadeUp/FadeUp';

const testimonials = [
  {
    company: 'Vario',
    name: 'Emma Johnson',
    quote: 'Trabalhar com a ETU TUALA foi uma experiência perfeita do início ao fim. A equipe deles realmente entendeu nossa visão e a transformou em realidade por meio de uma identidade digital impressionante. Os resultados superaram nossas expectativas.',
    avatarBg: '#c8dcf8',
  },
  {
    company: 'Nexus',
    name: 'Carlos Mendes',
    quote: 'A equipe da ETU TUALA trouxe uma nova perspectiva ao nosso branding. Cada detalhe foi cuidadosamente pensado, e a entrega final foi impecável. Recomendo a todos que buscam excelência em design digital.',
    avatarBg: '#d0e8ff',
  },
  {
    company: 'Vertex',
    name: 'Sofia Laurent',
    quote: 'Desde o primeiro briefing até a entrega final, a comunicação foi clara e profissional. O design superou todas as expectativas e trouxe resultados reais para o nosso negócio.',
    avatarBg: '#e0edff',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <section className={styles.section}>
      <FadeUp>
        <div className={styles.header}>
          <h2 className={styles.title}>
            Nosso sucesso é medido pela satisfação de nossos clientes. Temos{' '}
            <span className={styles.highlight}>orgulho em construir parcerias duradouras.</span>
          </h2>
        </div>
      </FadeUp>

      <FadeUp delay={0.2}>
        <div className={styles.carouselWrapper}>
          <button onClick={prev} className={styles.navBtn} aria-label="Previous">
            <span>‹</span>
          </button>

          <div className={styles.card}>
            <div className={styles.avatarSide} style={{ backgroundColor: t.avatarBg, position: 'relative', overflow: 'hidden' }}>
              <Image src="/images/avatar.png" alt="Client Testimonial Avatar" fill style={{ objectFit: 'cover' }} />
            </div>
            <div className={styles.quoteSide}>
              <div className={styles.quoteHeader}>
                <div className={styles.companyInfo}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 2L12.5 7.5H18L13.5 11L15.5 17L10 13.5L4.5 17L6.5 11L2 7.5H7.5L10 2Z" fill="#0040C1"/>
                  </svg>
                  <span className={styles.companyName}>{t.company}</span>
                </div>
                <span className={styles.bigQuote}>"</span>
              </div>
              <p className={styles.personName}>{t.name}</p>
              <p className={styles.quoteText}>"{t.quote}"</p>
            </div>
          </div>

          <button onClick={next} className={styles.navBtn} aria-label="Next">
            <span>›</span>
          </button>
        </div>
      </FadeUp>

      {/* Stats bar */}
      <FadeUp delay={0.3}>
        <div className={styles.statsBar}>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>96%</span>
            <span className={styles.statLabel}>TAXA DE SATISFAÇÃO</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>170+</span>
            <span className={styles.statLabel}>MARCAS GLOBAIS</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>5X</span>
            <span className={styles.statLabel}>CRESCIMENTO MÉDIO</span>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
