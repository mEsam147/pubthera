// 'use client'

// import { useState, useRef, useEffect } from 'react'
// import gsap from 'gsap'

// import styles from '../../styles/productsStyle.module.css'
// import Link from 'next/link'
// import ProductCard from './ProductCard'
// import CategoryTabs from './CategoryTabs'
// import Filters from './Filters'

// export default function ProductsSection({ content, language, onAddToCart }) {
//   const [activeCategory, setActiveCategory] = useState('skincare')
//   const [activeFilter, setActiveFilter] = useState('all')
//   const [hoveredProduct, setHoveredProduct] = useState(null)

//   const sectionRef = useRef(null)

//   const products = [
//     {
//       id: 'prickly-pear-facial-moisturizer-oily-skin',
//       category: 'facial',
//       image: '/دهنيه/Oily 5.jpg',
//       hoverImage: '/دهنيه/Oily 1.jpg',
//       price: 479,
//       priceDisplay: '479.00 EGP',
//       contentKey: 'serum',
//     },
//     {
//       id: 'prickly-pear-facial-moisturizer-dry-skin',
//       category: 'facial',
//       image: '/جاف/Dry 5.jpg',
//       hoverImage: '/جاف/Dry 3.jpg',
//       price: 479,
//       priceDisplay: '479.00 EGP',
//       contentKey: 'moisturizer',
//     },
//     {
//       id: 'prickly-pear-body-lotion',
//       category: 'body',
//       image: '/لوشن/SHA01366.jpg',
//       hoverImage: '/لوشن/SHA01372.jpg',
//       price: 389,
//       priceDisplay: '389.00 EGP',
//       contentKey: 'cleanser',
//     },
//   ]

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       // Animate product cards when visible
//       if (activeCategory === 'skincare') {
//         gsap.fromTo(
//           `.${styles.productsGrid} > div`, // Target direct children (ProductCard wrappers)
//           { y: 50, opacity: 0 },
//           {
//             y: 0,
//             opacity: 1,
//             duration: 0.6,
//             stagger: 0.1,
//             ease: 'power2.out',
//             clearProps: 'transform', // Important to allow hover transforms later if needed on wrapper
//           }
//         )
//       }
//       // Animate healthcare message
//       else if (activeCategory === 'healthcare') {
//         gsap.fromTo(
//           `.${styles.comingSoonBox}`,
//           { scale: 0.8, opacity: 0 },
//           { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }
//         )
//       }
//     }, sectionRef)

//     return () => ctx.revert()
//   }, [activeCategory, activeFilter])

//   return (
//     <section className={styles.productsSection} ref={sectionRef}>
//       <div className="container">
//         <CategoryTabs
//           language={language}
//           activeCategory={activeCategory}
//           onCategoryChange={setActiveCategory}
//         />

//         {activeCategory === 'skincare' && (
//           <Filters
//             language={language}
//             content={content}
//             activeFilter={activeFilter}
//             onFilterChange={setActiveFilter}
//           />
//         )}

//         {activeCategory === 'healthcare' && (
//           <div className={styles.healthcareComingSoon}>
//             <div className={styles.comingSoonBox}>
//               <div className={styles.comingSoonIcon}>🏥</div>
//               <h3>{language === 'ar' ? 'قريباً' : 'Coming Soon'}</h3>
//               <p>
//                 {language === 'ar'
//                   ? 'منتجات الرعاية الصحية ستكون متاحة قريباً'
//                   : 'Healthcare products coming soon'}
//               </p>
//             </div>
//           </div>
//         )}

//         {activeCategory === 'skincare' && (
//           <div className={styles.productsGrid}>
//             {products
//               .filter((p) => activeFilter === 'all' || p.category === activeFilter)
//               .map((product) => (
//                 <ProductCard
//                   key={product.id}
//                   product={product}
//                   language={language}
//                   content={content}
//                   hoveredProduct={hoveredProduct}
//                   setHoveredProduct={setHoveredProduct}
//                   onAddToCart={onAddToCart}
//                 />
//               ))}
//           </div>
//         )}
//       </div>
//     </section>
//   )
// }

