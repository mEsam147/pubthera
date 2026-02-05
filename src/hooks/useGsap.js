'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const useGsap = (ref) => {
  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      // 1️⃣ Fade in container
      tl.from('.heroContainer', {
        opacity: 0,
        duration: 1.2,
        ease: 'power2.out',
      })

      // 2️⃣ Title
      tl.from('.heroContent h1', {
        y: 80,
        opacity: 0,
        filter: 'blur(6px)',
        duration: 1.2,
        ease: 'power3.out',
      }, '-=0.6')

      // 3️⃣ Subtitle
      tl.from('.heroContent p', {
        y: 40,
        opacity: 0,
        duration: 1,
      }, '-=1')

      // 4️⃣ Buttons
      tl.from('.heroButtons a', {
        y: 20,
        opacity: 0,
        stagger: 0.25,
        ease: 'back.out(1.7)',
      }, '-=0.8')

      // 5️⃣ Product image
      tl.from('.productShowcase img', {
        scale: 0.7,
        rotateY: 20,
        opacity: 0,
        duration: 1.5,
        ease: 'power2.out',
      }, '-=1')

      // 6️⃣ Badge pulse
      tl.from('.productBadge', {
        y: -30,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(2)',
        onComplete: () => {
          gsap.to('.productBadge', {
            scale: 1.1,
            repeat: -1,
            yoyo: true,
            duration: 1.5,
            ease: 'sine.inOut',
          })
        },
      }, '-=1')

      // 7️⃣ Parallax product
      gsap.to('.productShowcase', {
        yPercent: -15,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // 8️⃣ Parallax hero content
      gsap.to('.heroContent', {
        yPercent: 5,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

    }, ref)

    return () => ctx.revert()
  }, [ref])
}
