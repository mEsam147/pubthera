// 'use client'
// import { useRef, useState } from 'react'
// import Image from 'next/image'
// import gsap from 'gsap'
// import { useGSAP } from '@gsap/react'
// import styles from '../styles/Hero.module.css'
// import { useLanguage } from '../app/contexts/LanguageContext'

// export default function HeroSection() {
//   const { language, content } = useLanguage()
//   const [isSettled, setIsSettled] = useState(false)

//   const containerRef = useRef(null)
//   const productWrapperRef = useRef(null)
//   const contentRef = useRef(null)
//   const bgRef = useRef(null)
//   const floatingElements = useRef([])

//   const isRTL = language === 'ar'

//   useGSAP(
//     () => {
//       const tl = gsap.timeline({
//         defaults: { ease: 'expo.inOut' },
//         onComplete: () => setIsSettled(true),
//       })

//       // إعدادات البداية (Invisible State)
//       gsap.set(productWrapperRef.current, {
//         position: 'fixed',
//         top: '50%',
//         left: '50%',
//         xPercent: -50,
//         yPercent: -50,
//         scale: 0.6,
//         opacity: 0,
//         zIndex: 100,
//       })

//       gsap.set(`.${styles.heroContent} > *`, {
//         opacity: 0,
//         y: 30,
//         x: isRTL ? 40 : -40,
//       })

//       // سلسلة الدخول الفخمة
//       tl.to(productWrapperRef.current, {
//         opacity: 1,
//         scale: 1.4,
//         duration: 1.5,
//         ease: 'power4.out',
//       })
//         .to(productWrapperRef.current, {
//           left: isRTL ? '25%' : '75%',
//           scale: 1,
//           duration: 2,
//         })
//         .to(bgRef.current, { clipPath: 'circle(150% at 50% 50%)', duration: 2 }, '-=2')
//         .to(
//           `.${styles.heroContent} > *`,
//           {
//             opacity: 1,
//             y: 0,
//             x: 0,
//             duration: 1,
//             stagger: 0.1,
//             ease: 'power3.out',
//           },
//           '-=1'
//         )
//         .set(productWrapperRef.current, {
//           position: 'absolute',
//           left: isRTL ? '25%' : '75%',
//           top: '50%',
//         })
//     },
//     { scope: containerRef, dependencies: [language] }
//   )

//   // تأثير Parallax احترافي (Mouse Interaction)
//   const handleMouseMove = (e) => {
//     if (!isSettled) return

//     const { clientX, clientY } = e
//     const xPos = clientX / window.innerWidth - 0.5
//     const yPos = clientY / window.innerHeight - 0.5

//     // 1. تحريك المنتج (أسرع حركة + Tilt 3D)
//     gsap.to(productWrapperRef.current, {
//       x: xPos * 60,
//       y: yPos * 60,
//       rotateY: xPos * 20, // تأثير دوران ثلاثي الأبعاد
//       rotateX: -yPos * 20,
//       duration: 0.8,
//       ease: 'power2.out',
//     })

//     // 2. تحريك النصوص (حركة خفيفة عكس الماوس)
//     gsap.to(contentRef.current, {
//       x: xPos * -30,
//       y: yPos * -30,
//       duration: 1,
//       ease: 'power2.out',
//     })

//     // 3. تحريك الجزيئات الخلفية (سرعات متفاوتة)
//     floatingElements.current.forEach((el, i) => {
//       const speed = (i + 1) * 20
//       gsap.to(el, {
//         x: xPos * speed,
//         y: yPos * speed,
//         duration: 1.5 + i * 0.1,
//         ease: 'power3.out',
//       })
//     })
//   }

//   return (
//     <section ref={containerRef} className={styles.heroWrapper} onMouseMove={handleMouseMove}>
//       {/* خلفية بتأثير Gradient متحرك */}
//       <div ref={bgRef} className={styles.animatedBg}></div>

//       {/* جزيئات طائرة (Floating Particles) لتعميق الـ Parallax */}
//       {[...Array(5)].map((_, i) => (
//         <div
//           key={i}
//           ref={(el) => (floatingElements.current[i] = el)}
//           className={`${styles.particle} ${styles[`p${i}`]}`}
//         />
//       ))}

//       <div className="container">
//         <div className={styles.heroGrid} style={{ direction: isRTL ? 'rtl' : 'ltr' }}>
//           <div ref={contentRef} className={styles.heroContent}>
//             <h1>{content[language].home.hero.title}</h1>
//             <p>{content[language].home.hero.subtitle}</p>
//             <div className={styles.heroButtons}>
//               <button className={styles.btnPrimary}>
//                 {content[language].home.buttons.exploreProducts}
//               </button>
//               <button className={styles.btnSecondary}>
//                 {content[language].home.buttons.learnMore}
//               </button>
//             </div>
//           </div>

