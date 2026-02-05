'use client'
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import styles from '../../styles/productsStyle.module.css'

export default function CategoryTabs({ language, activeCategory, onCategoryChange }) {
  const containerRef = useRef(null)
  const activeBgRef = useRef(null)

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const activeBtn = containerRef.current.querySelector(`.${styles.activeMainCategory}`)

      if (activeBtn && activeBgRef.current) {
        // أنيميشن تحريك الخلفية الحمراء
        gsap.to(activeBgRef.current, {
          x: activeBtn.offsetLeft,
          width: activeBtn.offsetWidth,
          duration: 0.7,
          ease: 'elastic.out(1, 0.8)',
        })

        // أنيميشن خفيف للأيقونة داخل الزر النشط
        gsap.fromTo(
          activeBtn.querySelector(`.${styles.categoryEmoji}`),
          { scale: 0.5, rotate: -20 },
          { scale: 1, rotate: 0, duration: 0.5, ease: 'back.out(2)' }
        )
      }
    }, containerRef)

    return () => ctx.revert()
  }, [activeCategory])

  const handlePress = (category) => {
    // تأثير "الضغط" عند النقر قبل تغيير الحالة
    gsap.to(containerRef.current.querySelector(`[data-cat="${category}"]`), {
      scale: 0.95,
      duration: 0.1,
      onComplete: () => {
        gsap.to(containerRef.current.querySelector(`[data-cat="${category}"]`), {
          scale: 1,
          duration: 0.1,
        })
        onCategoryChange(category)
      },
    })
  }

  return (
    <div ref={containerRef} className={styles.mainCategories}>
      <div ref={activeBgRef} className={styles.activeIndicator}></div>

      <button
        data-cat="skincare"
        className={`${styles.mainCategoryBtn} ${activeCategory === 'skincare' ? styles.activeMainCategory : ''}`}
        onClick={() => handlePress('skincare')}
      >
        <span className={styles.categoryEmoji}>🧴</span>
        <span className={styles.btnText}>{language === 'ar' ? 'العناية بالبشرة' : 'Skincare'}</span>
      </button>

      <button
        data-cat="healthcare"
        className={`${styles.mainCategoryBtn} ${activeCategory === 'healthcare' ? styles.activeMainCategory : ''}`}
        onClick={() => handlePress('healthcare')}
      >
        <span className={styles.categoryEmoji}>🏥</span>
        <span className={styles.btnText}>
          {language === 'ar' ? 'الرعاية الصحية' : 'Healthcare'}
        </span>
      </button>
    </div>
  )
}
