// 'use client'
// import { useRef } from 'react'
// import Image from 'next/image'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'
// import { useGSAP } from '@gsap/react'
// import styles from '../styles/ProductIntro.module.css'
// import Link from 'next/link'
// import { ArrowRight } from 'lucide-react'

// if (typeof window !== 'undefined') {
//   gsap.registerPlugin(ScrollTrigger)
// }

// export default function ProductIntro({
//   image,
//   isReversed = false,
//   title,
//   description,
//   benefits = [],
//   price,
//   buttonText,
// }) {
//   const sectionRef = useRef(null)
//   const cardRef = useRef(null)
//   const overlayRef = useRef(null)
//   const imgRef = useRef(null)

//   useGSAP(
//     () => {
//       let mm = gsap.matchMedia()

//       mm.add('(min-width: 901px)', () => {
//         const tl = gsap.timeline({
//           scrollTrigger: {
//             trigger: sectionRef.current,
//             start: 'top 10%',
//             end: '+=220%', // How long the pinning lasts
//             pin: true,
//             scrub: 1, // Smooth interaction
//             anticipatePin: 1,
//           },
//         })

//         // 1. Zoom into the card and scale the image
//         tl.to(
//           cardRef.current,
//           {
//             width: '95%',
//             maxWidth: '1400px',
//             height: '90vh',
//             duration: 0.3,
//             ease: 'elastic',
//           },
//           0
//         )

//         tl.to(
//           imgRef.current,
//           {
//             scale: 1.1,
//             filter: 'brightness(0.7)',
//             duration: 0.3,
//           },
//           0
//         )

//         // 2. Reveal the overlay content automatically on scroll
//         tl.to(
//           overlayRef.current,
//           {
//             y: 0,
//             opacity: 1,
//             duration: 0,
//             ease: 'power3.out',
//           },
//           0.1
//         )

//         // 3. Side text fades out as we focus on the card
//         tl.to(
//           `.${styles.sideText}`,
//           {
//             opacity: 1,
//             // x: isReversed ? 100 : 100,
//             duration: 0.2,
//           },
//           0
//         )
//       })
//     },
//     { scope: sectionRef }
//   )

//   return (
//     <section ref={sectionRef} className={styles.productIntro}>
//       <div className={styles.container}>
//         <div className={`${styles.stickyWrapper} ${isReversed ? styles.reversed : ''}`}>
//           <div ref={cardRef} className={styles.imageCard}>
//             <Image
//               ref={imgRef}
//               src={image}
//               alt={title}
//               width={1200}
//               height={800}
//               className={styles.mainImg}
//               priority
//             />

//             <div ref={overlayRef} className={styles.infoOverlay}>
//               <div className={styles.overlayContent}>
//                 <div className={styles.meta}>
//                   <span className={styles.categoryBadge}>Premium Collection</span>
//                   {/* <h2 className={styles.overlayTitle}>{title}</h2> */}
//                 </div>

//                 <p className={styles.overlayDesc}>{description}</p>

//                 <div className={styles.overlayBenefits}>
//                   {benefits.map((b, i) => (
//                     <span key={i} className={styles.tag}>
//                       ✓ {b}
//                     </span>
//                   ))}
//                 </div>

//                 <div className={styles.overlayFooter}>
//                   <div className={styles.priceGroup}>
//                     <span className={styles.priceLabel}>Starting from</span>
//                     <span className={styles.overlayPrice}>{price}</span>
//                   </div>
//                   <Link href="/products" className={styles.overlayBtn}>
//                     {buttonText}
//                     <span>
//                       <ArrowRight size={15} />
//                     </span>
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className={styles.sideText}>
//             <span className={styles.scrollHint}>Discovery</span>
//             <h3 className={styles.mainTitle}>{title}</h3>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

'use client'
import { useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import styles from '../styles/ProductIntro.module.css'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function ProductIntro({
  image,
  isReversed = false,
  title,
  description,
  benefits = [],
  price,
  buttonText,
}) {
  const sectionRef = useRef(null)
  const cardRef = useRef(null)
  const overlayRef = useRef(null)
  const imgRef = useRef(null)

  useGSAP(
    () => {
      let mm = gsap.matchMedia()

      // Desktop Animation (Existing)
      mm.add('(min-width: 901px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 10%',
            end: '+=220%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        })

        tl.to(
          cardRef.current,
          { width: '95%', maxWidth: '1400px', height: '90vh', duration: 0.3, ease: 'power2.out' },
          0
        )
          .to(imgRef.current, { scale: 1.1, filter: 'brightness(0.7)', duration: 0.3 }, 0)
          .to(overlayRef.current, { y: 0, opacity: 1, duration: 0.1 }, 0.1)
      })

      // NEW: Mobile Animation (900px and below)
      mm.add('(max-width: 900px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 60%', // Trigger when the top of card is 60% down the screen
            toggleActions: 'play none none reverse',
          },
        })

        // Step 1: Dim the image slightly to make text readable
        tl.to(imgRef.current, {
          filter: 'brightness(0.5)',
          scale: 1.05,
          duration: 0.8,
        })
          // Step 2: Slide the content up
          .to(
            overlayRef.current,
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: 'power4.out',
            },
            '-=0.4'
          )
          // Step 3: Stagger the text inside (optional but looks great)
          .from(
            `.${styles.overlayContent} > *`,
            {
              opacity: 1,
              y: 20,
              stagger: 0.1,
              duration: 0.5,
            },
            '-=0.8'
          )
      })
    },
    { scope: sectionRef }
  )

  return (
    <section ref={sectionRef} className={styles.productIntro}>
      <div className={styles.container}>
        <div className={`${styles.stickyWrapper} ${isReversed ? styles.reversed : ''}`}>
          <div ref={cardRef} className={styles.imageCard}>
            <Image
              ref={imgRef}
              src={image}
              alt={title}
              width={1200}
              height={800}
              className={styles.mainImg}
              priority
            />

            <div ref={overlayRef} className={styles.infoOverlay}>
              <div className={styles.overlayContent}>
                <div className={styles.meta}>
                  <span className={styles.categoryBadge}>Premium Collection</span>
                  <h2 className={styles.mobileVisibleTitle}>{title}</h2>
                </div>

                <p className={styles.overlayDesc}>{description}</p>

                <div className={styles.overlayBenefits}>
                  {benefits.map((b, i) => (
                    <span key={i} className={styles.tag}>
                      ✓ {b}
                    </span>
                  ))}
                </div>

                <div className={styles.overlayFooter}>
                  <div className={styles.priceGroup}>
                    <span className={styles.priceLabel}>Starting from</span>
                    <span className={styles.overlayPrice}>{price}</span>
                  </div>
                  <Link href="/products" className={styles.overlayBtn}>
                    {buttonText} <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.sideText}>
            <span className={styles.scrollHint}>Discovery</span>
            <h3 className={styles.mainTitle}>{title}</h3>
          </div>
        </div>
      </div>
    </section>
  )
}
