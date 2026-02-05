// 'use client'

// import { useState, useEffect, useLayoutEffect, useRef } from 'react'
// import styles from './products.module.css'
// import { useLanguage } from '../contexts/LanguageContext'
// import { useCart } from '../contexts/CartContext'
// import CartNotification from '../components/CartNotification'
// import { generateOfferCatalogSchema } from '../lib/metadata'
// import ProductHero from '@/components/ProductHero'
// import ProductsSection from '@/components/products/ProductsSection'
// import gsap from 'gsap'

// export default function Products() {
//   const { language, content } = useLanguage()
//   const { addToCart } = useCart()

//   // State management
//   const [activeCategory, setActiveCategory] = useState('skincare')
//   const [quantities, setQuantities] = useState({})
//   const [notification, setNotification] = useState({ isVisible: false, product: null, quantity: 1 })

//   // Ref for GSAP scoping
//   const mainContainerRef = useRef(null)

//   // GSAP Animation Logic
//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//       // 1. Animate the Header (Icon + Title)
//       gsap.fromTo(
//         `.${styles.categoryHeader}`,
//         { y: 40, opacity: 0 },
//         { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
//       )

//       // 2. Animate Information Cards (Ingredients & Subcategories)
//       gsap.fromTo(
//         `.${styles.ingredientCard}, .${styles.subcategoryItem}`,
//         { y: 60, opacity: 0, scale: 0.95 },
//         {
//           y: 0,
//           opacity: 1,
//           scale: 1,
//           duration: 0.7,
//           stagger: 0.15,
//           ease: 'back.out(1.4)',
//           delay: 0.2,
//         }
//       )

//       // 3. Elastic effect for the section emoji/icon
//       gsap.fromTo(
//         `.${styles.categoryIcon}`,
//         { scale: 0, rotation: -20 },
//         { scale: 1, rotation: 0, duration: 1, ease: 'elastic.out(1, 0.5)', delay: 0.1 }
//       )
//     }, mainContainerRef)

//     return () => ctx.revert()
//   }, [activeCategory]) // Re-run whenever category changes

//   const handleAddToCart = (product, productId) => {
//     const quantity = quantities[productId] || 1
//     const productWithContent = {
//       ...product,
//       name: content[language].products[product.contentKey]?.name || product.name,
//       nameAr: content[language].products[product.contentKey]?.name || product.name,
//       quantity,
//     }
//     addToCart(productWithContent)
//     setNotification({
//       isVisible: true,
//       product: productWithContent,
//       quantity,
//     })
//   }

//   // Schema Injection
//   useEffect(() => {
//     let offerSchema = document.getElementById('offer-catalog-schema')
//     if (!offerSchema) {
//       offerSchema = document.createElement('script')
//       offerSchema.id = 'offer-catalog-schema'
//       offerSchema.type = 'application/ld+json'
//       document.head.appendChild(offerSchema)
//     }
//     offerSchema.textContent = JSON.stringify(generateOfferCatalogSchema(language))

//     return () => {
//       const schema = document.getElementById('offer-catalog-schema')
//       if (schema) schema.remove()
//     }
//   }, [language])

//   return (
//     <div ref={mainContainerRef} className={styles.pageWrapper}>
//       {/* Hero Section */}
//       <ProductHero
//         title={content[language].products.hero.title}
//         badge={content[language].products.hero.badge}
//       />

//       {/* Main Products Grid with Category Switcher */}
//       <ProductsSection
//         content={content}
//         language={language}
//         onAddToCart={handleAddToCart}
//         onCategoryChange={setActiveCategory} // Ensure your component calls this
//       />

//       {/* Healthcare Category Details */}
//       {activeCategory === 'healthcare' && (
//         <section className={styles.categorySection} id="healthcare">
//           <div className="container">
//             <div className={styles.categoryHeader}>
//               <div className={styles.categoryIcon}>💊</div>
//               <h2>{content[language].products.categories.healthcare.title}</h2>
//             </div>
//             <div className={styles.categoryDescription}>
//               <h3>{content[language].products.categories.healthcare.subtitle}</h3>
//               <p>{content[language].products.categories.healthcare.description}</p>
//               <ul className={styles.categoryList}>
//                 {content[language].products.categories.healthcare.items.map((item, index) => (
//                   <li key={index}>{item}</li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </section>
//       )}

//       {/* Skincare Category Details */}

//       {activeCategory === 'skincare' && (
//         <section className={styles.categorySection} id="skincare">
//           <div className="container">
//             <div className={styles.categoryHeader}>
//               <div className={styles.categoryIcon}>🧴</div>
//               <h2>{content[language].products.categories.skincare.title}</h2>
//             </div>

