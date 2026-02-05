'use client'

import Image from 'next/image'
import styles from './about.module.css'
import { useLanguage } from '../contexts/LanguageContext'
import AboutSection from '@/components/AboutSection'
import HeroSection from '@/components/about/hero'
import OverviewSection from '@/components/about/OverviewSection'
import VisionMission from '@/components/about/VisionMission'
import CoreValues from '@/components/about/CoreValues'
import ProductCategories from '@/components/ProductCategories'
import KeyIngredients from '@/components/KeyIngredients'
import AboutProducts from '@/components/about/AboutProducts'
import ValuesSection from '@/components/about/ValuesSection'

export default function About() {
  const { language, content } = useLanguage()

  return (
    <>
      {/* Hero Section */}
      {/* <section
        className={styles.hero}
        style={{ paddingTop: "4rem", minHeight: "20vh" }}
      >
        <div className="container">
          <div className={styles.heroContent}>
            <h1>{content[language].about.hero.title}</h1>
            <p>{content[language].about.hero.subtitle}</p>
          </div>
        </div>
      </section> */}

      <HeroSection />

      <OverviewSection />

      {/* Company Overview Section */}
      {/* <section className={styles.overview}>
        <div className="container">
          <div className={styles.overviewContent}>
            <h2>{content[language].about.overview.title}</h2>
            <p>{content[language].home.company.overview}</p>
            <div className={styles.companyStats}>
              <div className={styles.stat}>
                <h3>2024</h3>
                <p>{content[language].about.overview.stats.founded}</p>
              </div>
              <div className={styles.stat}>
                <h3>{content[language].about.overview.stats.certified}</h3>
                <p>{content[language].about.overview.stats.allProducts}</p>
              </div>
              <div className={styles.stat}>
                <h3>{content[language].about.overview.stats.scienceBased}</h3>
                <p>{content[language].about.overview.stats.innovation}</p>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Our Story Section */}
      {/* <section className={styles.story}>
        <div className="container">
          <div className={styles.storyContent}>
            <h2>{content[language].about.story.title}</h2>
            <div className={styles.storyText}>
              <p>{content[language].about.story.description1}</p>
              <p>{content[language].about.story.description2}</p>
            </div>
          </div>
        </div>
      </section> */}

      {/* Vision & Mission Section */}
      {/* <section className={styles.visionMission}>
        <div className="container">
          <div className={styles.vmGrid}>
            <div className={styles.vmItem}>
              <h2>{content[language].about.visionMission.vision.title}</h2>
              <p>{content[language].home.company.vision}</p>
            </div>
            <div className={styles.vmItem}>
              <h2>{content[language].about.visionMission.mission.title}</h2>
              <p>{content[language].home.company.mission}</p>
            </div>
          </div>
        </div>
      </section> */}

      <VisionMission />

      {/* Core Values Section */}
      {/* <section className={styles.coreValues}>
        <div className="container">
          <h2>{content[language].about.coreValues.title}</h2>
          <div className={styles.valuesGrid}>
            {content[language].home.company.coreValues.map((value, index) => (
              <div key={index} className={styles.valueCard}>
                <h3>{value}</h3>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <CoreValues />

      {/* Product Categories Section */}

      <ProductCategories />

      {/* <section className={styles.categories}>
        <div className="container">
          <h2>{content[language].about.categories.title}</h2>
          <div className={styles.categoryGrid}>
            <div className={styles.categoryItem}>
              <div className={styles.categoryIcon}>🏥</div>
              <h3>{content[language].home.sections.healthcare.title}</h3>
              <ul className={styles.categoryList}>
                {content[language].home.sections.healthcare.content.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            <div className={styles.categoryItem}>
              <div className={styles.categoryIcon}>🧴</div>
              <h3>{content[language].home.sections.skincare.title}</h3>
              <ul className={styles.categoryList}>
                {content[language].home.sections.skincare.content.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section> */}

      {/* Key Ingredients Section */}

      {/* <section className={styles.keyIngredients}>
        <div className="container">
          <h2>{content[language].about.keyIngredients.title}</h2>
          <div className={styles.ingredientsGrid}>
            <div className={styles.ingredientItem}>
              <h3>{content[language].home.ingredients.pricklyPearOil.title}</h3>
              <p className={styles.rarity}>
                {content[language].home.ingredients.pricklyPearOil.rarity}
              </p>
              <ul className={styles.benefitsList}>
                {content[language].home.ingredients.pricklyPearOil.benefits.map(
                  (benefit, index) => (
                    <li key={index}>{benefit}</li>
                  )
                )}
              </ul>
            </div>
            <div className={styles.ingredientItem}>
              <h3>{content[language].home.ingredients.ceramides.title}</h3>
              <ul className={styles.benefitsList}>
                {content[language].home.ingredients.ceramides.benefits.map((benefit, index) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section> */}

      <KeyIngredients />

      {/* Our Products Section */}
      {/* <section className={styles.products}>
        <div className="container">
          <h2>{content[language].about.products.title}</h2>
          <div className={styles.productsGrid}>
            <div className={styles.productCard}>
              <Image
                src="/لوشن/SHA01366.jpg"
                alt="Prickly Pear - Body Lotion"
                width={250}
                height={300}
                style={{ borderRadius: '8px', objectFit: 'cover' }}
              />
              <h3>{content[language].about.products.cleanser.title}</h3>
              <p>{content[language].about.products.cleanser.description}</p>
            </div>
            <div className={styles.productCard}>
              <Image
                src="/دهنيه/Oily 5.jpg"
                alt="Prickly Pear - Facial Moisturizer For Oily Skin"
                width={250}
                height={300}
                style={{ borderRadius: '8px', objectFit: 'cover' }}
              />
              <h3>{content[language].about.products.serum.title}</h3>
              <p>{content[language].about.products.serum.description}</p>
            </div>
            <div className={styles.productCard}>
              <Image
                src="/جاف/Dry 5.jpg"
                alt="Prickly Pear - Facial Moisturizer For Dry Skin"
                width={250}
                height={300}
                style={{ borderRadius: '8px', objectFit: 'cover' }}
              />
              <h3>{content[language].about.products.moisturizer.title}</h3>
              <p>{content[language].about.products.moisturizer.description}</p>
            </div>
          </div>
        </div>
      </section> */}

      <AboutProducts />

      {/* Values Section */}

      <ValuesSection />
    </>
  )
}
