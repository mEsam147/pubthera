"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "../../contexts/CartContext";
import { useLanguage } from "../../contexts/LanguageContext";
import CartNotification from "../../components/CartNotification";
import styles from "./product.module.css";

// Product data
const products = {
  "serum-1": {
    id: "serum-1",
    name: "Prickly Pear Oil Anti-Aging Serum",
    nameAr: "سيروم زيت التين الشوكي المضاد للشيخوخة",
    price: 599,
    oldPrice: "950.00 EGP",
    discount: "-26%",
    image: "/serum.svg",
    images: ["/serum.svg", "/serum.svg", "/serum.svg", "/serum.svg"],
    category: "skincare",
    subcategory: "facial",
    description:
      "Our most concentrated formula featuring pure prickly pear oil. Each drop contains powerful compounds that regenerate skin cells and restore youthful radiance.",
    descriptionAr:
      "تركيبتنا الأكثر تركيزاً التي تحتوي على زيت التين الشوكي النقي. كل قطرة تحتوي على مركبات قوية تجدد خلايا البشرة وتستعيد الإشراق الشبابي.",
    ingredients: [
      "زيت التين الشوكي النقي (من مليون بذرة ننتج لتر واحد فقط)",
      "السيراميد",
      "فيتامين E",
      "مضادات الأكسدة الطبيعية",
    ],
    ingredientsEn: [
      "Pure prickly pear oil (from million seeds we produce only one liter)",
      "Ceramides",
      "Vitamin E",
      "Natural antioxidants",
    ],
    benefits: [
      "أغلى زيت في العالم",
      "ترطيب عميق ومكثف",
      "تجديد خلايا البشرة",
      "مكافحة علامات الشيخوخة",
      "غني بالفيتامينات ومضادات الأكسدة",
    ],
    benefitsEn: [
      "World's most expensive oil",
      "Deep and intensive moisturization",
      "Natural skin cell regeneration",
      "Anti-aging properties",
      "Rich in vitamins and antioxidants",
    ],
    usage:
      "Apply 2-3 drops to clean face and neck in the evening. Gently massage until absorbed. Use consistently for best results.",
    usageAr:
      "ضع 2-3 قطرات على الوجه والرقبة النظيفين في المساء. دلك بلطف حتى الامتصاص. استخدم بانتظام للحصول على أفضل النتائج.",
  },
  "moisturizer-1": {
    id: "moisturizer-1",
    name: "Prickly Pear Oil Luxury Moisturizer",
    nameAr: "مرطب زيت التين الشوكي الفاخر",
    price: 399,
    oldPrice: "590.00 EGP",
    discount: "-32%",
    image: "/moisturizer.svg",
    images: ["/moisturizer.svg", "/moisturizer.svg", "/moisturizer.svg", "/moisturizer.svg"],
    category: "skincare",
    subcategory: "facial",
    description:
      "Indulge in ultimate skincare luxury. This premium moisturizer delivers deep hydration while providing powerful anti-aging benefits.",
    descriptionAr:
      "انغمس في رفاهية العناية بالبشرة المطلقة. هذا المرطب المتميز يوفر ترطيباً عميقاً مع فوائد قوية مضادة للشيخوخة.",
    ingredients: [
      "زيت التين الشوكي",
      "السيراميد",
      "حمض الهيالورونيك",
      "عوامل الترطيب الطبيعية",
    ],
    ingredientsEn: [
      "Prickly pear oil",
      "Ceramides",
      "Hyaluronic acid",
      "Natural moisturizing factors",
    ],
    benefits: [
      "ترطيب لمدة 24 ساعة",
      "شد وتقوية البشرة",
      "تجربة عناية فاخرة",
      "مناسب لجميع أنواع البشرة",
      "امتصاص سريع وغير دهني",
    ],
    benefitsEn: [
      "24-hour deep hydration",
      "Firms and tightens skin",
      "Luxury skincare experience",
      "Suitable for all skin types",
      "Fast absorption, non-greasy",
    ],
    usage:
      "Apply morning and evening to clean face and neck. Massage gently in upward circular motions.",
    usageAr:
      "يُطبق صباحاً ومساءً على الوجه والرقبة النظيفين. دلك بلطف بحركات دائرية للأعلى.",
  },
  "cleanser-1": {
    id: "cleanser-1",
    name: "Prickly Pear Oil Gentle Cleanser",
    nameAr: "منظف زيت التين الشوكي اللطيف",
    price: 399,
    oldPrice: "490.00 EGP",
    discount: "-18%",
    image: "/cleanser.svg",
    images: ["/cleanser.svg", "/moisturizer.svg", "/cleanser.svg", "/moisturizer.svg"],
    category: "skincare",
    subcategory: "facial",
    description:
      "A gentle yet effective cleanser that removes impurities while nourishing your skin with precious prickly pear oil.",
    descriptionAr:
      "منظف لطيف وفعال يزيل الشوائب بينما يغذي بشرتك بزيت التين الشوكي الثمين.",
    ingredients: [
      "زيت التين الشوكي",
      "منظفات لطيفة",
      "الجليسرين",
      "مستخلصات طبيعية",
    ],
    ingredientsEn: [
      "Prickly pear oil",
      "Gentle surfactants",
      "Glycerin",
      "Natural extracts",
    ],
    benefits: [
      "تنظيف عميق ولطيف",
      "يحافظ على رطوبة البشرة",
      "مناسب للبشرة الحساسة",
      "لا يسبب جفاف البشرة",
      "رائحة طبيعية منعشة",
    ],
    benefitsEn: [
      "Deep yet gentle cleansing",
      "Maintains skin moisture",
      "Suitable for sensitive skin",
      "Does not cause skin dryness",
      "Natural refreshing fragrance",
    ],
    usage:
      "Apply to damp skin, massage gently, then rinse with warm water. Use morning and evening.",
    usageAr:
      "يُطبق على البشرة الرطبة، يُدلك بلطف، ثم يُشطف بالماء الدافئ. يُستخدم صباحاً ومساءً.",
  },
};

