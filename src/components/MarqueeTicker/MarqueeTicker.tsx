import React from 'react';
import styles from './MarqueeTicker.module.css';

export default function MarqueeTicker() {
  const text = 'RESULTADOS REAIS \u00A0★\u00A0 DESIGN MODERNO \u00A0★\u00A0 DEVELOPED WITH PASSION \u00A0★\u00A0 CRIATIVIDADE DIGITAL \u00A0★\u00A0 ';

  return (
    <div className={styles.tickerWrapper}>
      <div className={styles.tickerTrack}>
        <span className={styles.tickerText}>{text}</span>
        <span className={styles.tickerText}>{text}</span>
        <span className={styles.tickerText}>{text}</span>
      </div>
    </div>
  );
}
