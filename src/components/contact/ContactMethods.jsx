'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from '../../styles/ContactMethods.module.css'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function ContactMethods({ language, content }) {
  const containerRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation when section enters viewport
      gsap.fromTo(
        `.${styles.method}`,
        {
          opacity: 0,
          y: 60,
          scale: 0.9,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          },
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const methods = [
    {
      icon: '📱',
      title: content[language].contact.methods.whatsapp,
      value: '+20 103 100 7445',
      link: 'https://wa.me/201031007445',
      btnText: content[language].contact.methods.chatNow,
      type: 'whatsapp',
    },
    {
      icon: '📞',
      title: content[language].contact.methods.phone,
      value: '+20 103 100 7445',
      link: 'tel:+201031007445',
      btnText: content[language].contact.methods.callNow,
      type: 'phone',
    },
    {
      icon: '✉️',
      title: content[language].contact.methods.email,
      value: 'info@pubthera.com',
      link: 'mailto:info@pubthera.com',
      btnText: content[language].contact.methods.sendEmail,
      type: 'email',
    },
  ]

  return (
    <section className={styles.contactMethods} ref={containerRef}>
      <div className="container">
        <div className={styles.methodsGrid}>
          {methods.map((method, idx) => (
            <div key={idx} className={styles.method}>
              <div className={styles.methodIcon}>{method.icon}</div>
              <h3>{method.title}</h3>
              <p>
                <span dir="ltr">{method.value}</span>
              </p>
              <a
                href={method.link}
                target={method.type === 'whatsapp' ? '_blank' : '_self'}
                rel={method.type === 'whatsapp' ? 'noopener noreferrer' : ''}
                className={styles.methodBtn}
              >
                {method.btnText}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
