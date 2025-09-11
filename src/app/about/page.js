'use client';

import Image from "next/image";
import styles from "./about.module.css";
import { useLanguage } from '../contexts/LanguageContext';

export default function About() {
  const { language, content } = useLanguage();

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1>{content[language].about.hero.title}</h1>
            <p>{content[language].about.hero.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className={styles.story}>
        <div className="container">
          <div className={styles.storyGrid}>
            <div className={styles.storyContent}>
              <h2>{content[language].about.story.title}</h2>
              <p>{content[language].about.story.description1}</p>
              <p>{content[language].about.story.description2}</p>
            </div>
            <div className={styles.storyImage}>
              <Image src="/cleanser.svg" alt="Prickly Pear Plant" width={400} height={300} />
            </div>
          </div>
        </div>
      </section>

      {/* Prickly Pear Oil Section */}
      <section className={styles.oilSection}>
        <div className="container">
          <div className={styles.oilContent}>
            <h2>{content[language].about.oilSection.title}</h2>
            <div className={styles.oilGrid}>
              <div className={styles.oilBenefit}>
                <h3>🌵 {content[language].about.oilSection.benefits.rare.title}</h3>
                <p>{content[language].about.oilSection.benefits.rare.description}</p>
              </div>
              <div className={styles.oilBenefit}>
                <h3>💎 {content[language].about.oilSection.benefits.value.title}</h3>
                <p>{content[language].about.oilSection.benefits.value.description}</p>
              </div>
              <div className={styles.oilBenefit}>
                <h3>✨ {content[language].about.oilSection.benefits.proven.title}</h3>
                <p>{content[language].about.oilSection.benefits.proven.description}</p>
              </div>
              <div className={styles.oilBenefit}>
                <h3>🔬 {content[language].about.oilSection.benefits.scientific.title}</h3>
                <p>{content[language].about.oilSection.benefits.scientific.description}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Products Section */}
      <section className={styles.products}>
        <div className="container">
          <h2>{content[language].about.products.title}</h2>
          <div className={styles.productsGrid}>
            <div className={styles.productCard}>
              <Image src="/cleanser.svg" alt="Prickly Pear Cleanser" width={200} height={250} />
              <h3>{content[language].about.products.cleanser.title}</h3>
              <p>{content[language].about.products.cleanser.description}</p>
            </div>
            <div className={styles.productCard}>
              <Image src="/serum.svg" alt="Anti-Aging Serum" width={200} height={250} />
              <h3>{content[language].about.products.serum.title}</h3>
              <p>{content[language].about.products.serum.description}</p>
            </div>
            <div className={styles.productCard}>
              <Image src="/moisturizer.svg" alt="Luxury Moisturizer" width={200} height={250} />
              <h3>{content[language].about.products.moisturizer.title}</h3>
              <p>{content[language].about.products.moisturizer.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className={styles.values}>
        <div className="container">
          <h2>{content[language].about.values.title}</h2>
          <div className={styles.valuesGrid}>
            <div className={styles.valueItem}>
              <h3>{content[language].about.values.quality.title}</h3>
              <p>{content[language].about.values.quality.description}</p>
            </div>
            <div className={styles.valueItem}>
              <h3>{content[language].about.values.excellence.title}</h3>
              <p>{content[language].about.values.excellence.description}</p>
            </div>
            <div className={styles.valueItem}>
              <h3>{content[language].about.values.care.title}</h3>
              <p>{content[language].about.values.care.description}</p>
            </div>
            <div className={styles.valueItem}>
              <h3>{content[language].about.values.innovation.title}</h3>
              <p>{content[language].about.values.innovation.description}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
