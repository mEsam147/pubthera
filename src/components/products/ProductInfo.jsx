'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import styles from '../../app/product/[id]/product.module.css'
import { ShoppingCart } from 'lucide-react'

export default function ProductInfo({
  product,
  language,
  content,
  quantity,
  setQuantity,
  handleAddToCart,
}) {
  const infoRef = useRef(null)
  const benefits = language === 'ar' ? product.benefits : product.benefitsEn

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: 'expo.out',
          duration: 1.2,
        },
      })

      // 1. Initial State: Set everything to 0 opacity and slightly down
      gsap.set(
        [
          '.productTitle',
          '.edaNotification',
          '.priceSection',
          '.shortDescription',
          '.stockStatus',
          '.purchaseSection',
          '.keyFeatures',
        ],
        { opacity: 0, y: 30 }
      )

      // 2. Sequential Reveal Timeline
      tl.to('.productTitle', { opacity: 1, y: 0 })
        .to('.edaNotification', { opacity: 1, y: 0 }, '-=1')
        .to('.priceSection', { opacity: 1, y: 0 }, '-=0.9')
        .to('.shortDescription', { opacity: 1, y: 0 }, '-=0.9')
        .to('.stockStatus', { opacity: 1, y: 0 }, '-=0.9')
        .to(
          '.purchaseSection',
          {
            opacity: 1,
            y: 0,
            ease: 'back.out(1.7)', // Give the UI controls a bit of "pop"
          },
          '-=0.8'
        )
        .to('.keyFeatures', { opacity: 1, y: 0 }, '-=0.8')
        // 3. Staggered reveal for the list items specifically
        .fromTo(
          '.benefitItem',
          { opacity: 0, x: language === 'ar' ? 20 : -20 },
          { opacity: 1, x: 0, stagger: 0.1, duration: 0.8 },
          '-=0.5'
        )
    }, infoRef)

    return () => ctx.revert()
  }, [language]) // Re-run if language changes to adjust X direction

  const animateClick = (e) => {
    gsap.fromTo(
      e.currentTarget,
      { scale: 0.96, backgroundColor: '#f0f0f0' },
      { scale: 1, backgroundColor: '', duration: 0.4, ease: 'power2.out' }
    )
    handleAddToCart()
  }

  return (
    <div className={styles.productInfo} ref={infoRef}>
      <h1 className={`productTitle ${styles.productTitle}`}>
        {language === 'ar' ? product.nameAr : product.name}
      </h1>

      {product.edaNotification && (
        <div className={`edaNotification ${styles.edaNotification}`}>
          <span className={styles.edaLabel}>
            {content[language].productDetail.edaNotification}:
          </span>
          <span className={styles.edaValue}>{product.edaNotification}</span>
        </div>
      )}

      <div className={`priceSection ${styles.priceSection}`}>
        <div className={styles.prices}>
          {product.oldPrice && <span className={styles.oldPrice}>{product.oldPrice}</span>}
          <span className={styles.currentPrice}>{product.price}.00 EGP</span>
        </div>
      </div>

      <div className={`shortDescription ${styles.shortDescription}`}>
        <p>{language === 'ar' ? product.descriptionAr : product.description}</p>
      </div>

      <div className={`stockStatus ${styles.stockStatus}`}>
        <span className={styles.inStock}>✓ in stock</span>
      </div>

      <div className={`purchaseSection ${styles.purchaseSection}`}>
        <div className={styles.quantitySelector}>
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className={styles.quantityBtn}
            disabled={quantity === 1}
          >
            -
          </button>
          <span className={styles.quantity}>{quantity}</span>
          <button onClick={() => setQuantity(quantity + 1)} className={styles.quantityBtn}>
            +
          </button>
        </div>

        <button onClick={animateClick} className={styles.addToCartBtn}>
          <ShoppingCart />
          {content[language].productDetail.addToCart || 'ADD TO CART'}
        </button>
      </div>

      <div className={`keyFeatures ${styles.keyFeatures}`}>
        <h3>{content[language].productDetail.keyFeatures}:</h3>
        <ul>
          {benefits.map((benefit, index) => (
            <li key={index} className="benefitItem">
              ✓ {benefit}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
