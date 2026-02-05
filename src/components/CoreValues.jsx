// // 'use client'

// // import { useRef } from 'react'
// // import gsap from 'gsap'
// // import { ScrollTrigger } from 'gsap/ScrollTrigger'
// // import { useGSAP } from '@gsap/react'
// // import styles from '../styles/CoreValues.module.css'
// // import { useLanguage } from '../app/contexts/LanguageContext'

// // if (typeof window !== 'undefined') {
// //   gsap.registerPlugin(ScrollTrigger)
// // }

// // export default function CoreValues() {
// //   const { language, content } = useLanguage()
// //   const containerRef = useRef(null)
// //   const itemsRef = useRef([])

// //   useGSAP(
// //     () => {
// //       // 1. Smooth Reveal for the Section Title
// //       gsap.from(`.${styles.sectionTitle}`, {
// //         opacity: 0,
// //         y: 60,
// //         rotateX: -15,
// //         duration: 1.5,
// //         ease: 'expo.out',
// //         scrollTrigger: {
// //           trigger: `.${styles.sectionTitle}`,
// //           start: 'top 90%',
// //           toggleActions: 'play none none reverse',
// //         },
// //       })

// //       // 2. Advanced Staggered Card Entrance
// //       // Using batch or simple stagger with a refined ease
// //       gsap.from(itemsRef.current, {
// //         opacity: 0,
// //         y: 80,
// //         rotationY: language === 'ar' ? -15 : 15, // Context-aware rotation
// //         scale: 0.9,
// //         transformOrigin: 'top center',
// //         stagger: {
// //           amount: 0.6,
// //           grid: 'auto',
// //           from: 'start',
// //         },
// //         duration: 1.2,
// //         ease: 'power4.out',
// //         scrollTrigger: {
// //           trigger: `.${styles.valuesGrid}`,
// //           start: 'top 85%',
// //         },
// //       })

// //       // 3. Floating Parallax for the Background Blob
// //       gsap.to(`.${styles.bgDecoration}`, {
// //         yPercent: -30,
// //         xPercent: 10,
// //         rotate: 20,
// //         scrollTrigger: {
// //           trigger: containerRef.current,
// //           start: 'top bottom',
// //           end: 'bottom top',
// //           scrub: 1, // Smoothly follows scroll
// //         },
// //       })
// //     },
// //     { scope: containerRef, dependencies: [language] }
// //   )

// //   // 4. Premium Hover Interaction
// //   const onHover = (e, index) => {
// //     gsap.to(itemsRef.current[index], {
// //       y: -15,
// //       scale: 1.03,
// //       rotationY: 0,
// //       borderColor: '#E03C31',
// //       boxShadow: '0 30px 60px rgba(224, 60, 49, 0.12)',
// //       duration: 0.5,
// //       ease: 'power3.out',
// //     })
// //     // Animate the number inside
// //     gsap.to(itemsRef.current[index].querySelector('span'), {
// //       color: '#E03C31',
// //       scale: 1.1,
// //       duration: 0.5,
// //     })
// //   }

// //   const onLeave = (e, index) => {
// //     gsap.to(itemsRef.current[index], {
// //       y: 0,
// //       scale: 1,
// //       borderColor: 'rgba(0, 0, 0, 0.03)',
// //       boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)',
// //       duration: 0.5,
// //       ease: 'power3.out',
// //     })
// //     gsap.to(itemsRef.current[index].querySelector('span'), {
// //       color: 'rgba(21, 5, 3, 0.1)',
// //       scale: 1,
// //       duration: 0.5,
// //     })
// //   }

// //   return (
// //     <section ref={containerRef} className={styles.coreValues}>
// //       <div className={styles.bgDecoration}></div>

// //       <div className="container">
// //         <h2 className={styles.sectionTitle}>{content[language].home.labels.ourCoreValues}</h2>

