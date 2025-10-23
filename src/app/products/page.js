"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./products.module.css";
import { useLanguage } from "../contexts/LanguageContext";
import { useCart } from "../contexts/CartContext";
import CartNotification from "../components/CartNotification";

export default function Products() {
  const { language, content } = useLanguage();
  const { addToCart } = useCart();
  const [activeFilter, setActiveFilter] = useState("all");
  const [quantities, setQuantities] = useState({});
  const [notification, setNotification] = useState({ isVisible: false, product: null, quantity: 1 });
  const [hoveredProduct, setHoveredProduct] = useState(null);

  // Products data array
  const products = [
    {
      id: "serum-1",
      category: "facial",
      discount: "-26%",
      image: "/دهنيه/DSC03982 (1).jpg",
      hoverImage: "/دهنيه/DSC03986 (1).jpg",
      alt: "Prickly Pear - Facial Moisturizer For Oily Skin",
      oldPrice: "950.00 EGP",
      price: 599,
      priceDisplay: "599.00 EGP",
      contentKey: "serum",
    },
    {
      id: "moisturizer-1",
      category: "facial",
      discount: "-32%",
      image: "/جاف/DSC03983 (1).jpg",
      hoverImage: "/جاف/DSC03987 (1).jpg",
      alt: "Prickly Pear - Facial Moisturizer For Dry Skin",
      oldPrice: "590.00 EGP",
      price: 399,
      priceDisplay: "399.00 EGP",
      contentKey: "moisturizer",
    },
    {
      id: "cleanser-1",
      category: "body",
      discount: "-18%",
      image: "/لوشن/DSC03984 (1).jpg",
      hoverImage: "/لوشن/DSC03985 (1).jpg",
      alt: "Prickly Pear - Body Lotion",
      oldPrice: "490.00 EGP",
      price: 399,
      priceDisplay: "399.00 EGP",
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
          {/* Product Categories Filter */}
          <section>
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
        </section>

          <div>
            <div className={styles.productsGrid}>
              {products
                .filter((product) => 
                  activeFilter === "all" || product.category === activeFilter
                )
                .map((product, index) => (
                <div key={product.id}>
                  <div
                    className={`${styles.productCard} ${
                      styles[product.contentKey]
                    }`}
                    data-category={product.category}
                    onMouseEnter={() => setHoveredProduct(product.id)}
                    onMouseLeave={() => setHoveredProduct(null)}
                  >
                <div className={styles.discountBadge}>{product.discount}</div>
                <div className={styles.productImageWrapper}>
                  <Image
                    src={hoveredProduct === product.id ? product.image : (product.hoverImage || product.image)}
                    alt={product.alt}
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
                      aria-label="Quick view"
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
                      onClick={() =>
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
                        )
                      }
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
                    <span className={styles.oldPrice}>{product.oldPrice}</span>
                    <span className={styles.price}>{product.priceDisplay}</span>
                  </div>
                </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Healthcare Category */}
      {(activeFilter === "all" || activeFilter === "healthcare") && (
        <section>
          <section className={styles.categorySection} id="healthcare">
          <div className="container">
            <div className={styles.categoryHeader}>
              <div className={styles.categoryIcon}>🏥</div>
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
      {(activeFilter === "all" || activeFilter === "skincare" || activeFilter === "cleansers" || activeFilter === "moisturizers") && (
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
