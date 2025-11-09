"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import styles from "./products.module.css";
import { useLanguage } from "../contexts/LanguageContext";
import { useCart } from "../contexts/CartContext";
import CartNotification from "../components/CartNotification";
import { generateOfferCatalogSchema, siteMetadata } from "../lib/metadata";

export default function Products() {
  const { language, content } = useLanguage();
  const { addToCart } = useCart();
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeCategory, setActiveCategory] = useState("skincare");
  const [quantities, setQuantities] = useState({});
  const [notification, setNotification] = useState({ isVisible: false, product: null, quantity: 1 });
  const [hoveredProduct, setHoveredProduct] = useState(null);

  // Products data array
  const products = [
    {
      id: "prickly-pear-facial-moisturizer-oily-skin",
      category: "facial",
      discount: "",
      image: "/دهنيه/Oily 5.jpg",
      hoverImage: "/دهنيه/Oily 1.jpg",
      alt: "Prickly Pear - Facial Moisturizer For Oily Skin",
      oldPrice: "",
      price: 479,
      priceDisplay: "479.00 EGP",
      contentKey: "serum",
    },
    {
      id: "prickly-pear-facial-moisturizer-dry-skin",
      category: "facial",
      discount: "",
      image: "/جاف/Dry 5.jpg",
      hoverImage: "/جاف/Dry 3.jpg",
      alt: "Prickly Pear - Facial Moisturizer For Dry Skin",
      oldPrice: "",
      price: 479,
      priceDisplay: "479.00 EGP",
      contentKey: "moisturizer",
    },
    {
      id: "prickly-pear-body-lotion",
      category: "body",
      discount: "",
      image: "/لوشن/SHA01366.jpg",
      hoverImage: "/لوشن/SHA01372.jpg",
      alt: "Prickly Pear - Body Lotion",
      oldPrice: "",
      price: 389,
      priceDisplay: "389.00 EGP",
      contentKey: "cleanser",
    },
  ];

  const handleAddToCart = (product, productId) => {
    const quantity = quantities[productId] || 1;
    const productWithContent = {
      ...product,
      name: content[language].products[product.contentKey]?.name || product.name,
      nameAr: content[language].products[product.contentKey]?.name || product.name,
      quantity
    };
    addToCart(productWithContent);
    setNotification({ 
      isVisible: true, 
      product: productWithContent, 
      quantity 
    });
  };

  const handleQuantityChange = (productId, delta) => {
    setQuantities((prev) => {
      const currentQty = prev[productId] || 1;
      const newQty = Math.max(1, currentQty + delta);
      return { ...prev, [productId]: newQty };
    });
  };

  const handleFilterClick = (category, event) => {
    setActiveFilter(category);
  };

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    setActiveFilter("all");
  };

  // Add OfferCatalog Schema
  useEffect(() => {
    let offerSchema = document.getElementById('offer-catalog-schema');
    if (!offerSchema) {
      offerSchema = document.createElement('script');
      offerSchema.id = 'offer-catalog-schema';
      offerSchema.type = 'application/ld+json';
      document.head.appendChild(offerSchema);
    }
    offerSchema.textContent = JSON.stringify(generateOfferCatalogSchema(language));
    
    return () => {
      const schema = document.getElementById('offer-catalog-schema');
      if (schema) schema.remove();
    };
  }, [language]);

  return (
    <>
      {/* Hero Section */}
      <section>
        <section className={styles.hero}>
          <div className="container">
            <div className={styles.heroContent}>
              <section>
                <h1>{content[language].products.hero.title}</h1>
              </section>
              {/* <p>{content[language].products.hero.subtitle}</p> */}
              <div className={styles.premiumBadge}>
                <span>{content[language].products.hero.badge}</span>
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* Products Grid */}
      <section className={styles.productsSection}>
        <div className="container">
          {/* <h2>{content[language].products.collection.title}</h2> */}
          {/* Main Category Selection */}
          <div className={styles.mainCategories}>
            <button
              className={`${styles.mainCategoryBtn} ${
                activeCategory === "skincare" ? styles.activeMainCategory : ""
              }`}
              onClick={() => handleCategoryClick("skincare")}
            >
              <span className={styles.categoryEmoji}>🧴</span>
              <span>{language === "ar" ? "العناية بالبشرة" : "Skincare"}</span>
            </button>
            <button
              className={`${styles.mainCategoryBtn} ${
                activeCategory === "healthcare" ? styles.activeMainCategory : ""
              }`}
              onClick={() => handleCategoryClick("healthcare")}
            >
              <span className={styles.categoryEmoji}>🏥</span>
              <span>{language === "ar" ? "الرعاية الصحية" : "Healthcare"}</span>
            </button>
          </div>

          {/* Product Sub-Filters (Only for Skincare) */}
          {activeCategory === "skincare" && (
            <section className={styles.filters}>
              <div className="container">
                <div>
                  <div className={styles.filterTabs}>
                    <div>
                      <div>
                        <button
                          className={`${styles.filterTab} ${
                            activeFilter === "all" ? styles.active : ""
                          }`}
                          onClick={(e) => handleFilterClick("all", e)}
                        >
                          {content[language].products.filters.all}
                        </button>
                      </div>
                    </div>
                    <div>
                      <div>
                        <button
                          className={`${styles.filterTab} ${
                            activeFilter === "facial" ? styles.active : ""
                          }`}
                          onClick={(e) => handleFilterClick("facial", e)}
                        >
                          {language === "ar" ? "مرطبات الوجه" : "Facial Moisturizers"}
                        </button>
                      </div>
                    </div>
                    <div>
                      <div>
                        <button
                          className={`${styles.filterTab} ${
                            activeFilter === "body" ? styles.active : ""
                          }`}
                          onClick={(e) => handleFilterClick("body", e)}
                        >
                          {language === "ar" ? "مرطبات الجسم" : "Body Moisturizers"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

            </div>
          </section>
          )}

          {/* Healthcare Coming Soon */}
          {activeCategory === "healthcare" && (
            <div className={styles.healthcareComingSoon}>
              <div className={styles.comingSoonBox}>
                <div className={styles.comingSoonIcon}>🏥</div>
                <h3>{language === "ar" ? "قريباً" : "Coming Soon"}</h3>
                <p>{language === "ar" ? "منتجات الرعاية الصحية ستكون متاحة قريباً" : "Healthcare products coming soon"}</p>
              </div>
            </div>
          )}

          <div>
            <div className={styles.productsGrid}>
              {activeCategory === "skincare" && products
                .filter((product) => 
                  activeFilter === "all" || product.category === activeFilter
                )
                .map((product, index) => (
                <div key={product.id}>
                  <Link href={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div
                      className={`${styles.productCard} ${
                        styles[product.contentKey]
                      }`}
                      data-category={product.category}
                      onMouseEnter={() => setHoveredProduct(product.id)}
                      onMouseLeave={() => setHoveredProduct(null)}
                    >
                      {product.discount && <div className={styles.discountBadge}>{product.discount}</div>}
                      <div className={styles.productImageWrapper}>
                        <Image
                          src={hoveredProduct === product.id ? product.image : (product.hoverImage || product.image)}
                          alt={`${content[language].products.products[product.contentKey].name} - ${language === "ar" ? "منتج طبيعي للعناية بالبشرة من ببثيرا" : "Natural skincare product from PubThera"}`}
                          width={350}
                          height={400}
                          className={styles.productImage}
                          quality={95}
                          priority
                          loading="eager"
                          title={content[language].products.products[product.contentKey].name}
                        />
                        <div className={styles.productActions}>
                          <Link
                            href={`/product/${product.id}`}
                            className={styles.iconButton}
                            aria-label="Quick view"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                              <circle cx="12" cy="12" r="3"></circle>
                            </svg>
                          </Link>
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleAddToCart(
                                {
                                  id: product.id,
                                  name: content[language].products.products[
                                    product.contentKey
                                  ].name,
                                  price: product.price,
                                  image: product.image,
                                },
                                product.id
                              );
                            }}
                            className={styles.iconButton}
                            aria-label="Add to cart"
                          >
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <circle cx="9" cy="21" r="1"></circle>
                              <circle cx="20" cy="21" r="1"></circle>
                              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                            </svg>
                          </button>
                        </div>
                      </div>
                      <div className={styles.productInfo}>
                        <h3 className={styles.productName}>
                          {
                            content[language].products.products[product.contentKey]
                              .name
                          }
                        </h3>
                        <div className={styles.priceInfo}>
                          {product.oldPrice && <span className={styles.oldPrice}>{product.oldPrice}</span>}
                          <span className={styles.price}>{product.priceDisplay}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Healthcare Category */}
      {activeCategory === "healthcare" && (
        <section>
          <section className={styles.categorySection} id="healthcare">
          <div className="container">
            <div className={styles.categoryHeader}>
              <div className={styles.categoryIcon}>💊</div>
              <h2>{content[language].products.categories.healthcare.title}</h2>
            </div>
            <div className={styles.categoryDescription}>
              <h3>{content[language].products.categories.healthcare.subtitle}</h3>
              <p>
                {content[language].products.categories.healthcare.description}
              </p>
              <ul className={styles.categoryList}>
                {content[language].products.categories.healthcare.items.map(
                  (item, index) => (
                    <li key={index}>{item}</li>
                  )
                )}
              </ul>
            </div>
          </div>
        </section>
        </section>
      )}

      {/* Skincare Category */}
      {activeCategory === "skincare" && (
        <section>
          <section className={styles.categorySection} id="skincare">
        <div className="container">
          <div className={styles.categoryHeader}>
            <div className={styles.categoryIcon}>🧴</div>
            <h2>{content[language].products.categories.skincare.title}</h2>
          </div>

          {/* Prickly Pear Oil & Ceramides Info */}
          <div className={styles.ingredientsInfo}>
            <div className={styles.ingredientCard}>
              <h3>
                {content[language].products.ingredients.pricklyPear.title}
              </h3>
              <div className={styles.ingredientBadge}>
                {content[language].products.ingredients.pricklyPear.badge}
              </div>
              <p className={styles.ingredientDescription}>
                {content[language].products.ingredients.pricklyPear.description}
              </p>
              <ul className={styles.benefitsList}>
                {content[
                  language
                ].products.ingredients.pricklyPear.benefits.map(
                  (benefit, index) => (
                    <li key={index}>{benefit}</li>
                  )
                )}
              </ul>
            </div>

            <div className={styles.ingredientCard}>
              <h3>{content[language].products.ingredients.ceramides.title}</h3>
              <div className={styles.ingredientBadge}>
                {content[language].products.ingredients.ceramides.badge}
              </div>
              <p className={styles.ingredientDescription}>
                {content[language].products.ingredients.ceramides.description}
              </p>
              <ul className={styles.benefitsList}>
                {content[language].products.ingredients.ceramides.benefits.map(
                  (benefit, index) => (
                    <li key={index}>{benefit}</li>
                  )
                )}
              </ul>
            </div>
          </div>

          <div className={styles.categoryGrid}>
            <div className={styles.subcategoryItem}>
              <h3>
                {content[language].products.categories.skincare.facial.title}
              </h3>
              <div className={styles.categoryDescription}>
                <p>
                  {
                    content[language].products.categories.skincare.facial
                      .description
                  }
                </p>
                <ul className={styles.categoryList}>
                  {content[
                    language
                  ].products.categories.skincare.facial.items.map(
                    (item, index) => (
                      <li key={index}>{item}</li>
                    )
                  )}
                </ul>
              </div>
            </div>
            <div className={styles.subcategoryItem}>
              <h3>
                {content[language].products.categories.skincare.body.title}
              </h3>
              <div className={styles.categoryDescription}>
                <p>
                  {
                    content[language].products.categories.skincare.body
                      .description
                  }
                </p>
                <ul className={styles.categoryList}>
                  {content[
                    language
                  ].products.categories.skincare.body.items.map(
                    (item, index) => (
                      <li key={index}>{item}</li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
        </section>
      )}
      
      {/* Cart Notification */}
      <CartNotification
        isVisible={notification.isVisible}
        onClose={() => setNotification({ isVisible: false, product: null, quantity: 1 })}
        product={notification.product}
        quantity={notification.quantity}
      />
    </>
  );
}
