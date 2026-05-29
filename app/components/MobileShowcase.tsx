'use client';

import React from 'react';
import styles from './MobileShowcase.module.css';

const CARDS = [
  { id: 1, image: '/card1.svg', alt: 'Travel Services' },
  { id: 2, image: '/card2.svg', alt: 'V CITY Property' },
  { id: 3, image: '/card3.svg', alt: 'Education Platform' },
  { id: 4, image: '/card4.svg', alt: 'Falah Community' },
  { id: 5, image: '/card5.svg', alt: 'FinTech Wallet' },
  { id: 6, image: '/card6.svg', alt: 'HealthTrack AI' },
  { id: 7, image: '/card7.svg', alt: 'Gourmet Express' },
];

export default function MobileShowcase() {
  const duplicatedCards = [...CARDS, ...CARDS];

  return (
    <section className={`w-100 overflow-hidden py-5 ${styles.sectionWrapper}`} id="portfolio">
      <div className={`w-100 overflow-hidden ${styles.marqueeContainer}`}>
        <div className={styles.marqueeTrack}>
          {duplicatedCards.map((card, index) => (
            <div key={`${card.id}-${index}`} className={`flex-shrink-0 ${styles.cardItem}`}>
              <img
                src={card.image}
                alt={card.alt}
                className={styles.phoneImage}
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
