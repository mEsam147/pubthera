'use client';

import Image from "next/image";
import styles from "./products.module.css";
import { useLanguage } from '../contexts/LanguageContext';

export default function Products() {
  const { language, content } = useLanguage();

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1>{content[language].products.hero.title}</h1>
            <p>{content[language].products.hero.subtitle}</p>
            <div className={styles.premiumBadge}>
              <span>{content[language].products.hero.badge}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories Filter */}
      <section className={styles.filters}>
        <div className="container">
          <div className={styles.filterTabs}>
            <button className={`${styles.filterTab} ${styles.active}`} data-category="all">{content[language].products.filters.all}</button>
            <button className={styles.filterTab} data-category="cleansers">{content[language].products.filters.cleansers}</button>
            <button className={styles.filterTab} data-category="serums">{content[language].products.filters.serums}</button>
            <button className={styles.filterTab} data-category="moisturizers">{content[language].products.filters.moisturizers}</button>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className={styles.productsSection}>
        <div className="container">
          <h2>{content[language].products.collection.title}</h2>
          <div className={styles.productsGrid}>
            
            {/* Product 1: Cleanser */}
            <div className={`${styles.productCard} ${styles.cleanser}`} data-category="cleansers">
              <div className={styles.productCard}>
              <div className={styles.productBadge}>
                <span>{content[language].products.collection.cleanser.badge}</span>
              </div>
              <Image src="/cleanser.svg" alt="Prickly Pear Oil Cleanser" width={250} height={300} />
              <div className={styles.productInfo}>
                <h3>{content[language].products.collection.cleanser.title}</h3>
                <p>{content[language].products.collection.cleanser.description}</p>
                <div className={styles.productFeatures}>
                  <span>✓ {content[language].products.collection.cleanser.features.oil}</span>
                  <span>✓ {content[language].products.collection.cleanser.features.gentle}</span>
                  <span>✓ {content[language].products.collection.cleanser.features.deep}</span>
                </div>
                <div className={styles.productPrice}>
                  <span className={styles.price}>{content[language].products.collection.cleanser.price}</span>
                </div>
                <button className="btn btn-primary">{content[language].products.collection.orderButton}</button>
              </div>
            </div>
            <div className={styles.productActions}>
              <button className="btn btn-primary">Order Now</button>
              <button className="btn btn-secondary">Learn More</button>
            </div>
          </div>

            {/* Product 2: Anti-Aging Serum */}
            <div className={`${styles.productCard} ${styles.serum}`} data-category="serums">
              <div className={styles.productBadge}>
                <span>Best Seller</span>
              </div>
              <div className={styles.productImage}>
                <Image src="/serum.svg" alt="Prickly Pear Oil Anti-Aging Serum" width={250} height={300} />
              </div>
              <div className={styles.productInfo}>
                <h3>Prickly Pear Oil Anti-Aging Serum</h3>
                <p className={styles.productDescription}>
                  Our most concentrated formula featuring 100% pure prickly pear oil. Each drop contains powerful compounds that regenerate skin cells and restore youthful radiance.
                </p>
                <ul className={styles.benefitsList}>
                  <li>✓ 100% pure prickly pear oil concentrate</li>
                  <li>✓ Reduces fine lines and wrinkles</li>
                  <li>✓ Promotes skin regeneration</li>
                  <li>✓ Clinically proven results</li>
                </ul>
                <div className={styles.priceInfo}>
                  <span className={styles.price}>Ultra-Premium</span>
                  <span className={styles.cod}>Cash on Delivery</span>
                </div>
                <div className={styles.productActions}>
                  <button className="btn btn-primary">Order Now</button>
                  <button className="btn btn-secondary">Learn More</button>
                </div>
              </div>
            </div>

            {/* Product 3: Luxury Moisturizer */}
            <div className={`${styles.productCard} ${styles.moisturizer}`} data-category="moisturizers">
              <div className={styles.productBadge}>
                <span>Exclusive</span>
              </div>
              <div className={styles.productImage}>
                <Image src="/moisturizer.svg" alt="Prickly Pear Oil Luxury Moisturizer" width={250} height={300} />
              </div>
              <div className={styles.productInfo}>
                <h3>Prickly Pear Oil Luxury Moisturizer</h3>
                <p className={styles.productDescription}>
                  Indulge in ultimate skincare luxury. This premium moisturizer delivers deep hydration while providing powerful anti-aging benefits that transform your skin.
                </p>
                <ul className={styles.benefitsList}>
                  <li>✓ Enriched with premium prickly pear oil</li>
                  <li>✓ 24-hour deep hydration</li>
                  <li>✓ Firms and tightens skin</li>
                  <li>✓ Luxury skincare experience</li>
                </ul>
                <div className={styles.priceInfo}>
                  <span className={styles.price}>Luxury Collection</span>
                  <span className={styles.cod}>Cash on Delivery</span>
                </div>
                <div className={styles.productActions}>
                  <button className="btn btn-primary">Order Now</button>
                  <button className="btn btn-secondary">Learn More</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Our Products */}
      <section className={styles.whyChoose}>
        <div className="container">
          <h2>Why Choose Pub Thera?</h2>
          <div className={styles.reasonsGrid}>
            <div className={styles.reason}>
              <h3>🌵 Ultra-Rare Ingredient</h3>
              <p>Our prickly pear oil is one of the world's most expensive skincare ingredients at 100,000 EGP per liter raw.</p>
            </div>
            <div className={styles.reason}>
              <h3>💎 Premium Quality</h3>
              <p>Each product is carefully formulated with the highest quality standards and premium natural ingredients.</p>
            </div>
            <div className={styles.reason}>
              <h3>🚚 Cash on Delivery</h3>
              <p>Convenient payment option - pay when you receive your premium skincare products at your doorstep.</p>
            </div>
            <div className={styles.reason}>
              <h3>📱 Easy Ordering</h3>
              <p>Order directly through WhatsApp for personalized service and quick response to your skincare needs.</p>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
