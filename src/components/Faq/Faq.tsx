'use client';
import React, { useState } from 'react';
import styles from './Faq.module.css';
import FadeUp from '../FadeUp/FadeUp';

const faqs = [
  {
    id: '01',
    question: 'Qual é o processo de trabalho da equipa?',
    answer: 'Nosso processo começa com uma análise detalhada do seu negócio e objetivos. Em seguida, desenvolvemos uma estratégia criativa, criamos protótipos e iteramos com base no seu feedback até alcançar o resultado perfeito.',
  },
  {
    id: '02',
    question: 'Quanto tempo leva um projeto típico?',
    answer: 'Dependendo da complexidade, um projeto de branding leva de 4 a 8 semanas, enquanto projetos de design web podem levar de 6 a 12 semanas. Sempre estabelecemos prazos claros no início.',
  },
  {
    id: '03',
    question: 'Quais serviços vocês oferecem?',
    answer: 'Oferecemos uma gama completa de serviços digitais incluindo Brand Identity, UI/UX Design, Web Development, Digital Marketing e Product Design.',
  },
  {
    id: '04',
    question: 'Como é feita a comunicação durante o projeto?',
    answer: 'Utilizamos ferramentas colaborativas como Slack e Figma para manter comunicação constante. Reuniões semanais de acompanhamento garantem que você esteja sempre atualizado sobre o progresso.',
  },
  {
    id: '05',
    question: 'Vocês oferecem suporte após a entrega?',
    answer: 'Sim! Oferecemos 30 dias de suporte gratuito após a entrega e pacotes de manutenção contínua para garantir que tudo funcione perfeitamente a longo prazo.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className={styles.section}>
      <FadeUp>
        <div className={styles.header}>
          <span className={styles.sectionLabel}>☆ FAQ</span>
          <h2 className={styles.sectionTitle}>
            Perguntas{' '}
            <span className={styles.highlight}>Frequentes</span>
          </h2>
        </div>
      </FadeUp>

      <div className={styles.faqList}>
        {faqs.map((faq, i) => (
          <FadeUp key={faq.id} delay={i * 0.1}>
            <div
              className={`${styles.faqItem} ${openIndex === i ? styles.open : ''}`}
              onClick={() => toggle(i)}
            >
              <div className={styles.faqHeader}>
                <div className={styles.faqLeft}>
                  <span className={styles.faqNumber}>{faq.id}</span>
                  <h3 className={styles.faqQuestion}>{faq.question}</h3>
                </div>
                <span className={styles.faqToggle}>
                  {openIndex === i ? '−' : '+'}
                </span>
              </div>
              {openIndex === i && (
                <div className={styles.faqAnswer}>
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
