'use client'
import React, { useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import styles from '../../styles/AboutProducts.module.css'
import { useLanguage } from '../../app/contexts/LanguageContext'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

const AboutProducts = () => {
  const { language, content } = useLanguage()
  const t = content[language].about.products

  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  const productData = [
    {
      src: '/لوشن/SHA01366.jpg',
      alt: 'Lotion',
      title: t.cleanser.title,
      description: t.cleanser.description,
    },
    {
      src: '/دهنيه/Oily 5.jpg',
      alt: 'Oily Skin',
      title: t.serum.title,
      description: t.serum.description,
    },
    {
      src: '/جاف/Dry 5.jpg',
      alt: 'Dry Skin',
      title: t.moisturizer.title,
      description: t.moisturizer.description,
    },
  ]

  useGSAP(
    () => {
      const cards = cardsRef.current.filter(Boolean)

      // 1. Entrance Animation: The "Gallery Reveal"
      gsap.from(cards, {
        opacity: 0,
        y: 100,
        z: -150, // Move from depth
        rotateX: 12,
        scale: 0.9,
        stagger: 0.15,
        duration: 1.5,
        ease: 'expo.out', // Smooth Apple-style deceleration
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })

      // 2. Ultra-Smooth Parallax for Images
      cards.forEach((card) => {
        const img = card.querySelector(`.${styles.productImage}`)
        gsap.to(img, {
          yPercent: 12, // Subtle parallax movement
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1, // Smooth "lag" effect
          },
        })
      })
    },
    { scope: sectionRef }
  )

  return (
    <section ref={sectionRef} className={styles.products}>
      <div className="container">
        <h2 className={styles.title}>{t.title}</h2>
        <div className={styles.productsGrid}>
          {productData.map((product, index) => (
            <div
              key={index}
              // ref={(el) => (cardsRef.current[index] = el)}
              className={styles.productCard}
            >
              <div className={styles.imageWrapper}>
                <Image
                  src={product.src}
                  alt={product.alt}
                  fill
                  className={styles.productImage}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className={styles.cardContent}>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <div className={styles.accentLine} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutProducts
