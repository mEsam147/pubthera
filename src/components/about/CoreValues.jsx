// // 'use client'
// // import React from 'react'
// // import styles from '../../styles/CoreValues.module.css'
// // import { useLanguage } from '../../app/contexts/LanguageContext'

// // const CoreValues = () => {
// //   const { language, content } = useLanguage()

// //   // Safely access the core values array
// //   const coreValues = content[language]?.home?.company?.coreValues || []

// //   return (
// //     <section className={styles.coreValues}>
// //       <div className="container">
// //         <h2 className={styles.sectionTitle}>{content[language].about.coreValues.title}</h2>

// //         <div className={styles.valuesGrid}>
// //           {coreValues.map((value, index) => (
// //             <div key={index} className={styles.valueCard}>
// //               <h3>{value}</h3>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   )
// // }

// // export default CoreValues

// 'use client'
// import React, { useRef } from 'react'
// import gsap from 'gsap'
// import { useGSAP } from '@gsap/react'
// import styles from '../../styles/CoreValues.module.css'
// import { useLanguage } from '../../app/contexts/LanguageContext'

// const CoreValues = () => {
//   const { language, content } = useLanguage()
//   const marqueeRef = useRef(null)

//   // Safely access the core values array
//   const coreValues = content[language]?.home?.company?.coreValues || []

//   // We double the array to ensure there's no "gap" during the loop
//   const displayValues = [...coreValues, ...coreValues]

//   useGSAP(
//     () => {
//       const marquee = marqueeRef.current
//       if (!marquee) return

//       // Create the seamless loop
//       const tl = gsap.to(marquee, {
//         xPercent: -50, // Move halfway (since we doubled the array)
//         ease: 'none',
//         duration: 20, // Adjust speed here (higher = slower)
//         repeat: -1,
//       })

//       // Pause on hover
//       marquee.addEventListener('mouseenter', () => tl.pause())
//       marquee.addEventListener('mouseleave', () => tl.play())

//       return () => tl.kill()
//     },
//     { dependencies: [language] }
//   )

//   return (
//     <section className={styles.coreValues}>
//       <div className="container">
//         <h2 className={styles.sectionTitle}>{content[language].about.coreValues.title}</h2>
//       </div>

//       <div className={styles.marqueeWrapper}>
//         <div ref={marqueeRef} className={styles.marqueeContent}>
//           {displayValues.map((value, index) => (
//             <div key={index} className={styles.valueCard}>
//               <span className={styles.dot}></span>
//               <h3>{value}</h3>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Decorative gradient masks to fade edges */}
//       <div className={styles.fadeLeft}></div>
//       <div className={styles.fadeRight}></div>
//     </section>
//   )
// }

// export default CoreValues

'use client'
import React, { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import styles from '../../styles/CoreValues.module.css'
import { useLanguage } from '../../app/contexts/LanguageContext'

const CoreValues = () => {
  const { language, content } = useLanguage()
  const marqueeRef = useRef(null)
  const isRTL = language === 'ar'

  const coreValues = content[language]?.home?.company?.coreValues || []
  // Triple the values for a very long, seamless marquee track
  const displayValues = [...coreValues, ...coreValues, ...coreValues]

  useGSAP(
    () => {
      const marquee = marqueeRef.current
      if (!marquee) return

      // Determine movement:
      // LTR (English) moves from 0 to -33.33% (left)
      // RTL (Arabic) moves from -33.33% to 0 (right)
      const xTarget = isRTL ? '33.33%' : '-33.33%'

      const tl = gsap.to(marquee, {
        x: xTarget,
        ease: 'none',
        duration: 25, // Slower is usually more premium
        repeat: -1,
      })

      // Hover controls
      const pause = () => tl.pause()
      const play = () => tl.play()

      marquee.addEventListener('mouseenter', pause)
      marquee.addEventListener('mouseleave', play)

      return () => {
        tl.kill()
        marquee.removeEventListener('mouseenter', pause)
        marquee.removeEventListener('mouseleave', play)
      }
    },
    { dependencies: [language] }
  )

  return (
    <section className={`${styles.coreValues} ${isRTL ? styles.rtl : ''}`}>
      <div className="container">
        <h2 className={styles.sectionTitle}>{content[language].home.labels.ourCoreValues}</h2>
      </div>

      <div className={styles.marqueeWrapper}>
        <div ref={marqueeRef} className={styles.marqueeContent}>
          {displayValues.map((value, index) => (
            <div key={index} className={styles.marqueeCard}>
              <span className={styles.dot}></span>
              <h3>{value}</h3>
            </div>
          ))}
        </div>

        {/* Visual overlays to fade the edges */}
        <div className={styles.fadeOverlayLeft}></div>
        <div className={styles.fadeOverlayRight}></div>
      </div>
    </section>
  )
}

export default CoreValues
