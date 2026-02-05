'use client'
import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import styles from '../../styles/VisionMission.module.css'
import { useLanguage } from '../../app/contexts/LanguageContext'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const VisionMission = () => {
  const { language, content } = useLanguage()
  const containerRef = useRef(null)
  const visionRef = useRef(null)
  const missionRef = useRef(null)

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=250%',
          pin: true,
          pinSpacing: true,
          scrub: 1,
        },
      })

      // Enter animation
      tl.to(visionRef.current, {
        scale: 0.95,
        opacity: 0.7,
        y: -20,
        duration: 1,
        ease: 'power1.out',
      }).fromTo(
        missionRef.current,
        { y: '100vh', opacity: 0, scale: 1.1 },
        { y: 0, opacity: 1, scale: 1, duration: 1.5, ease: 'power2.out' },
        '-=0.8'
      )

      // Leave animation الكروت
      tl.to(
        visionRef.current,
        {
          y: -150,
          opacity: 0,
          scale: 0.8,
          rotation: -5,
          duration: 1.2,
          ease: 'power3.inOut',
        },
        '+=0.5'
      ).to(
        missionRef.current,
        {
          y: -150,
          opacity: 0,
          scale: 0.85,
          rotation: 5,
          duration: 1.2,
          ease: 'power3.inOut',
        },
        '-=0.8'
      )

      // Background color change عند نهاية section
      gsap.to(containerRef.current, {
        backgroundColor: '#ffffff', // يصبح أبيض تدريجيًا
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'bottom 80%', // يبدأ التغيير قبل نهاية scroll
          end: 'bottom top',
          scrub: true,
        },
      })
    },
    { scope: containerRef }
  )

  return (
    <section ref={containerRef} className={styles.visionMission}>
      <div className={styles.stickyStage}>
        {/* Vision Card */}
        <div ref={visionRef} className={`${styles.vmCard} ${styles.vision}`}>
          <div className={styles.cardContent}>
            <span className={styles.tag}>01.</span>
            <h2>{content[language].about.visionMission.vision.title}</h2>
            <div className={styles.line}></div>
            <p>{content[language].home.company.vision}</p>
          </div>
          <div className={styles.glow} />
        </div>

        {/* Mission Card */}
        <div ref={missionRef} className={`${styles.vmCard} ${styles.mission}`}>
          <div className={styles.cardContent}>
            <span className={styles.tag}>02.</span>
            <h2>{content[language].about.visionMission.mission.title}</h2>
            <div className={styles.line}></div>
            <p>{content[language].home.company.mission}</p>
          </div>
          <div className={styles.glow} />
        </div>
      </div>
    </section>
  )
}

export default VisionMission
