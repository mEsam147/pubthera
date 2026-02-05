'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'

// تفعيل السكرول تريجر
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function HealthcareSection({ content, language, activeCategory }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (activeCategory === 'healthcare') {
      const ctx = gsap.context(() => {
        // 1. أنيميشن العنوان والأيقونة
        gsap.from(`.${styles.categoryHeader}`, {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
        })

        // 2. أنيميشن الوصف والقائمة (Stagger)
        gsap.from(`.${styles.categoryDescription} > *`, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2, // ظهور العناصر واحد تلو الآخر
          ease: 'power2.out',
          delay: 0.3,
        })

        // 3. أنيميشن عناصر القائمة بشكل منفصل
        gsap.from(`.${styles.categoryList} li`, {
          x: language === 'ar' ? 50 : -50, // الحركة حسب اتجاه اللغة
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          delay: 0.6,
        })
      }, sectionRef)

      return () => ctx.revert()
    }
  }, [activeCategory, language])

  return (
    <div ref={sectionRef}>
      {activeCategory === 'healthcare' && (
        <section className={styles.categorySection} id="healthcare">
          <div className="container">
            <div className={styles.categoryHeader}>
              <div className={styles.categoryIcon}>💊</div>
              <h2>{content[language].products.categories.healthcare.title}</h2>
            </div>
            <div className={styles.categoryDescription}>
              <h3>{content[language].products.categories.healthcare.subtitle}</h3>
              <p>{content[language].products.categories.healthcare.description}</p>
              <ul className={styles.categoryList}>
                {content[language].products.categories.healthcare.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
