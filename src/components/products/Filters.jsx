// 'use client'
// import styles from '../../styles/Filters.module.css'

// export default function Filters({ language, content, activeFilter, onFilterChange }) {
//   const handleClick = (filter) => onFilterChange(filter)

//   return (
//     <section className={styles.filters}>
//       <div className="container">
//         <div className={styles.filterTabs}>
//           <button
//             className={`${styles.filterTab} ${activeFilter === 'all' ? styles.active : ''}`}
//             onClick={() => handleClick('all')}
//           >
//             {content[language].products.filters.all}
//           </button>
//           <button
//             className={`${styles.filterTab} ${activeFilter === 'facial' ? styles.active : ''}`}
//             onClick={() => handleClick('facial')}
//           >
//             {language === 'ar' ? 'مرطبات الوجه' : 'Facial Moisturizers'}
//           </button>
//           <button
//             className={`${styles.filterTab} ${activeFilter === 'body' ? styles.active : ''}`}
//             onClick={() => handleClick('body')}
//           >
//             {language === 'ar' ? 'مرطبات الجسم' : 'Body Moisturizers'}
//           </button>
//         </div>
//       </div>
//     </section>
//   )
// }

'use client'
import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import styles from '../../styles/Filters.module.css'

export default function Filters({ language, content, activeFilter, onFilterChange }) {
  const containerRef = useRef(null)

  useLayoutEffect(() => {
    // أنيميشن بسيط عند ظهور الفلاتر لأول مرة
    gsap.fromTo(
      `.${styles.filterTab}`,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, stagger: 0.1, duration: 0.5, ease: 'power2.out' }
    )
  }, [])

  const handleClick = (filter, e) => {
    // تأثير "Pulse" عند الضغط على الزر
    gsap.to(e.target, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: 'power1.inOut',
    })

    onFilterChange(filter)
  }

  return (
    <section className={styles.filters} ref={containerRef}>
      <div className="container">
        <div className={styles.filterTabs}>
          {[
            { id: 'all', label: content[language].products.filters.all },
            { id: 'facial', label: language === 'ar' ? 'مرطبات الوجه' : 'Facial Moisturizers' },
            { id: 'body', label: language === 'ar' ? 'مرطبات الجسم' : 'Body Moisturizers' },
          ].map((tab) => (
            <button
              key={tab.id}
              className={`${styles.filterTab} ${activeFilter === tab.id ? styles.active : ''}`}
              onClick={(e) => handleClick(tab.id, e)}
            >
              {tab.label}
              {activeFilter === tab.id && <span className={styles.activeDot}></span>}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
