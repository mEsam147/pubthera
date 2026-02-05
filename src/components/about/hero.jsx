'use client'
import React, { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import styles from '../../styles/AboutheroSection.module.css'
import { useLanguage } from '../../app/contexts/LanguageContext'

const HeroSection = () => {
  const { language, content } = useLanguage()
  const [isSettled, setIsSettled] = useState(false)

  const containerRef = useRef(null)
  const contentRef = useRef(null)
  const visualRef = useRef(null)
  const bgRef = useRef(null)
  const floatingElements = useRef([])

  const isRTL = language === 'ar'

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: 'expo.inOut' },
        onComplete: () => setIsSettled(true),
      })

      // 1. Initial State (Hidden & Centered)
      gsap.set(visualRef.current, {
        position: 'absolute',
        top: '50%',
        left: '50%',
        xPercent: -50,
        yPercent: -50,
        scale: 0.5,
        opacity: 0,
        zIndex: 10,
      })

      gsap.set(`.${styles.heroContent} > *`, {
        opacity: 0,
        y: 60,
        clipPath: 'inset(0 0 100% 0)', // Hero Background Reveal style
      })

      // 2. The Animation Sequence
      tl.to(visualRef.current, {
        opacity: 1,
        scale: 1.3,
        duration: 1.5,
        ease: 'power4.out',
      })
        .to(visualRef.current, {
          left: isRTL ? '80%' : '20%', // Parallax Background positioning
          scale: 0.7,
          opacity: 0.3,
          duration: 2,
        })
        .to(
          bgRef.current,
          {
            opacity: 1,
            scale: 1,
            duration: 2.2,
          },
          '-=2'
        )
        .to(
          `.${styles.heroContent} > *`,
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0 0 0% 0)',
            stagger: 0.2,
            duration: 1.2,
            ease: 'power3.out',
          },
          '-=1.2'
        )
        .set(visualRef.current, {
          position: 'absolute', // Settle into the Grid
        })
    },
    { scope: containerRef, dependencies: [language] }
  )

  const handleMouseMove = (e) => {
    if (!isSettled) return
    const { clientX, clientY } = e
    const xPos = clientX / window.innerWidth - 0.5
    const yPos = clientY / window.innerHeight - 0.5

    // Parallax movement
    gsap.to(visualRef.current, {
      x: xPos * 60,
      y: yPos * 60,
      duration: 1.5,
      ease: 'power2.out',
    })

    floatingElements.current.forEach((el, i) => {
      const speed = (i + 1) * 25
      gsap.to(el, {
        x: xPos * speed,
        y: yPos * speed,
        duration: 2,
        ease: 'power3.out',
      })
    })
  }

  return (
    <section ref={containerRef} className={styles.hero} onMouseMove={handleMouseMove}>
      {/* Layer 1: Animated Background */}
      <div ref={bgRef} className={styles.heroBg} />

      {/* Layer 2: Floating Background Decorations */}
      <div className={styles.patternLayer} />

      {/* Layer 3: Parallax Background Particles */}
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          ref={(el) => (floatingElements.current[i] = el)}
          className={`${styles.particle} ${styles[`p${i}`]}`}
        />
      ))}

      {/* Layer 4: Focal Point (Fixed to Absolute) */}
      <div ref={visualRef} className={styles.visualElement}>
        <div className={styles.glow} />
      </div>

      <div className="container">
        <div ref={contentRef} className={styles.heroContent}>
          <h1>{content[language].about.hero.title}</h1>
          <p>{content[language].about.hero.subtitle}</p>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
