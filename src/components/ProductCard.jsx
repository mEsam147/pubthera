import Image from 'next/image'
import Link from 'next/link'
import styles from './Products.module.css'

export default function ProductCard({
  product,
  language,
  content,
  isHovered,
  onMouseEnter,
  onMouseLeave,
  onAddToCart,
}) {
  const productContent = content[language].products.products[product.contentKey]

  return (
    <div className={styles.productWrapper}>
      <Link href={`/product/${product.id}`} className={styles.productLink}>
        <div
          className={`${styles.productCard} ${styles[product.contentKey]}`}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          {product.discount && <div className={styles.discountBadge}>{product.discount}</div>}

          <div className={styles.productImageWrapper}>
            <Image
              src={isHovered ? product.image : product.hoverImage || product.image}
              alt={productContent.name}
              width={350}
              height={400}
              className={styles.productImage}
              quality={95}
              priority
            />

            <div className={styles.productActions}>
              <Link
                href={`/product/${product.id}`}
                className={styles.iconButton}
                onClick={(e) => e.stopPropagation()}
              >
                <ViewIcon />
              </Link>
              <button
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  onAddToCart(product, productContent.name)
                }}
                className={styles.iconButton}
              >
                <CartIcon />
              </button>
            </div>
          </div>

          <div className={styles.productInfo}>
            <h3 className={styles.productName}>{productContent.name}</h3>
            <div className={styles.priceInfo}>
              {product.oldPrice && <span className={styles.oldPrice}>{product.oldPrice}</span>}
              <span className={styles.price}>{product.priceDisplay}</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}

// Small Icon Components to keep JSX clean
const ViewIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
)
