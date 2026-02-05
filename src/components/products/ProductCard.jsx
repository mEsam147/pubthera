// // // 'use client'
// // // import Image from 'next/image'
// // // import Link from 'next/link'
// // // import styles from '../../styles/ProductCard.module.css'

// // // export default function ProductCard({
// // //   product,
// // //   language,
// // //   content,
// // //   hoveredProduct,
// // //   setHoveredProduct,
// // //   onAddToCart,
// // // }) {
// // //   const handleAdd = (e) => {
// // //     e.preventDefault()
// // //     e.stopPropagation()
// // //     const productData = {
// // //       id: product.id,
// // //       name: content[language].products.products[product.contentKey].name,
// // //       price: product.price,
// // //       image: product.image,
// // //     }
// // //     onAddToCart(productData)
// // //   }

// // //   return (
// // //     <div key={product.id}>
// // //       <Link href={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
// // //         <div
// // //           className={`${styles.productCard} ${styles[product.contentKey]}`}
// // //           onMouseEnter={() => setHoveredProduct(product.id)}
// // //           onMouseLeave={() => setHoveredProduct(null)}
// // //         >
// // //           <div className={styles.productImageWrapper}>
// // //             <Image
// // //               src={
// // //                 hoveredProduct === product.id ? product.image : product.hoverImage || product.image
// // //               }
// // //               alt={content[language].products.products[product.contentKey].name}
// // //               width={350}
// // //               height={400}
// // //               className={styles.productImage}
// // //               priority
// // //             />
// // //             <div className={styles.productActions}>
// // //               <button className={styles.iconButton} onClick={handleAdd}>
// // //                 <svg
// // //                   width="20"
// // //                   height="20"
// // //                   viewBox="0 0 24 24"
// // //                   fill="none"
// // //                   stroke="currentColor"
// // //                   strokeWidth="2"
// // //                 >
// // //                   <circle cx="9" cy="21" r="1"></circle>
// // //                   <circle cx="20" cy="21" r="1"></circle>
// // //                   <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
// // //                 </svg>
// // //               </button>
// // //             </div>
// // //           </div>
// // //           <div className={styles.productInfo}>
// // //             <h3 className={styles.productName}>
// // //               {content[language].products.products[product.contentKey].name}
// // //             </h3>
// // //             <div className={styles.priceInfo}>
// // //               <span className={styles.price}>{product.priceDisplay}</span>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </Link>
// // //     </div>
// // //   )
// // // }

// // 'use client'
// // import { useRef } from 'react'
// // import Image from 'next/image'
// // import Link from 'next/link'
// // import gsap from 'gsap'
// // import styles from '../../styles/ProductCard.module.css'

// // export default function ProductCard({
// //   product,
// //   language,
// //   content,
// //   hoveredProduct,
// //   setHoveredProduct,
// //   onAddToCart,
// // }) {
// //   const cardRef = useRef(null)
// //   const flareRef = useRef(null)

// //   const handleMouseMove = (e) => {
// //     const card = cardRef.current
// //     const flare = flareRef.current
// //     const rect = card.getBoundingClientRect()

// //     // حساب موقع الماوس داخل الكارت
// //     const x = e.clientX - rect.left
// //     const y = e.clientY - rect.top

// //     // تحويل الموقع إلى نسب مئوية للميل (-10 إلى 10 درجات مثلاً)
// //     const xRotation = ((y - rect.height / 2) / rect.height) * -15
// //     const yRotation = ((x - rect.width / 2) / rect.width) * 15

// //     gsap.to(card, {
// //       rotateX: xRotation,
// //       rotateY: yRotation,
// //       duration: 0.5,
// //       ease: 'power2.out',
// //       transformPerspective: 1000,
// //     })

// //     // تحريك نقطة الضوء (Flare)
// //     gsap.to(flare, {
// //       left: `${x}px`,
// //       top: `${y}px`,
// //       opacity: 1,
// //       duration: 0.2,
// //     })
// //   }

