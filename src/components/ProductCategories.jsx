'use client'
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import styles from '../styles/ProductCategories.module.css'
import { useLanguage } from '../app/contexts/LanguageContext'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function ProductCategories() {
  const { language, content } = useLanguage()
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const cardsRef = useRef([])

  const categories = [
    { data: content[language].home.sections.healthcare, icon: '💊' },
    { data: content[language].home.sections.skincare, icon: '🧴' },
  ]

  // Canvas Logic (Particles)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let particles = []
    let animationFrameId

    const resize = () => {
      if (!containerRef.current) return
      canvas.width = containerRef.current.offsetWidth
      canvas.height = containerRef.current.offsetHeight
    }

    class Particle {
      constructor() {
        this.reset()
      }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.vx = (Math.random() - 0.5) * 0.4
        this.vy = (Math.random() - 0.5) * 0.4
        this.radius = Math.random() * 1.2 + 1
      }
      update() {
        this.x += this.vx
        this.y += this.vy
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1
      }
    }

    const init = () => {
      resize()
      particles = Array.from({ length: 50 }, () => new Particle())
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p, i) => {
        p.update()
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(224, 60, 49, 0.2)'
        ctx.fill()
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(224, 60, 49, ${0.15 * (1 - dist / 120)})`
            ctx.stroke()
          }
        }
      })
      animationFrameId = requestAnimationFrame(draw)
    }

    init()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  useGSAP(
    () => {
      cardsRef.current.forEach((card) => {
        if (!card) return
        const border = card.querySelector(`.${styles.electricBorder}`)
        const listItems = card.querySelectorAll('li')

        // Set initial states to prevent jumping
        gsap.set(card, { opacity: 0, y: 30 })
        gsap.set(listItems, { opacity: 0, x: -10 })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse', // Ensures it comes back if you scroll up
          },
        })

        tl.to(card, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
        })
          .to(
            border,
            {
              opacity: 1,
              duration: 0.05,
              repeat: 9,
              yoyo: true,
              ease: 'none',
            },
            '-=0.3'
          )
          // Keep it partially visible (Infinite look)
          .to(border, { opacity: 0.4, duration: 0.5 })
          .to(
            listItems,
            {
              opacity: 1,
              x: 0,
              stagger: 0.1,
              duration: 0.5,
            },
            '-=0.2'
          )
      })
    },
    { scope: containerRef }
  )

  const handleMouseMove = (e, index) => {
    const card = cardsRef.current[index]
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // Set CSS variables for the interactive glow
    card.style.setProperty('--mouse-x', `${x}px`)
    card.style.setProperty('--mouse-y', `${y}px`)

    const rotateX = (y - rect.height / 2) / 12
    const rotateY = (rect.width / 2 - x) / 12

    gsap.to(card, {
      rotateX,
      rotateY,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 1000,
    })
  }

  const handleMouseLeave = (index) => {
    const card = cardsRef.current[index]
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'power4.out',
    })
  }

  return (
    <section ref={containerRef} className={styles.categories}>
      <canvas ref={canvasRef} className={styles.molecularCanvas} />
      <div className="container">
        <div className={styles.headerArea}>
          <h2 className={styles.title}>{content[language].home.labels.ourProductCategories}</h2>
        </div>
        <div className={styles.categoryGrid}>
          {categories.map((cat, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className={styles.categoryItem}
              onMouseMove={(e) => handleMouseMove(e, index)}
              onMouseLeave={() => handleMouseLeave(index)}
            >
              <div className={styles.electricBorder}></div>
              <div className={styles.cardHeader}>
                <div className={styles.categoryIcon}>{cat.icon}</div>
                <h3>{cat.data.title}</h3>
              </div>
              <div className={styles.cardBody}>
                <ul className={styles.categoryList}>
                  {cat.data.content.map((item, i) => (
                    <li key={i}>
                      <span className={styles.check}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
