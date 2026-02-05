'use client'
import { useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import styles from '../styles/AboutSection.module.css'
import { useLanguage } from '../app/contexts/LanguageContext'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function AboutSection() {
  const { language, content } = useLanguage()

  const mainRef = useRef(null)
  const cardsRef = useRef([])
  const isRTL = language === 'ar'

  // useGSAP(
  //   () => {
  //     const cards = cardsRef.current
  //     let mm = gsap.matchMedia()

  //     // Only run animation if screen is wider than 1100px
  //     mm.add('(min-width: 1101px)', () => {
  //       const tl = gsap.timeline({
  //         scrollTrigger: {
  //           trigger: mainRef.current,

  //           start: 'top 10%',

  //           // 'bottom top' means end when the bottom of the section hits the top of the screen
  //           end: '+=1200',

  //           pin: true,
  //           scrub: 1,
  //           anticipatePin: 1, // Reduced for smoother entry
  //           pinSpacing: true,

  //           onLeave: () =>
  //             gsap.to(mainRef.current, {
  //               opacity: 0,
  //               y: 50, // Reduced distance for a subtler exit
  //               duration: 0.8,
  //               ease: 'power2.in',
  //             }),
  //           onEnterBack: () =>
  //             gsap.to(mainRef.current, {
  //               opacity: 1,
  //               y: 0,
  //               duration: 0.5,
  //               ease: 'power1.out',
  //             }),
  //         },
  //       })

  //       // Card Animations (Keep these as they are)
  //       tl.to(cards[0], { rotate: isRTL ? 2 : -2, duration: 1 }, 0)
  //       tl.to(
  //         cards[1],
  //         {
  //           x: isRTL ? '-110%' : '110%',
  //           rotate: isRTL ? 4 : -4,
  //           duration: 1,
  //         },
  //         0
  //       )
  //       tl.to(
  //         cards[2],
  //         {
  //           x: isRTL ? '-220%' : '220%',
  //           rotate: isRTL ? 6 : -6,
  //           duration: 1,
  //         },
  //         0.1
  //       )

  //       return () => tl.kill()
  //     })
  //   },
  //   { scope: mainRef, dependencies: [language] }
  // )

  useGSAP(
    () => {
      // 1. Check if it's Arabic; if so, do nothing (GSAP will automatically clean up previous animations)
      if (isRTL) return

      const cards = cardsRef.current
      let mm = gsap.matchMedia()

      mm.add('(min-width: 1101px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: mainRef.current,
            start: 'top 10%',
            end: '+=1200',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            pinSpacing: true,
          },
        })

        tl.to(cards[0], { rotate: -2, duration: 1 }, 0)
        tl.to(cards[1], { xPercent: 105, rotate: 4, duration: 1 }, 0)
        tl.to(cards[2], { xPercent: 210, rotate: 8, duration: 1 }, 0.1)

        return () => tl.kill()
      })
    },
    { scope: mainRef, dependencies: [language] } // Crucial: Re-runs and cleans up when language flips
  )

  const infoItems = [
    {
      title: content[language].home.labels.aboutPubThera,
      desc: content[language].home.company.overview,
      color: '#ffffff',
    },
    {
      title: content[language].home.labels.ourVision,
      desc: content[language].home.company.vision,
      icon: '👁️',
      color: '#1a1a1a',
    },
    {
      title: content[language].home.labels.ourMission,
      desc: content[language].home.company.mission,
      icon: '🚀',
      color: '#E03C31',
    },
  ]

  return (
    <div ref={mainRef} className={styles.stickyWrapper}>
      <section className={styles.sectionContainer}>
        <div className={styles.layoutCanvas}>
          {infoItems.map((item, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className={styles.stackCard}
              style={{
                backgroundColor: item.color,
                zIndex: 10 - index,
                color: index === 0 ? '#1a1a1a' : '#fff',
              }}
            >
              <div className={styles.cardContent}>
                {item.icon && <div className={styles.cardIcon}>{item.icon}</div>}
                <h2 className={index === 0 ? styles.mainTitle : styles.subTitle}>{item.title}</h2>
                <p className={styles.textDesc}>{item.desc}</p>
                {index === 0 && (
                  <Link href="/about" className={styles.actionBtn}>
                    {content[language].home.buttons.learnMoreAboutUs} <span>→</span>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