export default function ProductDetail() {
  const params = useParams();
  const { addToCart } = useCart();
  const { language, content } = useLanguage();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [notification, setNotification] = useState({ isVisible: false, product: null, quantity: 1 });

  const product = products[params.id];

  if (!product) {
    return (
      <div className={styles.notFound}>
        <div className="container">
          <h1>{content[language].productDetail.notFound}</h1>
          <p>{content[language].productDetail.notFoundMessage}</p>
          <a href="/products" className="btn btn-primary">
            {content[language].productDetail.backToProducts}
          </a>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setNotification({ 
      isVisible: true, 
      product: product, 
      quantity 
    });
  };

  return (
    <div className={styles.productDetail}>
      <div className="container">
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb}>
          <Link href="/">
            {content[language].productDetail.breadcrumb.home}
          </Link>{" "}
          /
          <Link href="/products">
            {content[language].productDetail.breadcrumb.products}
          </Link>{" "}
          /<span>{language === "ar" ? product.nameAr : product.name}</span>
        </nav>

        <div className={styles.productLayout}>
          {/* Product Images */}
          <div className={styles.productImageSection}>
            {/* Thumbnail Images */}
            <div className={styles.thumbnailImages}>
              {product.images.map((img, index) => (
                <div
                  key={index}
                  className={`${styles.thumbnail} ${
                    selectedImage === index ? styles.activeThumbnail : ""
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <Image
                    src={img}
                    alt={`${product.name} ${index + 1}`}
                    width={80}
                    height={80}
                  />
                </div>
              ))}
            </div>

            {/* Main Product Image */}
            <div className={styles.mainImageWrapper}>
              <div className={styles.saleBadge}>SALE {product.discount}</div>
              <div className={styles.brandBadge}>
                PubThera
                <br />
                <span>COSMETICS</span>
              </div>

              <div className={styles.mainImage}>
                {/* Previous Arrow */}
                <button
                  className={`${styles.sliderArrow} ${styles.sliderArrowLeft}`}
                  onClick={() =>
                    setSelectedImage(
                      selectedImage === 0
                        ? product.images.length - 1
                        : selectedImage - 1
                    )
                  }
                >
                  ‹
                </button>

                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  width={400}
                  height={500}
                  className={styles.productImg}
                />

                {/* Next Arrow */}
                <button
                  className={`${styles.sliderArrow} ${styles.sliderArrowRight}`}
                  onClick={() =>
                    setSelectedImage(
                      selectedImage === product.images.length - 1
                        ? 0
                        : selectedImage + 1
                    )
                  }
                >
                  ›
                </button>

                {/* Ingredients Icons */}
                {/* <div className={styles.ingredientsIcons}>
                  <div className={styles.ingredientIcon}>
                    <div className={styles.iconCircle}>🧪</div>
                    <span>GLYCOLIC ACID</span>
                  </div>
                  <div className={styles.ingredientIcon}>
                    <div className={styles.iconCircle}>🍊</div>
                    <span>VITAMIN C</span>
                  </div>
                  <div className={styles.ingredientIcon}>
                    <div className={styles.iconCircle}>🌿</div>
                    <span>PANTHENOL</span>
                  </div>
                  <div className={styles.ingredientIcon}>
                    <div className={styles.iconCircle}>🌱</div>
                    <span>ALOE VERA</span>
                  </div>
                  <div className={styles.ingredientIcon}>
                    <div className={styles.iconCircle}>🍃</div>
                    <span>GREEN TEA<br/>EXTRACT</span>
                  </div>
                </div> */}
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className={styles.productInfo}>
            <h1>{language === "ar" ? product.nameAr : product.name}</h1>

            <div className={styles.priceSection}>
              <div className={styles.prices}>
                <span className={styles.oldPrice}>{product.oldPrice}</span>
                <span className={styles.currentPrice}>
                  {product.price}.00 EGP
                </span>
              </div>
            </div>

            <div className={styles.shortDescription}>
              <p>
                {language === "ar"
                  ? product.descriptionAr
                  : product.description}
              </p>
            </div>

            <div className={styles.stockStatus}>
              <span className={styles.inStock}>✓ in stock</span>
            </div>

            {/* Quantity & Add to Cart */}
            <div className={styles.purchaseSection}>
              <div className={styles.quantitySelector}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className={styles.quantityBtn}
                >
                  -
                </button>
                <span className={styles.quantity}>{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className={styles.quantityBtn}
                >
                  +
                </button>
              </div>

              <button onClick={handleAddToCart} className={styles.addToCartBtn}>
                🛒 ADD TO CART
              </button>
              <div className={styles.orDivider}>OR</div>
              <button
                className={styles.wishlistBtn}
                onClick={() => setIsWishlisted(!isWishlisted)}
              >
                {isWishlisted ? "❤️" : "🤍"} ADD TO WISHLIST
              </button>
            </div>

            {/* <button className={styles.buyNowBtn}>
              🛍️ BUY NOW
            </button> */}

            <div className={styles.keyFeatures}>
              <h3>{content[language].productDetail.keyFeatures}:</h3>
              <ul>
                {(language === "ar"
                  ? product.benefits
                  : product.benefitsEn
                ).map((benefit, index) => (
                  <li key={index}>✓ {benefit}</li>
                ))}
              </ul>
            </div>

            {/* <div className={styles.shareSection}>
              <span>Share:</span>
              <div className={styles.socialIcons}>
                <button>f</button>
                <button>𝕏</button>
                <button>t</button>
                <button>in</button>
              </div>
            </div> */}
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className={styles.productTabs}>
          <div className={styles.tabHeaders}>
            <button
              className={`${styles.tabHeader} ${
                activeTab === "description" ? styles.active : ""
              }`}
              onClick={() => setActiveTab("description")}
            >
              {content[language].productDetail.tabs.description}
            </button>
            <button
              className={`${styles.tabHeader} ${
                activeTab === "ingredients" ? styles.active : ""
              }`}
              onClick={() => setActiveTab("ingredients")}
            >
              {content[language].productDetail.tabs.ingredients}
            </button>
            <button
              className={`${styles.tabHeader} ${
                activeTab === "usage" ? styles.active : ""
              }`}
              onClick={() => setActiveTab("usage")}
            >
              {content[language].productDetail.tabs.usage}
            </button>
          </div>

          <div className={styles.tabContent}>
            {activeTab === "description" && (
              <div className={styles.tabPane}>
                <h3>{content[language].productDetail.tabs.description}</h3>
                <p>
                  {language === "ar"
                    ? product.descriptionAr
                    : product.description}
                </p>
              </div>
            )}

            {activeTab === "ingredients" && (
              <div className={styles.tabPane}>
                <h3>{content[language].productDetail.tabs.ingredients}</h3>
                <ul className={styles.ingredientsList}>
                  {(language === "ar"
                    ? product.ingredients
                    : product.ingredientsEn
                  ).map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === "usage" && (
              <div className={styles.tabPane}>
                <h3>{content[language].productDetail.tabs.usage}</h3>
                <p>{language === "ar" ? product.usageAr : product.usage}</p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className={styles.relatedProducts}>
          <h2>{content[language].productDetail.relatedProducts}</h2>
          <div className={styles.relatedGrid}>
            {Object.values(products)
              .filter(
                (p) => p.id !== product.id && p.category === product.category
              )
              .slice(0, 3)
              .map((relatedProduct) => (
                <div key={relatedProduct.id} className={styles.relatedCard}>
                  <Image
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    width={150}
                    height={150}
                  />
                  <h4>
                    {language === "ar"
                      ? relatedProduct.nameAr
                      : relatedProduct.name}
                  </h4>
                  <p>
                    {relatedProduct.price} {language === "ar" ? "جنيه" : "EGP"}
                  </p>
                  <a
                    href={`/product/${relatedProduct.id}`}
                    className="btn btn-secondary"
                  >
                    {content[language].productDetail.viewDetails}
                  </a>
                </div>
              ))}
          </div>
        </div>
      </div>
      
      {/* Cart Notification */}
      <CartNotification
        isVisible={notification.isVisible}
        onClose={() => setNotification({ isVisible: false, product: null, quantity: 1 })}
        product={notification.product}
        quantity={notification.quantity}
      />
    </div>
  );
}
