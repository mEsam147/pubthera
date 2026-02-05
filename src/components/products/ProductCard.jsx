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
              {/* Eye Icon Button (Navigate to Product) */}
              <Link href={`/products/${product.id}`} className={styles.iconButtonEye}>
                <div className={styles.buttonContent}>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </div>
              </Link>

              {/* Cart Icon Button (Existing) */}
              <button className={styles.iconButton} onClick={handleAdd}>
                <svg
                  width="22"
                  height="22"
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
