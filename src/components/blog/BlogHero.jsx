'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from '../../styles/BlogHero.module.css'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function BlogHero({ title, subtitle, language }) {
  const heroRef = useRef(null)
  const contentRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Initial Entrance (On Load)
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.fromTo(
        contentRef.current,
        { opacity: 0, scale: 0.8, y: 50 },
        { opacity: 1, scale: 1, y: 0, duration: 1.5 }
      )

      // 2. Scroll Trigger - Sticky Depth Effect
      // This makes the hero feel like it's zooming in as you scroll
      gsap.to(contentRef.current, {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          pin: true,
          pinSpacing: false,
        },
        scale: 1.5,
        // opacity: 0,
        filter: 'blur(10px)',
        y: -100,
        ease: 'none',
      })

      // 3. Particles flying towards camera on scroll
      gsap.to(`.${styles.particle}`, {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
        scale: 3,
        x: (i) => (i % 2 === 0 ? -200 : 200), // Fly outwards
        opacity: 0,
        ease: 'none',
      })

      // 4. Subtle constant float (idle animation)
      gsap.to(`.${styles.particle}`, {
        y: 'random(-20, 20)',
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.2,
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className={styles.hero} ref={heroRef}>
      <div className={styles.glowOverlay}></div>

      <div className={styles.particlesContainer}>
        {[...Array(8)].map((_, i) => (
          <div key={i} className={`${styles.particle} ${styles[`p${i + 1}`]}`} />
        ))}
      </div>

      <div className="container">
        <div className={styles.heroContent} ref={contentRef}>
          <span className={styles.badge}>Our Journal</span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </div>
    </section>
  )
}