//             {/* Core Ingredients Spotlight */}
//             <div className={styles.ingredientsInfo}>
//               <div className={styles.ingredientCard}>
//                 <div className={styles.ingredientBadge}>
//                   {content[language].products.ingredients.pricklyPear.badge}
//                 </div>
//                 <h3>{content[language].products.ingredients.pricklyPear.title}</h3>
//                 <p className={styles.ingredientDescription}>
//                   {content[language].products.ingredients.pricklyPear.description}
//                 </p>
//                 <ul className={styles.benefitsList}>
//                   {content[language].products.ingredients.pricklyPear.benefits.map(
//                     (benefit, index) => (
//                       <li key={index}>{benefit}</li>
//                     )
//                   )}
//                 </ul>
//               </div>

//               <div className={styles.ingredientCard}>
//                 <div className={styles.ingredientBadge}>
//                   {content[language].products.ingredients.ceramides.badge}
//                 </div>
//                 <h3>{content[language].products.ingredients.ceramides.title}</h3>
//                 <p className={styles.ingredientDescription}>
//                   {content[language].products.ingredients.ceramides.description}
//                 </p>
//                 <ul className={styles.benefitsList}>
//                   {content[language].products.ingredients.ceramides.benefits.map(
//                     (benefit, index) => (
//                       <li key={index}>{benefit}</li>
//                     )
//                   )}
//                 </ul>
//               </div>
//             </div>

//             {/* Sub-category Breakdown (Facial vs Body) */}
//             <div className={styles.categoryGrid}>
//               <div className={styles.subcategoryItem}>
//                 <h3>{content[language].products.categories.skincare.facial.title}</h3>
//                 <div className={styles.categoryDescription}>
//                   <p>{content[language].products.categories.skincare.facial.description}</p>
//                   <ul className={styles.categoryList}>
//                     {content[language].products.categories.skincare.facial.items.map(
//                       (item, index) => (
//                         <li key={index}>{item}</li>
//                       )
//                     )}
//                   </ul>
//                 </div>
//               </div>
//               <div className={styles.subcategoryItem}>
//                 <h3>{content[language].products.categories.skincare.body.title}</h3>
//                 <div className={styles.categoryDescription}>
//                   <p>{content[language].products.categories.skincare.body.description}</p>
//                   <ul className={styles.categoryList}>
//                     {content[language].products.categories.skincare.body.items.map(
//                       (item, index) => (
//                         <li key={index}>{item}</li>
//                       )
//                     )}
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>
//       )}

//       {/* Global Notifications */}
//       <CartNotification
//         isVisible={notification.isVisible}
//         onClose={() => setNotification({ isVisible: false, product: null, quantity: 1 })}
//         product={notification.product}
//         quantity={notification.quantity}
//       />
//     </div>
//   )
// }

'use client'

import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import styles from './products.module.css'
import { useLanguage } from '../contexts/LanguageContext'
import { useCart } from '../contexts/CartContext'
import CartNotification from '../components/CartNotification'
import { generateOfferCatalogSchema } from '../lib/metadata'
import ProductHero from '@/components/ProductHero'
import ProductsSection from '@/components/products/ProductsSection'
import gsap from 'gsap'

