'use client'

import Link from 'next/link'
import styles from './Breadcrumb.module.css'

export default function Breadcrumb({ product, language, content }) {
  if (!product) return null

  const breadcrumbContent = content[language].productDetail.breadcrumb
  const productName = language === 'ar' ? product.nameAr : product.name

  return (
    <nav className={styles.breadcrumb} itemScope itemType="https://schema.org/BreadcrumbList">
      {/* Home Link */}
      <span itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
        <Link href="/" itemProp="item" className={styles.link}>
          <span itemProp="name">{breadcrumbContent.home}</span>
        </Link>
        <meta itemProp="position" content="1" />
      </span>

      <span className={styles.separator}>/</span>

      {/* Products Collection Link */}
      <span itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
        <Link href="/products" itemProp="item" className={styles.link}>
          <span itemProp="name">{breadcrumbContent.products}</span>
        </Link>
        <meta itemProp="position" content="2" />
      </span>

      <span className={styles.separator}>/</span>

      {/* Current Product - Active State */}
      <span itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
        <span itemProp="name" className={styles.current}>
          {productName}
        </span>
        <meta itemProp="position" content="3" />
      </span>
    </nav>
  )
}
