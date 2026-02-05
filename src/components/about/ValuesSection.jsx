'use client'
import React, { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import styles from '../../styles/ValuesSection.module.css'
import { useLanguage } from '../../app/contexts/LanguageContext'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const ValuesSection = () => {
  const { language, content } = useLanguage()
  const t = content[language].about.values
  const containerRef = useRef(null)
  const cardsRef = useRef([])

  const valueKeys = ['quality', 'excellence', 'care', 'innovation']

  useGSAP(
    () => {
      // Staggered Entrance Animation
      gsap.from(cardsRef.current, {
        y: 60,
        opacity: 0,
        rotationX: -15,
        stagger: 0.15,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        },
      })
    },
    { scope: containerRef }
  )

  const handleMouseMove = (e, index) => {
    const card = cardsRef.current[index]
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // 1. Move internal Spotlight glow
    const glow = card.querySelector(`.${styles.glow}`)
    gsap.to(glow, {
      opacity: 1,
      x: x,
      y: y,
      duration: 0.4,
      ease: 'power2.out',
    })

    // 2. Magnetic Tilt Effect (Card leans toward mouse)
    const rotateX = ((y - rect.height / 2) / rect.height) * -8 // Reduced intensity for smoothness
    const rotateY = ((x - rect.width / 2) / rect.width) * 8

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      duration: 0.5,
      ease: 'power2.out',
    })
  }

  const handleMouseLeave = (index) => {
    const card = cardsRef.current[index]
    const glow = card.querySelector(`.${styles.glow}`)

    // Reset glow and tilt
    gsap.to(glow, { opacity: 0, duration: 0.4 })
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.75)', // Subtle bounce back
    })
  }

  return (
    <section ref={containerRef} className={styles.values}>
      <div className="container">
        <h2 className={styles.title}>{t.title}</h2>
        <div className={styles.valuesGrid}>
          {valueKeys.map((key, index) => (
            <div
              key={key}
              ref={(el) => (cardsRef.current[index] = el)}
              className={styles.valueItem}
              onMouseMove={(e) => handleMouseMove(e, index)}
              onMouseLeave={() => handleMouseLeave(index)}
            >
              <div className={styles.cardHeader}>
                <span className={styles.number}>0{index + 1}</span>
                <div className={styles.dot} />
              </div>
              <h3>{t[key].title}</h3>
              <p>{t[key].description}</p>

              <div className={styles.glow} />
              <div className={styles.borderReveal} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ValuesSection
