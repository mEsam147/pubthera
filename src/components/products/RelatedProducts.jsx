// // 'use client'

// // import Image from 'next/image'
// // import Link from 'next/link'
// // import styles from '../../app/product/[id]/product.module.css'

// // export default function RelatedProducts({
// //   products,
// //   currentProductId,
// //   category,
// //   language,
// //   content,
// // }) {
// //   // Filter logic: same category, but not the current product
// //   const relatedItems = Object.values(products)
// //     .filter((p) => p.id !== currentProductId && p.category === category)
// //     .slice(0, 3)

// //   if (relatedItems.length === 0) return null

// //   return (
// //     <div className={styles.relatedProducts}>
// //       <h2>{content[language].productDetail.relatedProducts}</h2>
// //       <div className={styles.relatedGrid}>
// //         {relatedItems.map((relatedProduct) => (
// //           <div key={relatedProduct.id} className={styles.relatedCard}>
// //             <div className={styles.relatedImageWrapper}>
// //               <Image
// //                 src={relatedProduct.image}
// //                 alt={relatedProduct.name}
// //                 width={150}
// //                 height={150}
// //                 style={{ objectFit: 'contain' }}
// //               />
// //             </div>
// //             <h4>{language === 'ar' ? relatedProduct.nameAr : relatedProduct.name}</h4>
// //             <p className={styles.relatedPrice}>
// //               {relatedProduct.price} {language === 'ar' ? 'جنيه' : 'EGP'}
// //             </p>
// //             <Link href={`/product/${relatedProduct.id}`} className="btn btn-secondary">
// //               {content[language].productDetail.viewDetails}
// //             </Link>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   )
// // }

// 'use client'

// import { useEffect, useRef } from 'react'
// import Image from 'next/image'
// import Link from 'next/link'
// import gsap from 'gsap'
// import styles from '../../app/product/[id]/product.module.css'

// export default function RelatedProducts({
//   products,
//   currentProductId,
//   category,
//   language,
//   content,
// }) {
//   const sectionRef = useRef(null)
//   const gridRef = useRef(null)

//   const relatedItems = Object.values(products)
//     .filter((p) => p.id !== currentProductId && p.category === category)
//     .slice(0, 3)

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       // Staggered reveal animation
//       gsap.from('.relatedItem', {
//         scrollTrigger: {
//           trigger: sectionRef.current,
//           start: 'top 80%',
//         },
//         y: 50,
//         opacity: 0,
//         duration: 0.8,
//         stagger: 0.2,
//         ease: 'expo.out',
//       })
//     }, sectionRef)

//     return () => ctx.revert()
//   }, [])

//   if (relatedItems.length === 0) return null

//   return (
//     <section className={styles.relatedProducts} ref={sectionRef}>
//       <div className={styles.relatedHeader}>
//         <span className={styles.sectionSubtitle}>
//           {language === 'ar' ? 'اكتشف المزيد' : 'Discover More'}
//         </span>
//         <h2>{content[language].productDetail.relatedProducts}</h2>
//       </div>

//       <div className={styles.relatedGrid} ref={gridRef}>
//         {relatedItems.map((relatedProduct) => (
//           <div key={relatedProduct.id} className={`${styles.relatedCard} relatedItem`}>
//             <Link href={`/product/${relatedProduct.id}`} className={styles.cardLink}>
//               <div className={styles.relatedImageWrapper}>
//                 <Image
//                   src={relatedProduct.image}
//                   alt={relatedProduct.name}
//                   fill
//                   className={styles.relatedImg}
//                 />
//               </div>

//               <div className={styles.relatedInfo}>
//                 <h4>{language === 'ar' ? relatedProduct.nameAr : relatedProduct.name}</h4>
//                 <div className={styles.priceContainer}>
//                   <p className={styles.relatedPrice}>
//                     {relatedProduct.price} <span>{language === 'ar' ? 'جنيه' : 'EGP'}</span>
//                   </p>
//                 </div>
//               </div>
//             </Link>
//           </div>
//         ))}
//       </div>
//     </section>
//   )
// }

'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import styles from '../../app/product/[id]/product.module.css'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function RelatedProducts({
  products,
  currentProductId,
  category,
  language,
  content,
}) {
  const sectionRef = useRef(null)

  const relatedItems = Object.values(products)
    .filter((p) => p.id !== currentProductId && p.category === category)
    .slice(0, 3)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.relatedItem', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        },
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: 'power4.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  if (relatedItems.length === 0) return null

  return (
    <section className={styles.relatedSection} ref={sectionRef}>
      <div className={styles.relatedHeader}>
        <div className={styles.accentLine} />
        <h2 className={styles.relatedTitle}>{content[language].productDetail.relatedProducts}</h2>
      </div>

      <div className={styles.relatedGrid}>
        {relatedItems.map((relatedProduct) => (
          <div key={relatedProduct.id} className={`${styles.relatedCard} relatedItem`}>
            <Link href={`/product/${relatedProduct.id}`} className={styles.cardLink}>
              <div className={styles.imageContainer}>
                <Image
                  src={relatedProduct.image}
                  alt={relatedProduct.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={styles.actualImage}
                />
                <div className={styles.hoverReveal}>
                  <span>{language === 'ar' ? 'عرض المنتج' : 'Quick View'}</span>
                </div>
              </div>

              <div className={styles.relatedInfo}>
                <h4 className={styles.itemTitle}>
                  {language === 'ar' ? relatedProduct.nameAr : relatedProduct.name}
                </h4>
                <div className={styles.priceWrapper}>
                  <span className={styles.currency}>{language === 'ar' ? 'جنيه' : 'EGP'}</span>
                  <span className={styles.priceAmount}>{relatedProduct.price}</span>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}
