import React from 'react';
import Image from 'next/image';
import styles from './Articles.module.css';
import FadeUp from '../FadeUp/FadeUp';

const articles = [
  {
    category: 'Conselho',
    date: '14 de novembro de 2025',
    title: 'Construindo confiança digital por meio de uma identidade de marca forte.',
    image: '/images/article-1.png',
  },
  {
    category: 'Design',
    date: '8 de outubro de 2025',
    title: 'Tendências de UI/UX que vão dominar o mercado em 2026.',
    image: '/images/project-2.png',
  },
];

export default function Articles() {
  return (
    <section className={styles.section}>
      <div className={styles.layout}>
        <div className={styles.leftColumn}>
          <FadeUp>
            <span className={styles.sectionLabel}>☆ Notícias e artigos</span>
            <h2 className={styles.sectionTitle}>
              Novas Perspectivas sobre{' '}
              <span className={styles.highlight}>Estratégia.</span>
            </h2>
            <p className={styles.description}>
              Combinamos estratégia, criatividade e tecnologia para
              ajudar as marcas a crescerem no cenário digital moderno.
            </p>
            <a href="#articles" className={styles.viewAllBtn}>
              Ver Todos os Artigos
              <span className={styles.arrow}>↗</span>
            </a>
          </FadeUp>
        </div>

        <div className={styles.rightColumn}>
          {articles.map((article, i) => (
            <FadeUp key={i} delay={i * 0.15}>
              <div className={styles.articleCard}>
                <div className={styles.articleImage}>
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className={styles.image}
                  />
                </div>
                <div className={styles.articleMeta}>
                  <span className={styles.articleCategory}>{article.category}</span>
                  <span className={styles.dot}>•</span>
                  <span className={styles.articleDate}>{article.date}</span>
                </div>
                <h3 className={styles.articleTitle}>{article.title}</h3>
                <a href="#" className={styles.readMore}>
                  Leia mais
                  <span className={styles.readMoreArrow}>↗</span>
                </a>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