export default function Products() {
  const { language, content } = useLanguage()
  const { addToCart } = useCart()

  // إدارة الحالة (State)
  const [activeCategory, setActiveCategory] = useState('skincare')
  const [quantities, setQuantities] = useState({})
  const [notification, setNotification] = useState({ isVisible: false, product: null, quantity: 1 })

  // مرجع للتحكم في الأنيميشن
  const mainContainerRef = useRef(null)

  // منطق أنيميشن GSAP
  useLayoutEffect(() => {
    // التأكد من وجود العناصر قبل البدء
    const ctx = gsap.context(() => {
      // 1. أنيميشن العنوان الرئيسي (Header)
      gsap.fromTo(
        `.${styles.categoryHeader}`,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      )

      // 2. أنيميشن كروت المكونات والأقسام الفرعية (Stagger effect)
      gsap.fromTo(
        `.${styles.ingredientCard}, .${styles.subcategoryItem}`,
        { y: 50, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.15, // ظهور العناصر واحد تلو الآخر بفارق زمني بسيط
          ease: 'back.out(1.2)', // حركة ارتدادية بسيطة تعطي لمسة عصرية
          delay: 0.2,
        }
      )

      // 3. أنيميشن الأيقونات (تأثير مرن)
      gsap.fromTo(
        `.${styles.categoryIcon}`,
        { scale: 0, rotation: -45 },
        { scale: 1, rotation: 0, duration: 1, ease: 'elastic.out(1, 0.5)', delay: 0.1 }
      )

      // 4. أنيميشن القوائم (Checklists)
      gsap.fromTo(
        `.${styles.categoryList} li, .${styles.benefitsList} li`,
        { x: language === 'ar' ? 20 : -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, stagger: 0.05, delay: 0.5 }
      )
    }, mainContainerRef)

    return () => ctx.revert() // تنظيف الأنيميشن عند تغيير المكون
  }, [activeCategory, language]) // إعادة التشغيل عند تبديل التصنيف أو اللغة

  const handleAddToCart = (product, productId) => {
    const quantity = quantities[productId] || 1
    const productWithContent = {
      ...product,
      name: content[language].products[product.contentKey]?.name || product.name,
      nameAr: content[language].products[product.contentKey]?.name || product.name,
      quantity,
    }
    addToCart(productWithContent)
    setNotification({
      isVisible: true,
      product: productWithContent,
      quantity,
    })
  }

  // حقن بيانات السكيم (SEO)
  useEffect(() => {
    let offerSchema = document.getElementById('offer-catalog-schema')
    if (!offerSchema) {
      offerSchema = document.createElement('script')
      offerSchema.id = 'offer-catalog-schema'
      offerSchema.type = 'application/ld+json'
      document.head.appendChild(offerSchema)
    }
    offerSchema.textContent = JSON.stringify(generateOfferCatalogSchema(language))

    return () => {
      const schema = document.getElementById('offer-catalog-schema')
      if (schema) schema.remove()
    }
  }, [language])

  return (
    <div ref={mainContainerRef} className={styles.pageWrapper}>
      {/* قسم الهيرو */}
      <ProductHero
        title={content[language].products.hero.title}
        badge={content[language].products.hero.badge}
      />

      {/* قسم المنتجات مع مغير التصنيفات */}
      <ProductsSection
        content={content}
        language={language}
        onAddToCart={handleAddToCart}
        onCategoryChange={setActiveCategory}
      />

      {/* تفاصيل تصنيف الرعاية الطبية */}
      {activeCategory === 'healthcare' && (
        <section className={styles.categorySection} id="healthcare">
          <div className="container">
            <div className={styles.categoryHeader}>
              <div className={styles.categoryIcon}>💊</div>
              <h2>{content[language].products.categories.healthcare.title}</h2>
            </div>
            <div className={styles.categoryDescription}>
              <h3>{content[language].products.categories.healthcare.subtitle}</h3>
              <p>{content[language].products.categories.healthcare.description}</p>
              <ul className={styles.categoryList}>
                {content[language].products.categories.healthcare.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* تفاصيل تصنيف العناية بالبشرة */}
      {activeCategory === 'skincare' && (
        <section className={styles.categorySection} id="skincare">
          <div className="container">
            <div className={styles.categoryHeader}>
              <div className={styles.categoryIcon}>🧴</div>
              <h2>{content[language].products.categories.skincare.title}</h2>
            </div>

            {/* تسليط الضوء على المكونات الرئيسية */}
            <div className={styles.ingredientsInfo}>
              <div className={styles.ingredientCard}>
                <div className={styles.ingredientBadge}>
                  {content[language].products.ingredients.pricklyPear.badge}
                </div>
                <h3>{content[language].products.ingredients.pricklyPear.title}</h3>
                <p className={styles.ingredientDescription}>
                  {content[language].products.ingredients.pricklyPear.description}
                </p>
                <ul className={styles.benefitsList}>
                  {content[language].products.ingredients.pricklyPear.benefits.map(
                    (benefit, index) => (
                      <li key={index}>{benefit}</li>
                    )
                  )}
                </ul>
              </div>

              <div className={styles.ingredientCard}>
                <div className={styles.ingredientBadge}>
                  {content[language].products.ingredients.ceramides.badge}
                </div>
                <h3>{content[language].products.ingredients.ceramides.title}</h3>
                <p className={styles.ingredientDescription}>
                  {content[language].products.ingredients.ceramides.description}
                </p>
                <ul className={styles.benefitsList}>
                  {content[language].products.ingredients.ceramides.benefits.map(
                    (benefit, index) => (
                      <li key={index}>{benefit}</li>
                    )
                  )}
                </ul>
              </div>
            </div>

            {/* تقسيم التصنيفات الفرعية (وجه وجسم) */}
            <div className={styles.categoryGrid}>
              <div className={styles.subcategoryItem}>
                <h3>{content[language].products.categories.skincare.facial.title}</h3>
                <div className={styles.categoryDescription}>
                  <p>{content[language].products.categories.skincare.facial.description}</p>
                  <ul className={styles.categoryList}>
                    {content[language].products.categories.skincare.facial.items.map(
                      (item, index) => (
                        <li key={index}>{item}</li>
                      )
                    )}
                  </ul>
                </div>
              </div>
              <div className={styles.subcategoryItem}>
                <h3>{content[language].products.categories.skincare.body.title}</h3>
                <div className={styles.categoryDescription}>
                  <p>{content[language].products.categories.skincare.body.description}</p>
                  <ul className={styles.categoryList}>
                    {content[language].products.categories.skincare.body.items.map(
                      (item, index) => (
                        <li key={index}>{item}</li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* إشعارات السلة */}
      <CartNotification
        isVisible={notification.isVisible}
        onClose={() => setNotification({ isVisible: false, product: null, quantity: 1 })}
        product={notification.product}
        quantity={notification.quantity}
      />
    </div>
  )
}
