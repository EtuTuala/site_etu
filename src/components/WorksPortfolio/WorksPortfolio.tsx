'use client';
import React from 'react';
import Image from 'next/image';
import styles from './WorksPortfolio.module.css';
import FadeUp from '../FadeUp/FadeUp';

const projects = [
  {
    id: '01',
    title: 'Pixel Forge',
    category: 'Design de UI/UX',
    color: '#e0edff',
    image: '/images/project-1.png'
  },
  {
    id: '02',
    title: 'Estúdio Nova',
    category: 'Design de UI/UX',
    color: '#d0e8ff',
    image: '/images/project-2.png'
  },
  {
    id: '03',
    title: 'Visão Digital',
    category: 'Brand Identity',
    color: '#e8f0ff',
    image: '/images/project-3.png'
  },
  {
    id: '04',
    title: 'Nexus Labs',
    category: 'Product Design',
    color: '#dce6f8',
    image: '/images/project-4.png'
  },
];

export default function WorksPortfolio() {
  return (
    <section id="works" className={styles.section}>
      <FadeUp>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>☆ Trabalhos selecionados</span>
          <h2 className={styles.sectionTitle}>
            Nossos <span className={styles.highlight}>Projetos</span> em destaque.
          </h2>
        </div>
      </FadeUp>

      <div className={styles.grid}>
        {projects.map((project, i) => (
          <FadeUp key={project.id} delay={i * 0.1}>
            <div className={styles.projectCard}>
              <span className={styles.projectNumber}>{project.id}</span>
              <div
                className={styles.projectImage}
                style={{ backgroundColor: project.color }}
              >
                <Image src={project.image} alt={project.title} fill style={{ objectFit: 'cover' }} />
              </div>
              <div className={styles.projectInfo}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <span className={styles.projectCategory}>{project.category}</span>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>

      <FadeUp delay={0.2}>
        <div className={styles.loadMore}>
          <a href="#works" className={styles.loadMoreBtn}>
            View All Projects
            <span className={styles.arrow}>↗</span>
          </a>
        </div>
      </FadeUp>
    </section>
  );
}