// //         <div className={styles.valuesGrid}>
// //           {content[language].home.company.coreValues.map((value, index) => (
// //             <div
// //               key={index}
// //               ref={(el) => (itemsRef.current[index] = el)}
// //               className={styles.valueCard}
// //               onMouseEnter={(e) => onHover(e, index)}
// //               onMouseLeave={(e) => onLeave(e, index)}
// //             >
// //               <div className={styles.cardInner}>
// //                 <div className={styles.itemNumber}>
// //                   <span>0{index + 1}</span>
// //                 </div>
// //                 <h3>{value}</h3>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   )
// // }

// 'use client'

// import { useRef } from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'
// import { useGSAP } from '@gsap/react'
// import styles from '../styles/CoreValues.module.css'
// import { useLanguage } from '../app/contexts/LanguageContext'

// if (typeof window !== 'undefined') {
//   gsap.registerPlugin(ScrollTrigger)
// }

// export default function CoreValues() {
//   const { language, content } = useLanguage()
//   const containerRef = useRef(null)
//   const itemsRef = useRef([])

//   useGSAP(
//     () => {
//       // 1. Smooth Reveal for the Section Title
//       gsap.from(`.${styles.sectionTitle}`, {
//         opacity: 0,
//         y: 60,
//         rotateX: -15,
//         duration: 1.5,
//         ease: 'expo.out',
//         scrollTrigger: {
//           trigger: `.${styles.sectionTitle}`,
//           start: 'top 90%',
//           toggleActions: 'play none none reverse',
//         },
//       })

//       // 2. Advanced Staggered Card Entrance
//       // Using batch or simple stagger with a refined ease
//       gsap.from(itemsRef.current, {
//         opacity: 0,
//         y: 80,
//         rotationY: language === 'ar' ? -15 : 15, // Context-aware rotation
//         scale: 0.9,
//         transformOrigin: 'top center',
//         stagger: {
//           amount: 0.6,
//           grid: 'auto',
//           from: 'start',
//         },
//         duration: 1.2,
//         ease: 'power4.out',
//         scrollTrigger: {
//           trigger: `.${styles.valuesGrid}`,
//           start: 'top 85%',
//         },
//       })

//       // 3. Floating Parallax for the Background Blob
//       gsap.to(`.${styles.bgDecoration}`, {
//         yPercent: -30,
//         xPercent: 10,
//         rotate: 20,
//         scrollTrigger: {
//           trigger: containerRef.current,
//           start: 'top bottom',
//           end: 'bottom top',
//           scrub: 1, // Smoothly follows scroll
//         },
//       })
//     },
//     { scope: containerRef, dependencies: [language] }
//   )

//   // 4. Premium Hover Interaction
//   const onHover = (e, index) => {
//     gsap.to(itemsRef.current[index], {
//       y: -15,
//       scale: 1.03,
//       rotationY: 0,
//       borderColor: '#E03C31',
//       boxShadow: '0 30px 60px rgba(224, 60, 49, 0.12)',
//       duration: 0.5,
//       ease: 'power3.out',
//     })
//     // Animate the number inside
//     gsap.to(itemsRef.current[index].querySelector('span'), {
//       color: '#E03C31',
//       scale: 1.1,
//       duration: 0.5,
//     })
//   }

//   const onLeave = (e, index) => {
//     gsap.to(itemsRef.current[index], {
//       y: 0,
//       scale: 1,
//       borderColor: 'rgba(0, 0, 0, 0.03)',
//       boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)',
//       duration: 0.5,
//       ease: 'power3.out',
//     })
//     gsap.to(itemsRef.current[index].querySelector('span'), {
//       color: 'rgba(21, 5, 3, 0.1)',
//       scale: 1,
//       duration: 0.5,
//     })
//   }

//   return (
//     <section ref={containerRef} className={styles.coreValues}>
//       <div className={styles.bgDecoration}></div>

//       <div className="container">
//         <h2 className={styles.sectionTitle}>{content[language].home.labels.ourCoreValues}</h2>

