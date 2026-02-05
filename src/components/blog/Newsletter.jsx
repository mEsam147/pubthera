'use client'

import { useState, useRef, useLayoutEffect } from 'react'
import { Send, CheckCircle2, Sparkles } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from '../../styles/Newsletter.module.css'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Newsletter({ language, content }) {
  const [status, setStatus] = useState('idle')
  const sectionRef = useRef(null)
  const cardRef = useRef(null)
  const contentRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance: Soft slide up with a "zoom-in" effect
      gsap.from(cardRef.current, {
        scale: 0.95,
        opacity: 0,
        y: 60,
        duration: 1.5,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        },
      })

      // Floating particles background animation
      gsap.to(`.${styles.floatingDot}`, {
        y: -40,
        x: 'random(-20, 20)',
        duration: 'random(2, 4)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.3,
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'loading') return

    setStatus('loading')

    // Simulate API Call
    setTimeout(() => {
      // Transition Timeline
      const tl = gsap.timeline()

      tl.to(contentRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.4,
        onComplete: () => setStatus('success'),
      })

      tl.fromTo(
        `.${styles.successMessage}`,
        { scale: 0.8, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.7)' }
      )
    }, 1500)
  }

  const newsletter = content[language].blogs.newsletter

  return (
    <section className={styles.newsletter} ref={sectionRef}>
      {/* Decorative background elements */}
      <div className={styles.floatingDot} style={{ top: '10%', left: '5%' }}></div>
      <div className={styles.floatingDot} style={{ bottom: '15%', right: '8%' }}></div>

      <div className="container">
        <div className={styles.glassCard} ref={cardRef}>
          <div className={styles.cardInner} ref={contentRef}>
            {status !== 'success' ? (
              <>
                <div className={styles.headerArea}>
                  <div className={styles.badge}>
                    <Sparkles size={14} className={styles.sparkleIcon} />
                    <span>{language === 'ar' ? 'حصري' : 'Exclusive'}</span>
                  </div>
                  <h2>{newsletter.title}</h2>
                  <p>{newsletter.description}</p>
                </div>

                <form className={styles.newsletterForm} onSubmit={handleSubmit}>
                  <div className={styles.inputWrapper}>
                    <input
                      type="email"
                      placeholder={newsletter.placeholder}
                      required
                      className={styles.emailInput}
                    />
                    <div className={styles.inputFocusBorder}></div>
                  </div>
                  <button type="submit" className={styles.submitBtn}>
                    {status === 'loading' ? (
                      <span className={styles.loader}></span>
                    ) : (
                      <>
                        <span>{newsletter.subscribe}</span>
                        <Send size={18} className={styles.sendIcon} />
                      </>
                    )}
                  </button>
                </form>

                <div className={styles.benefits}>
                  {newsletter.benefits.map((benefit, index) => (
                    <div key={index} className={styles.benefitItem}>
                      <div className={styles.dot}></div>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className={styles.successMessage}>
                <div className={styles.successIconWrapper}>
                  <CheckCircle2 size={48} />
                </div>
                <h3>{language === 'ar' ? 'تم الاشتراك بنجاح!' : 'Perfectly Subscribed!'}</h3>
                <p>{language === 'ar' ? 'أهلا بك في عائلتنا.' : 'Welcome to the family.'}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
