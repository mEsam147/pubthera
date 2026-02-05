'use client'

import Image from 'next/image'
import styles from './page.module.css'
import { useLanguage } from './contexts/LanguageContext'
import Hero from '@/components/HeroSection'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import CoreValues from '@/components/CoreValues'
import KeyIngredients from '@/components/KeyIngredients'
import ProductCategories from '@/components/ProductCategories'
import ProductIntro from '@/components/ProductIntro'

export default function Home() {
  const { language, content } = useLanguage()

  return (
    <>
      {/* Hero Section */}

      {/* <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <h1>
                {content[language].home.hero.title}
              </h1>
              <p>{content[language].home.hero.subtitle}</p>
              <div className={styles.heroButtons}>
                <a href="/products" className="btn btn-primary">
                  {content[language].home.buttons.exploreProducts}
                </a>
                <a href="/about" className="btn btn-secondary">
                  {content[language].home.buttons.learnMore}
                </a>
              </div>
            </div>
            <div className={styles.heroProduct}>
              <div className={styles.productShowcase}>
                <Image
                  src="/جاف/Dry 1.jpg"
                  alt="Featured Product"
                  width={350}
                  height={320}
                />
                <div className={styles.productBadge}>
                  <span>{content[language].home.labels.bestSeller}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <HeroSection />

      <AboutSection />

      {/* Company Overview Section */}

      {/* <section className={styles.about}>
        <div className="container">
          <div className={styles.aboutContent}>
            <h2>{content[language].home.labels.aboutPubThera}</h2>
            <p>{content[language].home.company.overview}</p>
            <div className={styles.companyInfo}>
              <div className={styles.infoItem}>
                <h3>{content[language].home.labels.ourVision}</h3>
                <p>{content[language].home.company.vision}</p>
              </div>
              <div className={styles.infoItem}>
                <h3>{content[language].home.labels.ourMission}</h3>
                <p>{content[language].home.company.mission}</p>
              </div>
            </div>
            <a href="/about" className="btn btn-primary">
              {content[language].home.buttons.learnMoreAboutUs}
            </a>
          </div>
        </div>
      </section> */}

      {/* Core Values Section */}
      {/* <section className={styles.coreValues}>
        <div className="container">
          <h2>{content[language].home.labels.ourCoreValues}</h2>
          <div className={styles.valuesGrid}>
            {content[language].home.company.coreValues.map((value, index) => (
              <div key={index} className={styles.valueItem}>
                <h3>{value}</h3>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <CoreValues />

      {/* Key Ingredients Section */}
      {/* <section className={styles.keyIngredients}>
        <div className="container">
          <h2>{content[language].home.labels.keyIngredients}</h2>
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
                {content[language].home.ingredients.ceramides.benefits.map(
                  (benefit, index) => (
                    <li key={index}>{benefit}</li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>
      </section> */}

      <KeyIngredients />

      {/* Product Categories */}
      {/* <section className={styles.categories}>
        <div className="container">
          <h2>{content[language].home.labels.ourProductCategories}</h2>
          <div className={styles.categoryGrid}>
            <div className={styles.categoryItem}>
              <div className={styles.categoryImage}>
                <div className={styles.categoryIcon}>💊</div>
              </div>
              <h3>{content[language].home.sections.healthcare.title}</h3>
              <ul className={styles.categoryList}>
                {content[language].home.sections.healthcare.content.map(
                  (item, index) => (
                    <li key={index}>{item}</li>
                  )
                )}
              </ul>
            </div>
            <div className={styles.categoryItem}>
              <div className={styles.categoryImage}>
                <div className={styles.categoryIcon}>🧴</div>
              </div>
              <h3>{content[language].home.sections.skincare.title}</h3>
              <ul className={styles.categoryList}>
                {content[language].home.sections.skincare.content.map(
                  (item, index) => (
                    <li key={index}>{item}</li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>
      </section> */}

      <ProductCategories />

      {/* Product Introduction Section */}

      {/* <section className={styles.productIntro}>
        <div className="container">
          <div className={styles.introGrid}>
            <div className={styles.introImage}>
              <Image
                src="/tein.jpg"
                alt="Prickly Pear - Body Lotion"
                width={300}
                height={350}
                style={{ height: "auto", borderRadius: "8px" }}
              />
            </div>
            <div className={styles.introContent}>
              <h2>{content[language].home.intro.title}</h2>
              <p>{content[language].home.intro.description}</p>
              <ul className={styles.benefitsList}>
                {content[language].home.products.cleanser.benefits.map(
                  (benefit, index) => (
                    <li key={index}>{benefit}</li>
                  )
                )}
              </ul>
              <div className={styles.priceHighlight}>
                <span>
                  {content[language].home.products.cleanser.priceHighlight}
                </span>
              </div>
              <a href="/products" className="btn btn-primary">
                {content[language].home.buttons.learnMore}
              </a>
            </div>
          </div>
        </div>
      </section> */}

      {/* Third Product Introduction */}
      {/* <section className={styles.productIntro}>
        <div className="container">
          <div className={styles.introGrid}>
            <div className={styles.introImage}>
              <Image
                src="/دهنيه/Oily 2.jpg"
                alt="Prickly Pear - Facial Moisturizer For Oily Skin"
                width={300}
                height={350}
                style={{ height: "auto", borderRadius: "8px" }}
              />
            </div>
            <div className={styles.introContent}>
              <h2>{content[language].home.products.moisturizer.title}</h2>
              <p>{content[language].home.products.moisturizer.description}</p>
              <ul className={styles.benefitsList}>
                {content[language].home.products.moisturizer.benefits.map(
                  (benefit, index) => (
                    <li key={index}>{benefit}</li>
                  )
                )}
              </ul>
              <div className={styles.priceHighlight}>
                <span>
                  {content[language].home.products.moisturizer.priceHighlight}
                </span>
              </div>
              <a href="/products" className="btn btn-primary">
                {content[language].home.buttons.learnMore}
              </a>
            </div>
          </div>
        </div>
      </section> */}

      <ProductIntro
        image="/tein.jpg"
        title={content[language].home.intro.title}
        description={content[language].home.intro.description}
        benefits={content[language].home.products.cleanser.benefits}
        price={content[language].home.products.cleanser.priceHighlight}
        buttonText={content[language].home.buttons.learnMore}
      />

      <ProductIntro
        image="/دهنيه/Oily 2.jpg" // Note: If this breaks on production, rename folder to 'oily'
        isReversed={true}
        title={content[language].home.products.moisturizer.title}
        description={content[language].home.products.moisturizer.description}
        benefits={content[language].home.products.moisturizer.benefits}
        price={content[language].home.products.moisturizer.priceHighlight}
        buttonText={content[language].home.buttons.learnMore}
      />
    </>
  )
}
