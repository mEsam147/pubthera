'use client'

import { useLayoutEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from '../../styles/ArticlesGrid.module.css'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useRouter } from 'next/navigation'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function ArticlesGrid({ language, content, posts }) {
  const containerRef = useRef(null)
  const router = useRouter()

  // Magnetic Hover Effect Logic
  const handleMouseMove = (e, card) => {
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    gsap.to(card, {
      x: x * 0.1, // Subtle movement
      y: y * 0.1,
      rotationY: x * 0.05,
      rotationX: -y * 0.05,
      duration: 0.5,
      ease: 'power2.out',
    })
  }

  const handleMouseLeave = (card) => {
    gsap.to(card, {
      x: 0,
      y: 0,
      rotationY: 0,
      rotationX: 0,
      duration: 0.8,
      ease: 'elastic.out(1, 0.3)',
    })
  }

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Text reveal for the title (Split-type style)
      gsap.from(`.${styles.sectionTitle}`, {
        opacity: 0,
        letterSpacing: '10px',
        filter: 'blur(10px)',
        y: 20,
        duration: 1.5,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: `.${styles.sectionTitle}`,
          start: 'top 95%',
        },
      })

      // 2. The "Elastic Reveal" for the grid
      ScrollTrigger.batch(`.${styles.articleCard}`, {
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            {
              opacity: 0,
              scale: 1,
              y: 100,
              filter: 'blur(5px)',
            },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 1.5,
              stagger: {
                each: 0.2,
                grid: [3, 3],
                from: 'start',
              },
              ease: 'expo.out',
            }
          )
        },
        start: 'top 85%',
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const navigateToPost = (slug) => {
    router.push(`/blogs/${slug}`)
  }

  return (
    <section className={styles.articles} ref={containerRef}>
      <div className="container">
        <h2 className={styles.sectionTitle}>{content[language].blogs.articles.title}</h2>
        <div className={styles.articlesGrid}>
          {posts.map((post) => (
            <article
              key={post.slug}
              onClick={() => navigateToPost(post.slug)}
              className={styles.articleCard}
              onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
              onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
            >
              <div className={styles.cardContent}>
                <div className={styles.topRow}>
                  <span className={styles.category}>
                    {content[language].blogs.articles.categories[post.categoryKey]}
                  </span>
                  <div className={styles.cardMeta}>
                    <span>{post.readTime[language]}</span>
                  </div>
                </div>

                <h3 className={styles.title}>{post.title[language]}</h3>
                <p className={styles.excerpt}>{post.excerpt[language]}</p>

                <div className={styles.footerRow}>
                  <span className={styles.date}>{post.date[language]}</span>
                  <Link href={`/blogs/${post.slug}`} className={styles.link}>
                    {content[language].blogs.articles.readMore}
                    <span className={styles.iconContainer}>
                      {language === 'ar' ? (
                        <ArrowLeft size={18} strokeWidth={2.5} className={styles.lucideIcon} />
                      ) : (
                        <ArrowRight size={18} strokeWidth={2.5} className={styles.lucideIcon} />
                      )}
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
