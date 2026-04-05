import React from 'react';
import Image from 'next/image';
import styles from './Footer.module.css';
import FadeUp from '../FadeUp/FadeUp';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        {/* Top row */}
        <div className={styles.topRow}>
          <div className={styles.brand}>
            <FadeUp>
              <div className={styles.logo}>
                <div className={styles.logoImage}>
                  <Image src="/images/logo-etu.jpg" alt="ETU TUALA Logo" width={32} height={32} style={{ borderRadius: '50%' }} />
                </div>
                <span>ETU TUALA</span>
              </div>
              <p className={styles.tagline}>
                Criando experiências digitais que impulsionam marcas no cenário moderno.
              </p>
            </FadeUp>
          </div>

          <div className={styles.linksGrid}>
            <FadeUp delay={0.1}>
              <div className={styles.linksColumn}>
                <h4 className={styles.columnTitle}>Navegação</h4>
                <a href="#home">Lar</a>
                <a href="#about">Sobre nós</a>
                <a href="#services">Serviços</a>
                <a href="#works">Projetos</a>
                <a href="#contact">Contato</a>
              </div>
            </FadeUp>
            <FadeUp delay={0.2}>
              <div className={styles.linksColumn}>
                <h4 className={styles.columnTitle}>Serviços</h4>
                <a href="#">Brand Identity</a>
                <a href="#">UI/UX Strategy</a>
                <a href="#">Digital Marketing</a>
                <a href="#">Product Design</a>
              </div>
            </FadeUp>
            <FadeUp delay={0.3}>
              <div className={styles.linksColumn}>
                <h4 className={styles.columnTitle}>Social</h4>
                <a href="#" target="_blank" rel="noreferrer">Facebook</a>
                <a href="#" target="_blank" rel="noreferrer">Twitter</a>
                <a href="#" target="_blank" rel="noreferrer">Dribbble</a>
                <a href="#" target="_blank" rel="noreferrer">Instagram</a>
              </div>
            </FadeUp>
          </div>
        </div>

        <FadeUp delay={0.4}>
          {/* Social pills row */}
          <div className={styles.socialPills}>
            <a href="#" className={styles.pill}>Facebook</a>
            <a href="#" className={styles.pill}>Twitter</a>
            <a href="#" className={styles.pill}>Dribbble</a>
            <a href="#" className={styles.pill}>Instagram</a>
          </div>

          {/* Bottom bar */}
          <div className={styles.bottomBar}>
            <span className={styles.copyright}>
              © 2025 ETU TUALA | Tecnologia que Trabalha por Você
            </span>
            <div className={styles.bottomLinks}>
              <a href="#">Política de privacidade</a>
              <a href="#">Termos de serviço</a>
            </div>
          </div>
        </FadeUp>
      </div>
    </footer>
  );
}