// //   const handleMouseLeave = () => {
// //     setHoveredProduct(null)
// //     const card = cardRef.current
// //     const flare = flareRef.current

// //     // إعادة الكارت لوضعه الطبيعي
// //     gsap.to(card, {
// //       rotateX: 0,
// //       rotateY: 0,
// //       duration: 0.8,
// //       ease: 'elastic.out(1, 0.5)',
// //     })

// //     // إخفاء الضوء
// //     gsap.to(flare, { opacity: 0, duration: 0.5 })
// //   }

// //   return (
// //     <div className={styles.cardContainer}>
// //       <Link href={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
// //         <div
// //           ref={cardRef}
// //           className={`${styles.productCard}`}
// //           onMouseMove={handleMouseMove}
// //           onMouseEnter={() => setHoveredProduct(product.id)}
// //           onMouseLeave={handleMouseLeave}
// //         >
// //           {/* طبقة الضوء (The Flare) */}
// //           <div ref={flareRef} className={styles.flare}></div>

// //           <div className={styles.productImageWrapper}>
// //             <Image
// //               src={
// //                 hoveredProduct === product.id ? product.image : product.hoverImage || product.image
// //               }
// //               alt="Product"
// //               width={350}
// //               height={400}
// //               className={styles.productImage}
// //             />
// //           </div>

// //           <div className={styles.productInfo}>
// //             <h3 className={styles.productName}>
// //               {content[language].products.products[product.contentKey].name}
// //             </h3>
// //             <div className={styles.priceInfo}>
// //               <span className={styles.price}>{product.priceDisplay}</span>
// //             </div>
// //           </div>
// //         </div>
// //       </Link>
// //     </div>
// //   )
// // }

// 'use client'
// import { useRef } from 'react'
// import Image from 'next/image'
// import Link from 'next/link'
// import gsap from 'gsap'
// import styles from '../../styles/ProductCard.module.css'

// export default function ProductCard({
//   product,
//   language,
//   content,
//   hoveredProduct,
//   setHoveredProduct,
//   onAddToCart,
// }) {
//   const cardRef = useRef(null)
//   const flareRef = useRef(null)
//   const imageRef = useRef(null)
//   const buttonRef = useRef(null)

//   const handleMouseMove = (e) => {
//     const card = cardRef.current
//     const flare = flareRef.current
//     const rect = card.getBoundingClientRect()

//     const x = e.clientX - rect.left
//     const y = e.clientY - rect.top

//     const xRotation = ((y - rect.height / 2) / rect.height) * -12 // زاوية ميل أنعم
//     const yRotation = ((x - rect.width / 2) / rect.width) * 12

//     gsap.to(card, {
//       rotateX: xRotation,
//       rotateY: yRotation,
//       duration: 0.5,
//       ease: 'power2.out',
//     })

//     gsap.to(flare, {
//       left: `${x}px`,
//       top: `${y}px`,
//       opacity: 0.8,
//       duration: 0.3,
//     })
//   }

//   const handleMouseLeave = () => {
//     setHoveredProduct(null)
//     gsap.to(cardRef.current, {
//       rotateX: 0,
//       rotateY: 0,
//       duration: 1,
//       ease: 'elastic.out(1, 0.4)',
//     })
//     gsap.to(flareRef.current, { opacity: 0, duration: 0.5 })
//   }

//   const handleAdd = (e) => {
//     e.preventDefault()
//     e.stopPropagation()

//     // أنيميشن زر السلة عند النقر
//     const tl = gsap.timeline()
//     tl.to(buttonRef.current, { scale: 0.8, duration: 0.1 })
//       .to(buttonRef.current, { scale: 1.2, duration: 0.2, ease: 'back.out(3)' })
//       .to(buttonRef.current, { scale: 1, duration: 0.1 })

//     const productData = {
//       id: product.id,
//       name: content[language].products.products[product.contentKey].name,
//       price: product.price,
//       image: product.image,
//     }
//     onAddToCart(productData)
//   }

