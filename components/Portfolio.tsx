'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from '../app/page.module.css';

type Category = 'Toate' | 'Mireasă' | 'Natural' | 'Evenimente';

interface PortfolioItem {
  src: string;
  category: Category;
  alt: string;
}

const portfolioData: PortfolioItem[] = [
  // Mireasă
  { src: '/images/bridal/bridal1.jpg', category: 'Mireasă', alt: 'Machiaj mireasă elegant' },
  { src: '/images/bridal/bridal2.jpg', category: 'Mireasă', alt: 'Machiaj mireasă luxos' },
  { src: '/images/bridal/bridal3.jpg', category: 'Mireasă', alt: 'Machiaj mireasă strălucitor' },
  
  // Natural
  { src: '/images/natural/normal3.jpg', category: 'Natural', alt: 'Machiaj natural fresh' },
  { src: '/images/natural/photoshoot1.jpg', category: 'Natural', alt: 'Machiaj natural ședință foto' },
  
  // Evenimente / Special Events
  { src: '/images/special-events/event1.jpg', category: 'Evenimente', alt: 'Machiaj eveniment profesional' },
  { src: '/images/special-events/event3.jpg', category: 'Evenimente', alt: 'Machiaj eveniment glamour' },
  { src: '/images/special-events/normal2.jpg', category: 'Evenimente', alt: 'Machiaj eveniment seară' },
  { src: '/images/special-events/photoshoot2.jpg', category: 'Evenimente', alt: 'Machiaj artistic ședință foto' },
  { src: '/images/special-events/photoshoot3.jpg', category: 'Evenimente', alt: 'Machiaj editorial' },
  { src: '/images/special-events/photoshoot4.jpg', category: 'Evenimente', alt: 'Machiaj fashion' },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<Category>('Toate');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems = activeCategory === 'Toate'
    ? portfolioData
    : portfolioData.filter(item => item.category === activeCategory);

  const categories: Category[] = ['Toate', 'Mireasă', 'Natural', 'Evenimente'];

  return (
    <div className={styles.portfolioContainer}>
      {/* Category Filter */}
      <div className={styles.filterBar}>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`${styles.filterButton} ${activeCategory === cat ? styles.filterActive : ''} ${styles.sans}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className={styles.galleryGrid}>
        {filteredItems.map((item, index) => (
          <div 
            key={index} 
            className={styles.galleryItem}
            onClick={() => setSelectedImage(item.src)}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className={styles.heroImage}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className={styles.galleryOverlay}>
              <div style={{ textAlign: 'center' }}>
                <span className={styles.sans} style={{ color: 'white', display: 'block', marginBottom: '0.5rem', fontSize: '0.7rem' }}>{item.category}</span>
                <svg width="24" height="24" fill="none" stroke="white" viewBox="0 0 24 24" style={{ opacity: 0.8 }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className={styles.lightbox} onClick={() => setSelectedImage(null)}>
          <button className={styles.closeLightbox} onClick={() => setSelectedImage(null)}>&times;</button>
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <Image
              src={selectedImage}
              alt="Vizualizare portofoliu"
              width={1200}
              height={800}
              className={styles.lightboxImage}
            />
          </div>
        </div>
      )}
    </div>
  );
}
