"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./products.module.css";
import { useLanguage } from "../contexts/LanguageContext";
import { useCart } from "../contexts/CartContext";

export default function Products() {
  const { language, content } = useLanguage();
  const { addToCart } = useCart();
  const [activeFilter, setActiveFilter] = useState("all");
  const [showSubFilters, setShowSubFilters] = useState(false);

  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`تم إضافة ${product.name} إلى السلة!`);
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
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1>{content[language].products.hero.title}</h1>
            {/* <p>{content[language].products.hero.subtitle}</p> */}
            <div className={styles.premiumBadge}>
              <span>{content[language].products.hero.badge}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className={styles.productsSection}>
        <div className="container">
          {/* <h2>{content[language].products.collection.title}</h2> */}
          {/* Product Categories Filter */}
          <section className={styles.filters}>
            <div className="container">
              <div className={styles.filterTabs}>
                <button
                  className={`${styles.filterTab} ${
                    activeFilter === "all" ? styles.active : ""
                  }`}
                  onClick={(e) => handleFilterClick("all", e)}
                >
                  {content[language].products.filters.all}
                </button>
                <button
                  className={`${styles.filterTab} ${
                    activeFilter === "healthcare" ? styles.active : ""
                  }`}
                  onClick={(e) => handleFilterClick("healthcare", e)}
                >
                  {content[language].products.filters.healthcare}
                </button>
                <button
                  className={`${styles.filterTab} ${
                    activeFilter === "skincare" ? styles.active : ""
                  }`}
                  onClick={(e) => handleFilterClick("skincare", e)}
                >
                  {content[language].products.filters.skincare}
                </button>
              </div>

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

          <div className={styles.productsGrid}>
            {/* Product 1: Cleanser */}
            <div
              className={`${styles.productCard} ${styles.cleanser}`}
              data-category="cleansers"
            >
              <div className={styles.productBadge}>
                <span>{content[language].products.badges.new}</span>
              </div>
              <div className={styles.productImage}>
                <Image
                  src="/cleanser.svg"
                  alt="Prickly Pear Oil Cleanser"
                  width={250}
                  height={300}
                />
              </div>
              <div className={styles.productInfo}>
                <h3>{content[language].products.products.cleanser.name}</h3>
                <div className={styles.productDescription}>
                  <p>
                    {content[language].products.products.cleanser.description}
                  </p>
                </div>
                <ul className={styles.benefitsList}>
                  {content[language].products.products.cleanser.benefits.map(
                    (benefit, index) => (
                      <li key={index}>{benefit}</li>
                    )
                  )}
                </ul>
                <div className={styles.priceInfo}>
                  <span className={styles.price}>
                    {content[language].products.products.cleanser.price}
                  </span>
                  <span className={styles.cod}>
                    {content[language].products.badges.cod}
                  </span>
                </div>
                <div className={styles.productActions}>
                  <button
                    onClick={() =>
                      handleAddToCart({
                        id: "cleanser-1",
                        name: content[language].products.products.cleanser.name,
                        price: 299,
                        image: "/cleanser.svg",
                      })
                    }
                    className="btn btn-primary"
                  >
                    {content[language].products.products.cleanser.addToCart}
                  </button>
                  <Link
                    href="/product/cleanser-1"
                    className="btn btn-secondary"
                  >
                    {content[language].products.products.cleanser.moreDetails}
                  </Link>
                </div>
              </div>
            </div>

            {/* Product 2: Anti-Aging Serum */}
            <div
              className={`${styles.productCard} ${styles.serum}`}
              data-category="skincare"
            >
              <div className={styles.productBadge}>
                <span>{content[language].products.badges.bestSeller}</span>
              </div>
              <div className={styles.productImage}>
                <Image
                  src="/serum.svg"
                  alt="Prickly Pear Oil Anti-Aging Serum"
                  width={250}
                  height={300}
                />
              </div>
              <div className={styles.productInfo}>
                <h3>{content[language].products.products.serum.name}</h3>
                <div className={styles.productDescription}>
                  <p>{content[language].products.products.serum.description}</p>
                </div>
                <ul className={styles.benefitsList}>
                  {content[language].products.products.serum.benefits.map(
                    (benefit, index) => (
                      <li key={index}>{benefit}</li>
                    )
                  )}
                </ul>
                <div className={styles.priceInfo}>
                  <span className={styles.price}>
                    {content[language].products.products.serum.price}
                  </span>
                  <span className={styles.cod}>
                    {content[language].products.badges.cod}
                  </span>
                </div>
                <div className={styles.productActions}>
                  <button
                    onClick={() =>
                      handleAddToCart({
                        id: "serum-1",
                        name: content[language].products.products.serum.name,
                        price: 599,
                        image: "/serum.svg",
                      })
                    }
                    className="btn btn-primary"
                  >
                    {content[language].products.products.serum.addToCart}
                  </button>
                  <Link href="/product/serum-1" className="btn btn-secondary">
                    {content[language].products.products.serum.moreDetails}
                  </Link>
                </div>
              </div>
            </div>

            {/* Product 3: Luxury Moisturizer */}
            <div
              className={`${styles.productCard} ${styles.moisturizer}`}
              data-category="moisturizers"
            >
              <div className={styles.productBadge}>
                <span>{content[language].products.badges.exclusive}</span>
              </div>
              <div className={styles.productImage}>
                <Image
                  src="/moisturizer.svg"
                  alt="Prickly Pear Oil Luxury Moisturizer"
                  width={250}
                  height={300}
                />
              </div>
              <div className={styles.productInfo}>
                <h3>{content[language].products.products.moisturizer.name}</h3>
                <div className={styles.productDescription}>
                  <p>
                    {
                      content[language].products.products.moisturizer
                        .description
                    }
                  </p>
                </div>
                <ul className={styles.benefitsList}>
                  {content[language].products.products.moisturizer.benefits.map(
                    (benefit, index) => (
                      <li key={index}>{benefit}</li>
                    )
                  )}
                </ul>
                <div className={styles.priceInfo}>
                  <span className={styles.price}>
                    {content[language].products.products.moisturizer.price}
                  </span>
                  <span className={styles.cod}>
                    {content[language].products.badges.cod}
                  </span>
                </div>
                <div className={styles.productActions}>
                  <button
                    onClick={() =>
                      handleAddToCart({
                        id: "moisturizer-1",
                        name: content[language].products.products.moisturizer
                          .name,
                        price: 399,
                        image: "/moisturizer.svg",
                      })
                    }
                    className="btn btn-primary"
                  >
                    {content[language].products.products.moisturizer.addToCart}
                  </button>
                  <Link
                    href="/product/moisturizer-1"
                    className="btn btn-secondary"
                  >
                    {
                      content[language].products.products.moisturizer
                        .moreDetails
                    }
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Healthcare Category */}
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

      {/* Skincare Category */}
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
    </>
  );
}