//   return (
//     <div className={styles.cardContainer}>
//       <Link href={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
//         <div
//           ref={cardRef}
//           className={styles.productCard}
//           onMouseMove={handleMouseMove}
//           onMouseEnter={() => setHoveredProduct(product.id)}
//           onMouseLeave={handleMouseLeave}
//         >
//           <div ref={flareRef} className={styles.flare}></div>

//           <div className={styles.productImageWrapper}>
//             <Image
//               ref={imageRef}
//               src={
//                 hoveredProduct === product.id ? product.image : product.hoverImage || product.image
//               }
//               alt="Product"
//               width={350}
//               height={400}
//               className={styles.productImage}
//             />

//             {/* أزرار الأكشن تظهر فقط عند الهوفر بأنيميشن انسيابي */}
//             <div className={styles.productActions}>
//               <button ref={buttonRef} className={styles.iconButton} onClick={handleAdd}>
//                 <svg
//                   width="20"
//                   height="20"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2.5"
//                 >
//                   <circle cx="9" cy="21" r="1"></circle>
//                   <circle cx="20" cy="21" r="1"></circle>
//                   <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
//                 </svg>
//               </button>
//             </div>
//           </div>

//           <div className={styles.productInfo}>
//             <h3 className={styles.productName}>
//               {content[language].products.products[product.contentKey].name}
//             </h3>
//             <div className={styles.priceInfo}>
//               <span className={styles.price}>{product.priceDisplay}</span>
//             </div>
//           </div>
//         </div>
//       </Link>
//     </div>
//   )
// }

'use client'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import styles from '../../styles/ProductCard.module.css'

export default function ProductCard({
  product,
  language,
  content,
  hoveredProduct,
  setHoveredProduct,
  onAddToCart,
}) {
  const cardRef = useRef(null)
  const flareRef = useRef(null)
  const containerRef = useRef(null)

  const handleMouseMove = (e) => {
    const card = cardRef.current
    const flare = flareRef.current
    const rect = card.getBoundingClientRect()

    // حساب الإحداثيات بالنسبة لمركز الكارت
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2

    // زوايا الميل: جعلناها أكثر ديناميكية
    const rotateX = (y - centerY) / 10
    const rotateY = (centerX - x) / 10

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 1000,
    })

    // تحريك التوهج (Flare) ليعطي إحساس بانعكاس الضوء
    gsap.to(flare, {
      opacity: 1,
      x: x - 75, // 75 هي نصف عرض الـ flare
      y: y - 75,
      duration: 0.4,
    })
  }

  const handleMouseLeave = () => {
    setHoveredProduct(null)
    // العودة للوضع الطبيعي بتأثير ارتدادي (Elastic)
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 1.2,
      ease: 'elastic.out(1, 0.3)',
    })
    gsap.to(flareRef.current, { opacity: 0, duration: 0.5 })
  }

  const handleAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const productData = {
      id: product.id,
      name: content[language].products.products[product.contentKey].name,
      price: product.price,
      image: product.image,
    }
    onAddToCart(productData)
  }

  return (
    <div className={styles.cardContainer} ref={containerRef}>
      <Link href={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
        <div
          ref={cardRef}
          className={styles.productCard}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setHoveredProduct(product.id)}
          onMouseLeave={handleMouseLeave}
        >
          {/* طبقة الإضاءة الديناميكية */}
          <div ref={flareRef} className={styles.flare}></div>

          <div className={styles.productImageWrapper}>
            <Image
              src={
                hoveredProduct === product.id ? product.image : product.hoverImage || product.image
              }
              alt="Product"
              width={350}
              height={400}
              className={styles.productImage}
              priority
            />

            <div className={styles.productActions}>
              <button className={styles.iconButton} onClick={handleAdd}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                  <path d="M3 6h18"></path>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
              </button>
            </div>
          </div>

          <div className={styles.productInfo}>
            <h3 className={styles.productName}>
              {content[language].products.products[product.contentKey].name}
            </h3>
            <div className={styles.priceInfo}>
              <span className={styles.price}>{product.priceDisplay}</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}
