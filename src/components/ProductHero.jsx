// 'use client'
// import { useLayoutEffect, useRef } from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'
// import styles from '../styles/ProductHero.module.css'

// gsap.registerPlugin(ScrollTrigger)

// export default function ProductHero({ title, badge }) {
//   const sectionRef = useRef(null)
//   const titleRef = useRef(null)
//   const bgRef = useRef(null)

//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//       // 1. حركة دخول العنوان (Glow Entrance)
//       gsap.fromTo(
//         titleRef.current,
//         {
//           opacity: 0,
//           y: 50,
//           textShadow: '0 0 0px rgba(255,255,255,0)',
//         },
//         {
//           opacity: 1,
//           y: 0,
//           duration: 1.5,
//           ease: 'power4.out',
//           textShadow: '0 0 30px rgba(255,255,255,0.6)', // توهج ناعم عند الدخول
//         }
//       )

//       // 2. حركة الـ Parallax للخلفية عند السكرول
//       gsap.to(bgRef.current, {
//         yPercent: 30, // تحريك الخلفية بنسبة 30% لأسفل
//         ease: 'none',
//         scrollTrigger: {
//           trigger: sectionRef.current,
//           start: 'top top',
//           end: 'bottom top',
//           scrub: true, // الحركة مرتبطة مباشرة بسرعة السكرول
//         },
//       })
//     }, sectionRef)

//     return () => ctx.revert() // تنظيف الذاكرة
//   }, [])

//   return (
//     <section ref={sectionRef} className={styles.hero}>
//       {/* طبقة الخلفية المتحركة */}
//       <div ref={bgRef} className={styles.parallaxBg}></div>

//       <div className="container" style={{ position: 'relative', zIndex: 3 }}>
//         <div className={styles.heroContent}>
//           <div className={styles.premiumBadge}>
//             <span>{badge}</span>
//           </div>
//           <h1 ref={titleRef}>{title}</h1>
//         </div>
//       </div>
//     </section>
//   )
// }

'use client'
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from '../styles/ProductHero.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function ProductHero({ title, badge }) {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const badgeRef = useRef(null)
  const bgRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. الأنييميشن المبدئي عند تحميل الصفحة (Entrance)
      const entranceTl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      entranceTl
        .fromTo(bgRef.current, { scale: 1.2, opacity: 0 }, { scale: 1, opacity: 0.6, duration: 2 })
        .fromTo(
          titleRef.current,
          { y: 60, opacity: 0, filter: 'blur(10px)' },
          { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.5 },
          '-=1.2'
        )
        .fromTo(
          badgeRef.current,
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1 },
          '-=1'
        )

      // 2. أنيميشن السكرول (The Cinematic Scroll)
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1, // يجعل الحركة سلسة وتتبع السكرول بنعومة
          pin: true, // يثبت السكشن أثناء الحركة لزيادة التأثير السينمائي
        },
      })

      scrollTl
        .to(
          titleRef.current,
          {
            y: -150,
            scale: 1.1,
            opacity: 0,
            filter: 'blur(15px)',
            textShadow: '0 0 50px rgba(255,255,255,0.8)',
          },
          0
        )
        .to(
          badgeRef.current,
          {
            y: -100,
            scale: 0.9,
            opacity: 0,
          },
          0
        )
        .to(
          bgRef.current,
          {
            scale: 1.3,
            yPercent: 20,
            opacity: 0.2,
          },
          0
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className={styles.hero}>
      <div ref={bgRef} className={styles.parallaxBg}></div>

      <div className="container" style={{ position: 'relative', zIndex: 3 }}>
        <div className={styles.heroContent}>
          <div ref={badgeRef} className={styles.premiumBadge}>
            <span>{badge}</span>
          </div>
          <h1 ref={titleRef}>{title}</h1>
        </div>
      </div>
    </section>
  )
}