'use client'

import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'

import styles from '../../styles/productsStyle.module.css'
import ProductCard from './ProductCard'
import CategoryTabs from './CategoryTabs'
import Filters from './Filters'

export default function ProductsSection({ content, language, onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState('skincare')
  const [activeFilter, setActiveFilter] = useState('all')
  const [hoveredProduct, setHoveredProduct] = useState(null)

  const sectionRef = useRef(null)
  const gridRef = useRef(null)

  const products = [
    {
      id: 'prickly-pear-facial-moisturizer-oily-skin',
      category: 'facial',
      image: '/دهنيه/Oily 5.jpg',
      hoverImage: '/دهنيه/Oily 1.jpg',
      price: 479,
      priceDisplay: '479.00 EGP',
      contentKey: 'serum',
    },
    {
      id: 'prickly-pear-facial-moisturizer-dry-skin',
      category: 'facial',
      image: '/جاف/Dry 5.jpg',
      hoverImage: '/جاف/Dry 3.jpg',
      price: 479,
      priceDisplay: '479.00 EGP',
      contentKey: 'moisturizer',
    },
    {
      id: 'prickly-pear-body-lotion',
      category: 'body',
      image: '/لوشن/SHA01366.jpg',
      hoverImage: '/لوشن/SHA01372.jpg',
      price: 389,
      priceDisplay: '389.00 EGP',
      contentKey: 'cleanser',
    },
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. أنيميشن شبكة المنتجات (Staggered Entrance)
      if (activeCategory === 'skincare' && gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          {
            y: 40,
            opacity: 0,
            scale: 0.9,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'back.out(1.2)', // حركة ارتدادية خفيفة تعطي حيوية
            clearProps: 'all',
          }
        )
      }

      // 2. أنيميشن رسالة "قريباً" (Healthcare)
      if (activeCategory === 'healthcare') {
        gsap.fromTo(
          `.${styles.comingSoonBox}`,
          { y: 30, opacity: 0, rotationX: -15 },
          {
            y: 0,
            opacity: 1,
            rotationX: 0,
            duration: 0.8,
            ease: 'power3.out',
            transformPerspective: 1000,
          }
        )

        // تحريك الأيقونة بشكل مستمر (Floating)
        gsap.to(`.${styles.comingSoonIcon}`, {
          y: -10,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [activeCategory, activeFilter])

  return (
    <section className={styles.productsSection} ref={sectionRef}>
      <div className="container">
        {/* العناوين والتصنيفات */}
        <CategoryTabs
          language={language}
          activeCategory={activeCategory}
          onCategoryChange={(cat) => {
            // إضافة حركة سريعة للخروج قبل تغيير الحالة
            gsap.to(gridRef.current?.children || [], {
              opacity: 0,
              y: -20,
              stagger: 0.05,
              duration: 0.3,
              onComplete: () => setActiveCategory(cat),
            })
          }}
        />

        {activeCategory === 'skincare' && (
          <Filters
            language={language}
            content={content}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
        )}

        {/* محتوى الرعاية الصحية */}
        {activeCategory === 'healthcare' && (
          <div className={styles.healthcareComingSoon}>
            <div className={styles.comingSoonBox}>
              <div className={styles.comingSoonIcon}>🏥</div>
              <h3>{language === 'ar' ? 'قريباً' : 'Coming Soon'}</h3>
              <p>
                {language === 'ar'
                  ? 'منتجات الرعاية الصحية ستكون متاحة قريباً'
                  : 'Healthcare products coming soon'}
              </p>
            </div>
          </div>
        )}

        {/* محتوى العناية بالبشرة */}
        {activeCategory === 'skincare' && (
          <div className={styles.productsGrid} ref={gridRef}>
            {products
              .filter((p) => activeFilter === 'all' || p.category === activeFilter)
              .map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  language={language}
                  content={content}
                  hoveredProduct={hoveredProduct}
                  setHoveredProduct={setHoveredProduct}
                  onAddToCart={onAddToCart}
                />
              ))}
          </div>
        )}
      </div>
    </section>
  )
}
