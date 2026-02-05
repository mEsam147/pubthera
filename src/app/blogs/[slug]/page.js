'use client'

import { useLayoutEffect, useRef } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowLeft, ArrowRight, Clock, Calendar, ChevronLeft, ChevronRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from '../../../styles/Singleblog.module.css'
import { useLanguage } from '../../contexts/LanguageContext'
import { getPostBySlug } from '../postsData'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function BlogPost() {
  const params = useParams()
  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug
  const { language } = useLanguage()
  const post = getPostBySlug(slug)

  const articleRef = useRef(null)
  const progressRef = useRef(null)
  const heroRef = useRef(null)

  useLayoutEffect(() => {
    if (!post) return

    const ctx = gsap.context(() => {
      // 1. Reading Progress Bar (Fixed at top)
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: articleRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
        },
      })

      // 2. Hero Parallax Effect
      gsap.to(`.${styles.heroContent}`, {
        yPercent: 30,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // 3. Cinematic Entrance
      const tl = gsap.timeline()
      tl.fromTo(
        `.${styles.heroContent} > *`,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: 'expo.out' }
      )

      // 4. Batch Content Reveal (Reveals as you scroll)
      const contentElements = gsap.utils.toArray(`.${styles.htmlContent} > *`)
      contentElements.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        )
      })
    }, articleRef)

    return () => ctx.revert()
  }, [post])

  if (!post) return null // Handle not found via your existing UI

  return (
    <main className={styles.postWrapper} ref={articleRef}>
      <div className={styles.progressBar} ref={progressRef}></div>

      <div className="container">
        <Link href="/blogs" className={styles.floatingBack}>
          {language === 'ar' ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          <span>{language === 'ar' ? 'العودة للمدونة' : 'Back to Feed'}</span>
        </Link>
      </div>

      <section className={styles.hero} ref={heroRef}>
        <div className="container">
          <div className={styles.heroContent}>
            <span className={styles.categoryBadge}>{post.categoryKey.replace(/-/g, ' ')}</span>
            <h1 className={styles.mainTitle}>{post.title[language]}</h1>
            <div className={styles.heroMeta}>
              <div className={styles.metaItem}>
                <Clock size={16} /> <span>{post.readTime[language]}</span>
              </div>
              <div className={styles.metaItem}>
                <Calendar size={16} /> <span>{post.date[language]}</span>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.heroOverlay}></div>
      </section>

      <section className={styles.articleSection}>
        <div className="container">
          <article className={styles.articleBody}>
            {post?.contentHtml?.[language] ? (
              <div
                className={styles.htmlContent}
                dangerouslySetInnerHTML={{ __html: post.contentHtml[language] }}
              />
            ) : (
              <p className={styles.excerpt}>{post.excerpt[language]}</p>
            )}

            <footer className={styles.articleFooter}>
              <div className={styles.shareLine}></div>
              <p>{language === 'ar' ? 'شكراً لقرائتك' : 'Thanks for reading'}</p>
            </footer>
          </article>
        </div>
      </section>
    </main>
  )
}
