"use client";

import Image from "next/image";
import styles from "./page.module.css";
import { useLanguage } from "./contexts/LanguageContext";

export default function Home() {
  const { language, content } = useLanguage();

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <h1>{content[language].home.hero.title}</h1>
              <p>{content[language].home.hero.subtitle}</p>
              <div className={styles.heroButtons}>
                <a href="#products" className="btn btn-primary">
                  {content[language].home.buttons.exploreProducts}
                </a>
                <a href="#about" className="btn btn-secondary">
                  {content[language].home.buttons.learnMore}
                </a>
              </div>
            </div>
            <div className={styles.heroProduct}>
              <div className={styles.productShowcase}>
                <Image
                  src="/moisturizer.svg"
                  alt="Featured Product"
                  width={200}
                  height={250}
                />
                <div className={styles.productBadge}>
                  <span>{content[language].home.labels.bestSeller}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview Section */}
      <section className={styles.about}>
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
      </section>

      {/* Core Values Section */}
      <section className={styles.coreValues}>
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
      </section>

      {/* Key Ingredients Section */}
      <section className={styles.keyIngredients}>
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
      </section>

      {/* Product Categories */}
      <section className={styles.categories}>
        <div className="container">
          <h2>{content[language].home.labels.ourProductCategories}</h2>
          <div className={styles.categoryGrid}>
            <div className={styles.categoryItem}>
              <div className={styles.categoryImage}>
                <div className={styles.productPlaceholder}></div>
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
                <div className={styles.productPlaceholder}></div>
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
      </section>

      {/* Product Introduction Section */}
      <section className={styles.productIntro}>
        <div className="container">
          <div className={styles.introGrid}>
            <div className={styles.introImage}>
              <Image
                src="/tein.jpg"
                alt="Prickly Pear Oil Cleanser"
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
              <a href="#" className="btn btn-primary">
                {content[language].home.buttons.comingSoon}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Second Product Introduction */}
      {/* <section
        className={styles.productIntro}
        style={{ background: "var(--light-gray)" }}
      >
        <div className="container">
          <div
            className={styles.introGrid}
            style={{ gridTemplateColumns: "1fr 300px" }}
          >
            <div className={styles.introContent}>
              <h2>{content[language].home.products.serum.title}</h2>
              <p>{content[language].home.products.serum.description}</p>
              <ul className={styles.benefitsList}>
                {content[language].home.products.serum.benefits.map(
                  (benefit, index) => (
                    <li key={index}>{benefit}</li>
                  )
                )}
              </ul>
              <div className={styles.priceHighlight}>
                <span>
                  {content[language].home.products.serum.priceHighlight}
                </span>
              </div>
              <a href="#serums" className="btn btn-primary">
                {content[language].home.buttons.learnMore}
              </a>
            </div>
            <div className={styles.introImage}>
              <Image
                src="/serum.svg"
                alt="Prickly Pear Oil Anti-Aging Serum"
                width={300}
                height={350}
              />
            </div>
          </div>
        </div>
      </section> */}

      {/* Third Product Introduction */}
      <section className={styles.productIntro}>
        <div className="container">
          <div className={styles.introGrid}>
            <div className={styles.introImage}>
              <Image
                src="/moisturizer.svg"
                alt="Prickly Pear Oil Moisturizer"
                width={300}
                height={350}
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
              <a href="#moisturizers" className="btn btn-primary">
                {content[language].home.buttons.learnMore}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Favorites */}
      {/* <section className={styles.favorites}>
        <div className="container">
          <h2>{content[language].home.favorites.title}</h2>
          <div className={styles.favoritesGrid}>
            <div className={styles.favoriteItem}>
              <div className={styles.productImage}>
                <Image src="/moisturizer.svg" alt="Moisturizing Cream" width={120} height={160} />
              </div>
              <div className={styles.productInfo}>
                <h3>Moisturizing Cream</h3>
                <p>Barrier-restoring moisturizing cream</p>
                <a href="#product1" className="btn btn-secondary">View Product</a>
              </div>
            </div>
            <div className={styles.favoriteItem}>
              <div className={styles.productImage}>
                <Image src="/cleanser.svg" alt="Foaming Facial Cleanser" width={120} height={160} />
              </div>
              <div className={styles.productInfo}>
                <h3>Foaming Facial Cleanser</h3>
                <p>Foaming gel cleanser for normal-to-oily skin</p>
                <a href="#product2" className="btn btn-secondary">View Product</a>
              </div>
            </div>
            <div className={styles.favoriteItem}>
              <div className={styles.productImage}>
                <Image src="/sunscreen.svg" alt="AM Facial Moisturizing Lotion with Sunscreen" width={120} height={160} />
              </div>
              <div className={styles.productInfo}>
                <h3>AM Facial Moisturizing Lotion with Sunscreen</h3>
                <p>Non-comedogenic moisturizer with SPF</p>
                <a href="#product3" className="btn btn-secondary">View Product</a>
              </div>
            </div>
            <div className={styles.favoriteItem}>
              <div className={styles.productImage}>
                <Image src="/serum.svg" alt="PM Facial Moisturizing Lotion" width={120} height={160} />
              </div>
              <div className={styles.productInfo}>
                <h3>PM Facial Moisturizing Lotion</h3>
                <p>Night cream with niacinamide</p>
                <a href="#product4" className="btn btn-secondary">View Product</a>
              </div>
            </div>
          </div>
          <div className={styles.seeAllProducts}>
            <a href="#all-products" className="btn btn-primary">SEE ALL PRODUCTS</a>
          </div>
          <div className={styles.developedWith}>
            <h4>PUB THERA IS DEVELOPED WITH DERMATOLOGISTS</h4>
          </div>
        </div>
      </section> */}
    </>
  );
}
