"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./products.module.css";
import { useLanguage } from "../contexts/LanguageContext";
import { useCart } from "../contexts/CartContext";
import CartNotification from "../components/CartNotification";
import { 
  PageTransition, 
  ScrollReveal, 
  StaggerContainer, 
  StaggerItem, 
  AnimatedCard,
  ContentReveal,
  MagneticButton
} from "../components/AnimatedComponents";

export default function Products() {
  const { language, content } = useLanguage();
  const { addToCart } = useCart();
  const [activeFilter, setActiveFilter] = useState("all");
  const [showSubFilters, setShowSubFilters] = useState(false);
  const [quantities, setQuantities] = useState({});
  const [wishlist, setWishlist] = useState({});
  const [notification, setNotification] = useState({ isVisible: false, product: null, quantity: 1 });

  // Products data array
  const products = [
    {
      id: "cleanser-1",
      category: "cleansers",
      discount: "-18%",
      image: "/cleanser.svg",
      alt: "Prickly Pear Oil Cleanser",
      oldPrice: "490.00 EGP",
      price: 399,
      priceDisplay: "399.00 EGP",
      contentKey: "cleanser",
    },
    {
      id: "serum-1",
      category: "skincare",
      discount: "-26%",
      image: "/serum.svg",
      alt: "Prickly Pear Oil Anti-Aging Serum",
      oldPrice: "950.00 EGP",
      price: 599,
      priceDisplay: "599.00 EGP",
      contentKey: "serum",
    },
    {
      id: "moisturizer-1",
      category: "moisturizers",
      discount: "-32%",
      image: "/moisturizer.svg",
      alt: "Prickly Pear Oil Luxury Moisturizer",
      oldPrice: "590.00 EGP",
      price: 399,
      priceDisplay: "399.00 EGP",
      contentKey: "moisturizer",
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

  const toggleWishlist = (productId) => {
    setWishlist((prev) => ({ ...prev, [productId]: !prev[productId] }));
  };

  // Close sub-filters when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        !event.target.closest(`.${styles.subFilters}`) &&
        !event.target.closest(`.${styles.filterTab}`)
      ) {
        setShowSubFilters(false);
      }
    };

    if (showSubFilters) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [showSubFilters]);

  const handleFilterClick = (category, event) => {
    setActiveFilter(category);

    // Remove active class from all tabs
    document.querySelectorAll(`.${styles.filterTab}`).forEach((tab) => {
      tab.classList.remove(styles.active);
    });

    // Add active class to clicked tab
    event.target.classList.add(styles.active);

    // Show sub-filters for skincare
    if (category === "skincare") {
      setShowSubFilters(true);
    } else {
      setShowSubFilters(false);
      // Show/hide products based on category
      filterProducts(category);
    }
  };

  const handleSubFilterClick = (subCategory) => {
    setActiveFilter(subCategory);
    setShowSubFilters(false);
    filterProducts(subCategory);
  };

  const filterProducts = (category) => {
    const products = document.querySelectorAll(`.${styles.productCard}`);
    products.forEach((product) => {
      if (category === "all") {
        product.style.display = "block";
      } else {
        const productCategory = product.getAttribute("data-category");
        if (
          productCategory === category ||
          productCategory?.includes(category)
        ) {
          product.style.display = "block";
        } else {
          product.style.display = "none";
        }
      }
    });
  };

  return (
    <PageTransition>
      {/* Hero Section */}
      <ScrollReveal>
        <section className={styles.hero}>
          <div className="container">
            <div className={styles.heroContent}>
              <ScrollReveal>
                <h1>{content[language].products.hero.title}</h1>
              </ScrollReveal>
              {/* <p>{content[language].products.hero.subtitle}</p> */}
              <ScrollReveal delay={0.3}>
                <div className={styles.premiumBadge}>
                  <span>{content[language].products.hero.badge}</span>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Products Grid */}
      <section className={styles.productsSection}>
        <div className="container">
          {/* <h2>{content[language].products.collection.title}</h2> */}
          {/* Product Categories Filter */}
          <ScrollReveal>
            <section className={styles.filters}>
              <div className="container">
                <StaggerContainer>
                  <div className={styles.filterTabs}>
                    <StaggerItem>
                      <MagneticButton>
                        <button
                          className={`${styles.filterTab} ${
                            activeFilter === "all" ? styles.active : ""
                          }`}
                          onClick={(e) => handleFilterClick("all", e)}
                        >
                          {content[language].products.filters.all}
                        </button>
                      </MagneticButton>
                    </StaggerItem>
                    <StaggerItem>
                      <MagneticButton>
                        <button
                          className={`${styles.filterTab} ${
                            activeFilter === "healthcare" ? styles.active : ""
                          }`}
                          onClick={(e) => handleFilterClick("healthcare", e)}
                        >
                          {content[language].products.filters.healthcare}
                        </button>
                      </MagneticButton>
                    </StaggerItem>
                    <StaggerItem>
                      <MagneticButton>
                        <button
                          className={`${styles.filterTab} ${
                            activeFilter === "skincare" ? styles.active : ""
                          }`}
                          onClick={(e) => handleFilterClick("skincare", e)}
                        >
                          {content[language].products.filters.skincare}
                        </button>
                      </MagneticButton>
                    </StaggerItem>
                  </div>
                </StaggerContainer>

              {/* Sub-filters for Skincare */}
              {showSubFilters && (
                <div className={styles.subFilters}>
                  <div className={styles.subFilterTitle}>
                    <h3>
                      {content[language].products.filters.skincare} -{" "}
                      {language === "ar" ? "اختر النوع" : "Choose Type"}
                    </h3>
                  </div>
                  <div className={styles.subFilterTabs}>
                    <button
                      className={`${styles.subFilterTab} ${styles.facial}`}
                      onClick={() => handleSubFilterClick("cleansers")}
                    >
                      <div className={styles.subFilterIcon}>🧴</div>
                      <span>{content[language].products.filters.facial}</span>
                      <p>
                        {language === "ar"
                          ? "للوجه والعناية اليومية"
                          : "For face and daily care"}
                      </p>
                    </button>
                    <button
                      className={`${styles.subFilterTab} ${styles.body}`}
                      onClick={() => handleSubFilterClick("moisturizers")}
                    >
                      <div className={styles.subFilterIcon}>🧴</div>
                      <span>{content[language].products.filters.body}</span>
                      <p>
                        {language === "ar"
                          ? "للجسم والترطيب الشامل"
                          : "For body and complete hydration"}
                      </p>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </ScrollReveal>

          <StaggerContainer>
            <div className={styles.productsGrid}>
              {products.map((product, index) => (
                <StaggerItem key={product.id}>
                  <AnimatedCard
                    className={`${styles.productCard} ${
                      styles[product.contentKey]
                    }`}
                    data-category={product.category}
                  >
                <div className={styles.discountBadge}>{product.discount}</div>
                <div className={styles.productImageWrapper}>
                  <Image
                    src={product.image}
                    alt={product.alt}
                    width={250}
                    height={300}
                    className={styles.productImage}
                  />
                  <div className={styles.productActions}>
                    <button
                      className={`${styles.iconButton} ${
                        wishlist[product.id] ? styles.active : ""
                      }`}
                      onClick={() => toggleWishlist(product.id)}
                      aria-label="Add to wishlist"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                      </svg>
                    </button>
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
                  </AnimatedCard>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* Healthcare Category */}
      {(activeFilter === "all" || activeFilter === "healthcare") && (
        <ScrollReveal>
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
        </ScrollReveal>
      )}

      {/* Skincare Category */}
      {(activeFilter === "all" || activeFilter === "skincare" || activeFilter === "cleansers" || activeFilter === "moisturizers") && (
        <ScrollReveal>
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
        </ScrollReveal>
      )}
      
      {/* Cart Notification */}
      <CartNotification
        isVisible={notification.isVisible}
        onClose={() => setNotification({ isVisible: false, product: null, quantity: 1 })}
        product={notification.product}
        quantity={notification.quantity}
      />
    </PageTransition>
  );
}