//         <div className={styles.valuesGrid}>
//           {content[language].home.company.coreValues.map((value, index) => (
//             <div
//               key={index}
//               ref={(el) => (itemsRef.current[index] = el)}
//               className={styles.valueCard}
//               onMouseEnter={(e) => onHover(e, index)}
//               onMouseLeave={(e) => onLeave(e, index)}
//             >
//               <div className={styles.cardInner}>
//                 <div className={styles.itemNumber}>
//                   <span>0{index + 1}</span>
//                 </div>
//                 <h3>{value}</h3>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import styles from '../styles/CoreValues.module.css'
import { useLanguage } from '../app/contexts/LanguageContext'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function CoreValues() {
  const { language, content } = useLanguage()
  const containerRef = useRef(null)
  const itemsRef = useRef([])
  const isRTL = language === 'ar'

  useGSAP(
    () => {
      // --- DISABLE SCROLL ANIMATIONS IN ARABIC ---
      if (isRTL) return

      // 1. Smooth Reveal for the Section Title
      gsap.from(`.${styles.sectionTitle}`, {
        opacity: 0,
        y: 60,
        rotateX: -15,
        duration: 1.5,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: `.${styles.sectionTitle}`,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
      })

      // 2. Advanced Staggered Card Entrance
      gsap.from(itemsRef.current, {
        opacity: 0,
        y: 80,
        rotationY: 15,
        scale: 0.9,
        transformOrigin: 'top center',
        stagger: {
          amount: 0.6,
          grid: 'auto',
          from: 'start',
        },
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: `.${styles.valuesGrid}`,
          start: 'top 85%',
        },
      })

      // 3. Floating Parallax for the Background Blob
      gsap.to(`.${styles.bgDecoration}`, {
        yPercent: -30,
        xPercent: 10,
        rotate: 20,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })
    },
    { scope: containerRef, dependencies: [language] }
  )

  // 4. Premium Hover Interaction (Keep enabled as it is user-triggered)
  const onHover = (e, index) => {
    if (!itemsRef.current[index]) return

    gsap.to(itemsRef.current[index], {
      y: -15,
      scale: 1.03,
      borderColor: '#E03C31',
      boxShadow: '0 30px 60px rgba(224, 60, 49, 0.12)',
      duration: 0.5,
      ease: 'power3.out',
    })

    const span = itemsRef.current[index].querySelector('span')
    if (span) {
      gsap.to(span, {
        color: '#E03C31',
        scale: 1.1,
        duration: 0.5,
      })
    }
  }

  const onLeave = (e, index) => {
    if (!itemsRef.current[index]) return

    gsap.to(itemsRef.current[index], {
      y: 0,
      scale: 1,
      borderColor: 'rgba(0, 0, 0, 0.03)',
      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)',
      duration: 0.5,
      ease: 'power3.out',
    })

    const span = itemsRef.current[index].querySelector('span')
    if (span) {
      gsap.to(span, {
        color: 'rgba(21, 5, 3, 0.1)',
        scale: 1,
        duration: 0.5,
      })
    }
  }

  return (
    <section ref={containerRef} className={`${styles.coreValues} ${isRTL ? styles.rtl : ''}`}>
      <div className={styles.bgDecoration}></div>

      <div className="container">
        <h2 className={styles.sectionTitle}>{content[language].home.labels.ourCoreValues}</h2>

        <div className={styles.valuesGrid}>
          {content[language].home.company.coreValues.map((value, index) => (
            <div
              key={index}
              ref={(el) => (itemsRef.current[index] = el)}
              className={styles.valueCard}
              onMouseEnter={(e) => onHover(e, index)}
              onMouseLeave={(e) => onLeave(e, index)}
            >
              <div className={styles.cardInner}>
                <div className={styles.itemNumber}>
                  <span>0{index + 1}</span>
                </div>
                <h3>{value}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
