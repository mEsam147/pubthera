'use client'

import { useLayoutEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from '../../styles/FeaturedArticle.module.css'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function FeaturedArticle({ language, content, slug }) {
  const sectionRef = useRef(null)
  const cardRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      })

      // 1. Reveal the card container with a scale and blur lift
      tl.fromTo(
        cardRef.current,
        {
          opacity: 0,
          y: 100,
          scale: 0.95,
          filter: 'blur(10px)',
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 1.2,
          ease: 'expo.out',
        }
      )

      // 2. Staggered reveal of the text content
      tl.fromTo(
        `.${styles.articleContent} > *`,
        {
          opacity: 0,
          y: 20,
          clipPath: 'inset(100% 0% 0% 0%)',
        },
        {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.8,
          stagger: 0.1,
          ease: 'power4.out',
        },
        '-=0.8' // Start early
      )

      // 3. Animate the accent border line
      tl.fromTo(
        `.${styles.accentLine}`,
        { scaleY: 0 },
        { scaleY: 1, duration: 1, ease: 'expo.inOut' },
        '-=1'
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const featured = content[language].blogs.featured

  return (
    <section className={styles.featured} ref={sectionRef}>
      <div className="container">
        <div className={styles.featuredArticle} ref={cardRef}>
          {/* Decorative Accent Line */}
          <div className={styles.accentLine}></div>

          <div className={styles.articleContent}>
            <span className={styles.articleTag}>{featured.title}</span>
            <h2 className={styles.title}>{featured.articleTitle}</h2>
            <p className={styles.articleExcerpt}>{featured.articleExcerpt}</p>

            <div className={styles.articleMeta}>
              <span className={styles.author}>{featured.author}</span>
              <span className={styles.separator}>•</span>
              <span>{featured.readTime}</span>
              <span className={styles.separator}>•</span>
              <span>{featured.date}</span>
            </div>

            <Link href={`/blogs/${slug}`} className={styles.readMoreBtn}>
              {featured.readMore}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