//           <div className={styles.heroProduct}>
//             <div className={styles.placeholder}></div>
//           </div>
//         </div>
//       </div>

//       <div ref={productWrapperRef} className={styles.productStage}>
//         <div className={styles.mainImgWrapper}>
//           <Image
//             src="/جاف/Dry 1.jpg"
//             alt="Premium Product"
//             width={450}
//             height={550}
//             className={styles.mainImg}
//             priority
//           />
//           <div className={styles.glowEffect}></div>
//         </div>
//       </div>
//     </section>
//   )
// }

'use client'
import { useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import styles from '../styles/Hero.module.css'
import { useLanguage } from '../app/contexts/LanguageContext'

export default function HeroSection() {
  const { language, content } = useLanguage()
  const [isSettled, setIsSettled] = useState(false)

  const containerRef = useRef(null)
  const productWrapperRef = useRef(null)
  const contentRef = useRef(null)
  const bgRef = useRef(null)
  const floatingElements = useRef([])

  const isRTL = language === 'ar'

  useGSAP(
    () => {
      const isMobile = window.innerWidth <= 992
      const tl = gsap.timeline({
        defaults: { ease: 'expo.inOut' },
        onComplete: () => setIsSettled(true),
      })

      // Initial State
      gsap.set(productWrapperRef.current, {
        position: 'fixed',
        top: '50%',
        left: '50%',
        xPercent: -50,
        yPercent: -50,
        // scale: 0.6,
        scale: isMobile ? 0.4 : 0.6,
        opacity: 0,
        zIndex: 100,
      })

      gsap.set(`.${styles.heroContent} > *`, {
        opacity: 0,
        y: 30,
        x: isMobile ? 0 : isRTL ? 40 : -40,
      })

      // Luxury Entrance Sequence
      tl.to(productWrapperRef.current, {
        opacity: 1,
        scale: isMobile ? 1.1 : 1.2,
        // scale: 1.2,
        duration: 1.5,
        ease: 'power4.out',
      })
        .to(productWrapperRef.current, {
          // Desktop: moves to side | Mobile: moves to top center
          left: isMobile ? '50%' : isRTL ? '25%' : '75%',
          top: isMobile ? '18%' : '50%',
          scale: isMobile ? 1.8 : 1.2,
          duration: 2,
        })
        .to(bgRef.current, { clipPath: 'circle(150% at 50% 50%)', duration: 2 }, '-=2')
        .to(
          `.${styles.heroContent} > *`,
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 1,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '-=1'
        )
        .set(productWrapperRef.current, {
          position: 'absolute',
        })
    },
    { scope: containerRef, dependencies: [language] }
  )

  const handleMouseMove = (e) => {
    if (!isSettled || window.innerWidth < 992) return // Disable parallax on mobile for performance

    const { clientX, clientY } = e
    const xPos = clientX / window.innerWidth - 0.5
    const yPos = clientY / window.innerHeight - 0.5

    gsap.to(productWrapperRef.current, {
      x: xPos * 60,
      y: yPos * 60,
      rotateY: xPos * 20,
      rotateX: -yPos * 20,
      duration: 0.8,
      ease: 'power2.out',
    })

    gsap.to(contentRef.current, {
      x: xPos * -30,
      y: yPos * -30,
      duration: 1,
      ease: 'power2.out',
    })
  }

  return (
    <section ref={containerRef} className={styles.heroWrapper} onMouseMove={handleMouseMove}>
      <div ref={bgRef} className={styles.animatedBg}></div>

      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          ref={(el) => (floatingElements.current[i] = el)}
          className={`${styles.particle} ${styles[`p${i}`]}`}
        />
      ))}

      <div className="container">
        <div className={styles.heroGrid} style={{ direction: isRTL ? 'rtl' : 'ltr' }}>
          <div ref={contentRef} className={styles.heroContent}>
            <h1>{content[language].home.hero.title}</h1>
            <p>{content[language].home.hero.subtitle}</p>
            <div className={styles.heroButtons}>
              <button className={styles.btnPrimary}>
                {content[language].home.buttons.exploreProducts}
              </button>
              <button className={styles.btnSecondary}>
                {content[language].home.buttons.learnMore}
              </button>
            </div>
          </div>

          <div className={styles.heroProduct}>
            {/* The placeholder maintains the space in the grid on desktop */}
            <div className={styles.placeholder}></div>
          </div>
        </div>
      </div>

      <div ref={productWrapperRef} className={styles.productStage}>
        <div className={styles.mainImgWrapper}>
          <Image
            src="/جاف/Dry 1.jpg"
            alt="Premium Product"
            width={700}
            height={700}
            className={styles.mainImg}
            priority
          />
          <div className={styles.glowEffect}></div>
        </div>
      </div>
    </section>
  )
}
