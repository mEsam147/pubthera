'use client';

import Image from "next/image";
import styles from "./page.module.css";
import { useLanguage } from './contexts/LanguageContext';

export default function Home() {
  const { language, content } = useLanguage();

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <div className={styles.premiumBadge}>
                <span>{content[language].home.hero.badge}</span>
              </div>
              <h1>{content[language].home.hero.title}</h1>
              <p>{content[language].home.hero.subtitle}</p>
              <div className={styles.heroButtons}>
                <a href="#products" className="btn btn-primary">Explore Products</a>
                <a href="#about" className="btn btn-secondary">Learn More</a>
              </div>
            </div>
            <div className={styles.heroProduct}>
              <div className={styles.productShowcase}>
                <Image src="/moisturizer.svg" alt="Featured Product" width={200} height={250} />
                <div className={styles.productBadge}>
                  <span>Best Seller</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Introduction Section */}
      <section className={styles.productIntro}>
        <div className="container">
          <div className={styles.introGrid}>
            <div className={styles.introImage}>
              <Image src="/cleanser.svg" alt="Prickly Pear Oil Cleanser" width={300} height={350} />
            </div>
            <div className={styles.introContent}>
              <h2>{content[language].home.intro.title}</h2>
              <p>{content[language].home.intro.description}</p>
              <ul className={styles.benefitsList}>
                <li>Contains ultra-rare prickly pear oil</li>
                <li>Rich in antioxidants and vitamin E</li>
                <li>Anti-aging and healing properties</li>
                <li>Suitable for all skin types</li>
                <li>Premium natural ingredients</li>
              </ul>
              <div className={styles.priceHighlight}>
                <span>Premium Formula - Limited Edition</span>
              </div>
              <a href="#cleansers" className="btn btn-primary">Learn More</a>
            </div>
          </div>
        </div>
      </section>

      {/* Second Product Introduction */}
      <section className={styles.productIntro} style={{background: 'var(--light-gray)'}}>
        <div className="container">
          <div className={styles.introGrid} style={{gridTemplateColumns: '1fr 300px'}}>
            <div className={styles.introContent}>
              <h2>PRICKLY PEAR OIL ANTI-AGING SERUM</h2>
              <p>Our concentrated serum features pure prickly pear oil - one of nature&apos;s most expensive and effective anti-aging ingredients. Each drop contains powerful compounds that regenerate skin cells and restore youthful radiance.</p>
              <ul className={styles.benefitsList}>
                <li>100% pure prickly pear oil concentrate</li>
                <li>Reduces fine lines and wrinkles</li>
                <li>Promotes skin regeneration</li>
                <li>Ultra-rare and precious formula</li>
                <li>Clinically proven results</li>
              </ul>
              <div className={styles.priceHighlight}>
                <span>Worth 100,000 EGP per liter raw oil</span>
              </div>
              <a href="#serums" className="btn btn-primary">Learn More</a>
            </div>
            <div className={styles.introImage}>
              <Image src="/serum.svg" alt="Prickly Pear Oil Anti-Aging Serum" width={300} height={350} />
            </div>
          </div>
        </div>
      </section>

      {/* Third Product Introduction */}
      <section className={styles.productIntro}>
        <div className="container">
          <div className={styles.introGrid}>
            <div className={styles.introImage}>
              <Image src="/moisturizer.svg" alt="Prickly Pear Oil Moisturizer" width={300} height={350} />
            </div>
            <div className={styles.introContent}>
              <h2>PRICKLY PEAR OIL LUXURY MOISTURIZER</h2>
              <p>Indulge in the ultimate skincare luxury with our premium moisturizer. Infused with rare prickly pear oil, this formula provides deep hydration while delivering powerful anti-aging benefits that transform your skin.</p>
              <ul className={styles.benefitsList}>
                <li>Enriched with premium prickly pear oil</li>
                <li>24-hour deep hydration</li>
                <li>Firms and tightens skin</li>
                <li>Reduces signs of aging</li>
                <li>Luxury skincare experience</li>
              </ul>
              <div className={styles.priceHighlight}>
                <span>Exclusive Premium Collection</span>
              </div>
              <a href="#moisturizers" className="btn btn-primary">Learn More</a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className={styles.about}>
        <div className="container">
          <div className={styles.aboutContent}>
            <h2>We&apos;re really into Skin</h2>
            <p>Discover the world&apos;s most precious skincare ingredient</p>
            <a href="#about" className="btn btn-primary">SEE THE PUB THERA DIFFERENCE</a>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className={styles.categories}>
        <div className="container">
          <h2>Explore Products By Category</h2>
          <div className={styles.categoryGrid}>
            <div className={styles.categoryItem}>
              <div className={styles.categoryImage}>
                <Image src="/cleanser.svg" alt="Facial Cleanser" width={100} height={120} />
              </div>
              <h3>Facial Cleansers</h3>
            </div>
            <div className={styles.categoryItem}>
              <div className={styles.categoryImage}>
                <Image src="/cleanser.svg" alt="Body Cleanser" width={100} height={120} />
              </div>
              <h3>Body Cleansers</h3>
            </div>
            <div className={styles.categoryItem}>
              <div className={styles.categoryImage}>
                <Image src="/moisturizer.svg" alt="Body Moisturizer" width={100} height={120} />
              </div>
              <h3>Body Moisturizers</h3>
            </div>
            <div className={styles.categoryItem}>
              <div className={styles.categoryImage}>
                <Image src="/moisturizer.svg" alt="Facial Moisturizer" width={100} height={120} />
              </div>
              <h3>Facial Moisturizers</h3>
            </div>
            <div className={styles.categoryItem}>
              <div className={styles.categoryImage}>
                <Image src="/eye-cream.svg" alt="Eye Care" width={100} height={120} />
              </div>
              <h3>Eye Care</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Ceramides Section */}
      <section className={styles.ceramides}>
        <div className="container">
          <div className={styles.ceramidesContent}>
            <div className={styles.ceramidesText}>
              <h3>Pub Thera contains 3 essential ceramides</h3>
              <p>to help restore your skin&apos;s natural barrier, helping to lock in moisture and seal out impurities.</p>
            </div>
          </div>
          <a href="#ceramides" className="btn btn-primary">SEE THE CERAMIDES DIFFERENCE</a>
        </div>
      </section>

      {/* Customer Favorites */}
      <section className={styles.favorites}>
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
      </section>

    </>
  );
}
