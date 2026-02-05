'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import styles from '../../app/product/[id]/product.module.css'

export default function ProductTabs({ product, activeTab, setActiveTab, language, content }) {
  const contentRef = useRef(null)

  const tabConfig = [
    {
      id: 'description',
      label: content[language].productDetail.tabs.description,
      content: language === 'ar' ? product.descriptionAr : product.description,
    },
    {
      id: 'ingredients',
      label: content[language].productDetail.tabs.ingredients,
      isList: true,
      content: language === 'ar' ? product.ingredients : product.ingredientsEn,
    },
    {
      id: 'usage',
      label: content[language].productDetail.tabs.usage,
      content: language === 'ar' ? product.usageAr : product.usage,
    },
    {
      id: 'texture',
      label: language === 'ar' ? 'الملمس' : 'Texture',
      content: language === 'ar' ? product.textureAr : product.texture,
    },
    {
      id: 'indications',
      label: language === 'ar' ? 'دواعي الاستخدام' : 'Indications',
      content: language === 'ar' ? product.indicationsAr : product.indications,
    },
    {
      id: 'recommendations',
      label: language === 'ar' ? 'الاحتياطات' : 'Recommendations',
      content: language === 'ar' ? product.recommendationsAr : product.recommendations,
    },
    {
      id: 'storage',
      label: language === 'ar' ? 'التخزين' : 'Storage',
      content: language === 'ar' ? product.storageAr : product.storage,
    },
  ]

  const currentTabData = tabConfig.find((t) => t.id === activeTab)

  useEffect(() => {
    if (contentRef.current) {
      // Content reveal animation
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
      )
    }
  }, [activeTab])

  return (
    <section className={styles.tabsSection}>
      <div className={styles.tabsContainer}>
        {/* Modern Pill Navigation */}
        <nav className={styles.tabHeaders}>
          {tabConfig.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.tabHeader} ${activeTab === tab.id ? styles.active : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
              {activeTab === tab.id && <span className={styles.activeIndicator} />}
            </button>
          ))}
        </nav>

        {/* Minimalist Content Card */}
        <div className={styles.tabWrapper}>
          <div className={styles.tabContent} ref={contentRef}>
            {currentTabData && (
              <div className={styles.tabPane}>
                <div className={styles.paneHeader}>
                  <span className={styles.decorativeLine} />
                  <h3>{currentTabData.label}</h3>
                  <span className={styles.decorativeLine} />
                </div>

                {currentTabData.isList ? (
                  <ul className={styles.ingredientsGrid}>
                    {currentTabData.content.map((item, idx) => (
                      <li key={idx} className={styles.ingredientCard}>
                        <span className={styles.bullet}>✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className={styles.textContainer}>
                    <p className={styles.tabText}>{currentTabData.content}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
