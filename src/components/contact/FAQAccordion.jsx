// 'use client'

// import { useState, useRef, useLayoutEffect } from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'
// import styles from '../../styles/FAQAccordion.module.css'

// if (typeof window !== 'undefined') {
//   gsap.registerPlugin(ScrollTrigger)
// }

// export default function FAQAccordion({ language, content }) {
//   const [activeIndex, setActiveIndex] = useState(null)
//   const containerRef = useRef(null)
//   const itemsRef = useRef([])

//   // 1. حماية البيانات (Safety Guard) لمنع Runtime Error
//   if (!content?.[language]?.contact?.faq) return null

//   const faqData = [
//     content[language].contact.faq.questions.order,
//     content[language].contact.faq.questions.special,
//     content[language].contact.faq.questions.cod,
//     content[language].contact.faq.questions.shipping,
//     content[language].contact.faq.questions.returns,
//     content[language].contact.faq.questions.sensitive,
//   ].filter(Boolean)

//   const toggleAccordion = (index) => {
//     const isOpening = activeIndex !== index
//     setActiveIndex(isOpening ? index : null)

//     // أنيميشن المحتوى باستخدام GSAP لإعطاء حركة فيزيائية ناعمة
//     itemsRef.current.forEach((el, i) => {
//       const contentEl = el.querySelector(`.${styles.answerWrapper}`)
//       const iconEl = el.querySelector(`.${styles.icon}`)

//       if (i === index && isOpening) {
//         gsap.to(contentEl, { height: 'auto', opacity: 1, duration: 0.5, ease: 'power2.out' })
//         gsap.to(iconEl, { rotation: 180, duration: 0.3 })
//       } else {
//         gsap.to(contentEl, { height: 0, opacity: 0, duration: 0.3, ease: 'power2.in' })
//         gsap.to(iconEl, { rotation: 0, duration: 0.3 })
//       }
//     })
//   }

//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//       // أنيميشن الدخول الفخم
//       gsap.from(itemsRef.current, {
//         opacity: 0,
//         x: language === 'ar' ? 50 : -50,
//         duration: 0.8,
//         stagger: 0.1,
//         ease: 'expo.out',
//         scrollTrigger: {
//           trigger: containerRef.current,
//           start: 'top 85%',
//         },
//       })
//     }, containerRef)
//     return () => ctx.revert()
//   }, [language])

//   return (
//     <section className={styles.faq} ref={containerRef}>
//       <div className="container">
//         <div className={styles.headerArea}>
//           <span className={styles.badge}>{content[language].contact.faq.badge || 'FAQ'}</span>
//           <h2 className={styles.faqTitle}>{content[language].contact.faq.title}</h2>
//         </div>

//         <div className={styles.accordionContainer}>
//           {faqData.map((item, index) => (
//             <div
//               key={index}
//               ref={(el) => (itemsRef.current[index] = el)}
//               className={`${styles.faqItem} ${activeIndex === index ? styles.active : ''}`}
//             >
//               <button className={styles.question} onClick={() => toggleAccordion(index)}>
//                 <h4>{item.question}</h4>
//                 <div className={styles.iconWrapper}>
//                   <span className={styles.icon}>↓</span>
//                 </div>
//               </button>

//               <div
//                 className={styles.answerWrapper}
//                 style={{ height: 0, opacity: 0, overflow: 'hidden' }}
//               >
//                 <div className={styles.answer}>
//                   <p>{item.answer}</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

'use client'

import { useState, useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from '../../styles/FAQAccordion.module.css'
import { ArrowUp } from 'lucide-react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function FAQAccordion({ language, content }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const containerRef = useRef(null)
  const itemsRef = useRef([])

  // حماية البيانات الشاملة
  if (!content?.[language]?.contact?.faq?.questions) return null

  const questions = content[language].contact.faq.questions
  const faqData = [
    questions.order,
    questions.special,
    questions.cod,
    questions.shipping,
    questions.returns,
    questions.sensitive,
  ].filter(Boolean)

  const toggleAccordion = (index) => {
    const isOpening = activeIndex !== index
    setActiveIndex(isOpening ? index : null)

    // تحريك كافة العناصر لضمان إغلاق القديم وفتح الجديد
    itemsRef.current.forEach((el, i) => {
      if (!el) return
      const contentEl = el.querySelector(`.${styles.answerWrapper}`)
      const iconEl = el.querySelector(`.${styles.icon}`)

      if (i === index && isOpening) {
        // فتح العنصر المختار
        gsap.to(contentEl, {
          height: 'auto',
          opacity: 1,
          duration: 0.5,
          ease: 'power2.out',
          overwrite: true,
        })
        gsap.to(iconEl, { rotation: 180, duration: 0.3 })
      } else {
        // إغلاق أي عنصر آخر
        gsap.to(contentEl, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.inOut',
          overwrite: true,
        })
        gsap.to(iconEl, { rotation: 0, duration: 0.3 })
      }
    })
  }

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(itemsRef.current, {
        opacity: 0,
        y: 20,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        },
      })
    }, containerRef)
    return () => ctx.revert()
  }, [language])

  return (
    <section className={styles.faq} ref={containerRef}>
      <div className="container">
        <div className={styles.headerArea}>
          <h2 className={styles.faqTitle}>{content[language].contact.faq.title}</h2>
        </div>

        <div className={styles.accordionContainer}>
          {faqData.map((item, index) => (
            <div
              key={index}
              ref={(el) => (itemsRef.current[index] = el)}
              className={`${styles.faqItem} ${activeIndex === index ? styles.active : ''}`}
            >
              <button
                className={styles.question}
                onClick={() => toggleAccordion(index)}
                type="button"
              >
                <h4>{item.question}</h4>
                <div className={styles.iconWrapper}>
                  <span className={styles.icon}>
                    <ArrowUp size={24} />
                  </span>
                </div>
              </button>

              <div
                className={styles.answerWrapper}
                style={{ height: 0, opacity: 0, overflow: 'hidden' }}
              >
                <div className={styles.answer}>
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
