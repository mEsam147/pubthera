'use client'
import React, { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import styles from '../../styles/OverviewSection.module.css'
import { useLanguage } from '../../app/contexts/LanguageContext'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const OverviewSection = () => {
  const { language, content } = useLanguage()
  const containerRef = useRef(null)
  const statsRef = useRef([])

  useGSAP(
    () => {
      // 1. Fade in the Header
      gsap.from(`.${styles.header}`, {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
          trigger: `.${styles.header}`,
          start: 'top 85%',
        },
      })

      // 2. Sticky Stacking Animation
      // Each card will "stick" slightly later than the previous one
      statsRef.current.forEach((stat, i) => {
        gsap.fromTo(
          stat,
          { scale: 0.9, opacity: 0.5 },
          {
            scale: 1,
            opacity: 1,
            scrollTrigger: {
              trigger: stat,
              start: 'top 90%',
              end: 'top 50%',
              scrub: true,
            },
          }
        )
      })

      // 3. Number Counter Animation
      const counters = document.querySelectorAll(`.${styles.counter}`)
      counters.forEach((counter) => {
        const target = parseInt(counter.innerText)
        if (isNaN(target)) return // Skip if it's text like "Science Based"

        gsap.fromTo(
          counter,
          { innerText: 0 },
          {
            innerText: target,
            duration: 2,
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: counter,
              start: 'top 90%',
            },
          }
        )
      })
    },
    { scope: containerRef }
  )

  const statsData = [
    { val: '2024', label: content[language].about.overview.stats.founded },
    {
      val: content[language].about.overview.stats.certified,
      label: content[language].about.overview.stats.allProducts,
    },
    {
      val: content[language].about.overview.stats.scienceBased,
      label: content[language].about.overview.stats.innovation,
    },
  ]

  return (
    <section ref={containerRef} className={styles.overview}>
      <div className="container">
        <div className={styles.header}>
          <h2>{content[language].about.overview.title}</h2>
          <p>{content[language].home.company.overview}</p>
        </div>

        <div className={styles.stickyWrapper}>
          <div className={styles.companyStats}>
            {statsData.map((stat, i) => (
              <div
                key={i}
                ref={(el) => (statsRef.current[i] = el)}
                className={styles.stat}
                style={{ top: `${100 + i * 40}px` }} // Creates the stacking offset
              >
                <div className={styles.statContent}>
                  <h3 className={styles.counter}>{stat.val}</h3>
                  <p>{stat.label}</p>
                </div>
                <div className={styles.cardGlow} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default OverviewSection
