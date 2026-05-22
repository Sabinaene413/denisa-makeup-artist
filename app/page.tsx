"use client";

import Image from 'next/image';
import { useState } from 'react';
import styles from './page.module.css';
import Portfolio from '../components/Portfolio';
import ReelEmbed from '../components/ReelEmbed';

export default function Home() {
  const [academyLightbox, setAcademyLightbox] = useState<string | null>(null);
  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={`${styles.sans}`} style={{ marginBottom: '1rem', color: 'var(--taupe)' }}>DENISA ENE</p>
          <h1 className={`${styles.heroTitle} ${styles.serif}`}>
            <span>MAKEUP</span>
            <span>ARTIST</span>
            <span style={{ fontSize: '0.4em', marginTop: '1rem', letterSpacing: '0.4em', color: 'var(--taupe)' }}>& TRAINER</span>
          </h1>
          <a href="#contact" className={`${styles.pillButton} ${styles.sans}`}>
            Programare
          </a>
        </div>
        <div className={styles.heroImageContainer}>
          <div className={styles.imageFrame}></div>
          <div className={styles.heroImageWrapper}>
            <Image
              src="/images/Denisa(me)/denisa2.jpg"
              alt="Denisa Ene - Makeup Artist & Trainer"
              fill
              priority
              className={styles.heroImage}
            />
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className={styles.section} id="services">
        <h2 className={`${styles.sectionHeading} ${styles.serif}`}>Expertiza Mea</h2>
        <div className={styles.expertiseGrid}>
          <div className={styles.expertiseCard}>
            <div className={styles.expertiseIcon}>
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h6c.552 0 1 .448 1 1v2H8V4c0-.552.448-1 1-1zM8 8v12c0 .552.448 1 1 1h6c.552 0 1-.448 1-1V8H8z"></path>
              </svg>
            </div>
            <h3 className={`${styles.expertiseTitle} ${styles.sans}`}>Machiaj Mireasă</h3>
            <p className={styles.expertiseDesc}>Un look personalizat și rezistent, creat special pentru ziua nunții tale.</p>
            <span className={styles.expertisePrice}>de la 300 LEI</span>
          </div>

          <div className={styles.expertiseCard}>
            <div className={styles.expertiseIcon}>
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z"></path>
              </svg>
            </div>
            <h3 className={`${styles.expertiseTitle} ${styles.sans}`}>Machiaj Eveniment</h3>
            <p className={styles.expertiseDesc}>Glamour sofisticat pentru gale sau orice ocazie specială.</p>
            <span className={styles.expertisePrice}>de la 200 LEI</span>
          </div>

          <div className={styles.expertiseCard}>
            <div className={styles.expertiseIcon}>
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
            </div>
            <h3 className={`${styles.expertiseTitle} ${styles.sans}`}>Editorial</h3>
            <p className={styles.expertiseDesc}>Machiaj creativ și high-fashion pentru proiecte artistice.</p>
            <span className={styles.expertisePrice}>Ofertă Personalizată</span>
          </div>
        </div>
      </section>

      {/* Academy Section */}
      <section className={`${styles.section}`} id="academy" style={{ backgroundColor: 'var(--cream)' }}>
        <h2 className={`${styles.sectionHeading} ${styles.serif}`}>MakeupAcademy</h2>
        
        <div className={styles.aboutContainer}>
          <div className={styles.aboutText}>
            <p className={styles.aboutStory}>
              La <strong>MakeupAcademy</strong>, transformăm pasiunea în profesie. Oferim un cadru educațional 
              premium unde tehnicile moderne se întâlnesc cu experiența practică.
            </p>
            
            {/* Anunturi Cursuri Mari */}
            <div className={styles.featuredCourses}>
              <div 
                className={styles.courseAnnouncementLarge}
                onClick={() => setAcademyLightbox('/images/academy/course5.jpg')}
              >
                <div className={styles.announcementImageLarge}>
                  <Image src="/images/academy/course5.jpg" alt="Ofertă Curs Automachiaj" fill className={styles.heroImage} />
                  <div className={styles.offerBadge}>VEZI OFERTA</div>
                </div>
                <div className={styles.announcementContent}>
                  <span className={styles.sans} style={{ fontWeight: '600', color: 'var(--brown-dark)', fontSize: '1rem' }}>CURS DE AUTOMACHIAJ</span>
                  <p style={{ fontSize: '0.9rem', marginTop: '0.5rem', opacity: 0.8 }}>Învață secretele unui machiaj perfect adaptat feței tale. Click pentru detalii.</p>
                </div>
              </div>
              
              <div 
                className={styles.courseAnnouncementLarge} 
                style={{ marginTop: '2.5rem' }}
                onClick={() => setAcademyLightbox('/images/academy/course6.jpg')}
              >
                <div className={styles.announcementImageLarge}>
                  <Image src="/images/academy/course6.jpg" alt="Ofertă Curs Machiaj Profesionist" fill className={styles.heroImage} />
                  <div className={styles.offerBadge}>VEZI OFERTA</div>
                </div>
                <div className={styles.announcementContent}>
                  <span className={styles.sans} style={{ fontWeight: '600', color: 'var(--brown-dark)', fontSize: '1rem' }}>CURS MACHIAJ PROFESIONIST</span>
                  <p style={{ fontSize: '0.9rem', marginTop: '0.5rem', opacity: 0.8 }}>Startul carierei tale în beauty începe aici. Click pentru a vedea programa.</p>
                </div>
              </div>

              <div 
                className={styles.courseAnnouncementLarge} 
                style={{ marginTop: '2.5rem' }}
                onClick={() => setAcademyLightbox('/images/academy/course4.jpg')}
              >
                <div className={styles.announcementImageLarge}>
                  <Image src="/images/academy/course4.jpg" alt="Ofertă Curs Stilizare și Laminare Sprâncene" fill className={styles.heroImage} />
                  <div className={styles.offerBadge}>VEZI OFERTA</div>
                </div>
                <div className={styles.announcementContent}>
                  <span className={styles.sans} style={{ fontWeight: '600', color: 'var(--brown-dark)', fontSize: '1rem' }}>CURS STILIZARE ȘI LAMINARE SPRÂNCENE</span>
                  <p style={{ fontSize: '0.9rem', marginTop: '0.5rem', opacity: 0.8 }}>Învață tehnicile de formă, vopsit și laminare pentru sprâncene perfecte. Click pentru detalii.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className={styles.aboutImageSide}>
            <p className={styles.sans} style={{ marginBottom: '1.5rem', fontSize: '0.7rem', color: 'var(--taupe)', textAlign: 'center' }}>Atmosferă & Rezultate</p>
            <div className={styles.academyImageGrid}>
              <div className={styles.academyImageItem}>
                <Image src="/images/academy/course1.jpg" alt="Student Work" fill className={styles.heroImage} />
              </div>
              <div className={styles.academyImageItem}>
                <Image src="/images/academy/course2.jpg" alt="Student Work" fill className={styles.heroImage} />
              </div>
              <div className={styles.academyImageItem}>
                <Image src="/images/academy/course4.jpg" alt="Student Work" fill className={styles.heroImage} />
              </div>
              <div className={styles.academyImageItem}>
                <div className={styles.moreWorkOverlay}>
                  <span className={styles.sans} style={{ fontSize: '0.6rem', color: 'var(--taupe)' }}>MakeupAcademy</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Academy Lightbox */}
        {academyLightbox && (
          <div className={styles.lightbox} onClick={() => setAcademyLightbox(null)}>
            <button className={styles.closeLightbox} onClick={() => setAcademyLightbox(null)}>&times;</button>
            <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
              <Image
                src={academyLightbox}
                alt="Detalii Curs Academy"
                width={1200}
                height={1600}
                className={styles.lightboxImage}
                style={{ objectFit: 'contain' }}
              />
            </div>
          </div>
        )}
      </section>

      {/* About Section */}
      <section className={styles.section} id="about">
        <div className={styles.aboutContainer}>
          <div className={styles.aboutImageSide}>
            <div className={styles.aboutFrame}></div>
            <div className={styles.aboutImageWrapper}>
              <Image
                src="/images/Denisa(me)/denisa1.jpg"
                alt="Denisa Ene - Makeup Artist & Trainer"
                fill
                className={styles.heroImage}
              />
            </div>
          </div>
          <div className={styles.aboutText}>
            <h2 className={`${styles.aboutTitle} ${styles.serif}`}>DESPRE DENISA</h2>
            <p className={styles.aboutStory}>
              Bună, sunt Denisa. Cu o pasiune pentru frumusețea de lux și peste un deceniu de experiență, 
              sunt specializată în evidențierea trăsăturilor tale naturale pentru a crea un aspect 
              atemporal și sofisticat.
            </p>
            <p className={styles.aboutStory}>
              Dincolo de pensule, rolul meu de <strong>Trainer Acreditat</strong> îmi permite să ghidez noua 
              generație de artiști prin <strong>MakeupAcademy</strong>. Cred cu tărie că educația corectă 
              este fundamentul succesului în acest domeniu creativ.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className={styles.section} id="portfolio">
        <h2 className={`${styles.sectionHeading} ${styles.serif}`}>Portofoliu</h2>
        <Portfolio />
      </section>

      {/* Video Section */}
      <section className={`${styles.section} ${styles.videoSection}`} id="media">
        <h2 className={`${styles.sectionHeading} ${styles.serif}`}>În Acțiune</h2>
        <p className={styles.aboutStory} style={{ marginBottom: '4rem' }}>
          Descoperă procesul creativ și transformările spectaculoase prin conținutul video.
        </p>
        <div className={styles.expertiseGrid}>
          <ReelEmbed url="https://www.facebook.com/reel/1455928142573325" />
          <ReelEmbed url="https://www.facebook.com/reel/1139599078322347" />
          <ReelEmbed url="https://www.facebook.com/reel/762963080210643" />
          <ReelEmbed url="https://www.facebook.com/reel/1449209823538878" />
        </div>
      </section>

      {/* Contact Section */}
      <section className={`${styles.section} ${styles.contactSection}`} id="contact">
        <h2 className={`${styles.sectionHeading} ${styles.serif}`}>Programare</h2>
        <p className={styles.aboutStory} style={{ marginBottom: '4rem' }}>
          Ești gata să îți transformi look-ul sau să începi o carieră în beauty? Contactează-mă direct:
        </p>
        
        <div className={styles.contactInfo}>
          <div className={`${styles.contactLabel} ${styles.sans}`}>
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
            </svg>
            0752 464 250
          </div>
          
          <div className={`${styles.contactLabel} ${styles.sans}`}>
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
            nemtanu.denisa@gmail.com
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`${styles.footer} ${styles.sans}`}>
        &copy; 2026 Denisa Ene Makeup Artistry & MakeupAcademy. Toate drepturile rezervate.
      </footer>
    </main>
  );
}
