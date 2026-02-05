'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import styles from '../../styles/ContactHero.module.css'

export default function ContactHero({ title, subtitle }) {
  const heroRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      // 1. Entrance Animation: Text & Blur
      tl.fromTo(
        `.${styles.heroContent} h1`,
        { opacity: 0, y: 100, filter: 'blur(15px)', skewY: 7 },
        { opacity: 1, y: 0, filter: 'blur(0px)', skewY: 0, duration: 1.5 }
      ).fromTo(
        `.${styles.heroContent} p`,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1 },
        '-=1'
      )

      // 2. Continuous Floating Animation
      gsap.to(`.${styles.glowOrb}`, {
        y: '+=30',
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: { each: 0.5, from: 'random' },
      })

      // 3. Mouse Parallax Effect
      const handleMouseMove = (e) => {
        const { clientX, clientY } = e
        const xPos = (clientX / window.innerWidth - 0.5) * 60
        const yPos = (clientY / window.innerHeight - 0.5) * 60

        gsap.to(`.${styles.glowOrb}`, {
          x: xPos,
          y: yPos,
          duration: 1.5,
          ease: 'power2.out',
          stagger: 0.05,
        })
      }

      window.addEventListener('mousemove', handleMouseMove)
      return () => window.removeEventListener('mousemove', handleMouseMove)
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className={styles.hero} ref={heroRef}>
      {/* Dynamic Background Elements */}
      <div className={styles.glowContainer}>
        <div className={`${styles.glowOrb} ${styles.orb1}`}></div>
        <div className={`${styles.glowOrb} ${styles.orb2}`}></div>
        <div className={`${styles.glowOrb} ${styles.orb3}`}></div>
      </div>

      {/* Glassmorphism Overlay */}
      <div className={styles.glassOverlay}></div>

      <div className="container">
        <div className={styles.heroContent}>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </div>
    </section>
  )
}
