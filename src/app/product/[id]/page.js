"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import { useCart } from "../../contexts/CartContext";
import { useLanguage } from "../../contexts/LanguageContext";
import CartNotification from "../../components/CartNotification";
import styles from "./product.module.css";
import { productMetadata, generateProductSchema, generateBreadcrumbSchema, siteMetadata } from "../../lib/metadata";

// Product data
const products = {
  "prickly-pear-facial-moisturizer-oily-skin": {
    id: "prickly-pear-facial-moisturizer-oily-skin",
    name: "Prickly Pear - Facial Moisturizer For Oily Skin",
    nameAr: "التين الشوكي - مرطب الوجه للبشرة الدهنية",
    edaNotification: "COSMTOL25116086",
    price: 479,
    oldPrice: "",
    discount: "",
    image: "/دهنيه/Oily 5.jpg",
    images: ["/دهنيه/Oily 5.jpg", "/دهنيه/Oily 2.jpg", "/دهنيه/Oily 3.jpg", "/دهنيه/Oily 4.jpg", "/دهنيه/Oily 1.jpg"],
    category: "skincare",
    subcategory: "facial",
    description:
      "A lightweight cream specifically formulated for combined to oily skin. It provides effective hydration, minimizes blemishes, tightens pores and controls excess shine for a smooth and balanced complexion.",
    descriptionAr:
      "كريم خفيف الوزن مصمم خصيصًا للبشرة المختلطة إلى الدهنية. يوفر ترطيبًا فعالًا، ويقلل من الشوائب، ويشد المسام، ويتحكم في اللمعان الزائد، ليمنح البشرة مظهرًا ناعمًا ومتوازنًا.",
    ingredients: [
      "زيت بذور التين الشوكي (Opuntia Ficus-Indica)",
      "نياسيناميد",
      "حمض الهيالورونيك",
      "مستخلص شجرة الشاي (Melaleuca Alternifolia)",
      "جلسرين",
      "بانثينول",
      "حمض الماندليك",
      "حمض الستريك",
      "تري إيثانول أمين",
      "دايميثيكون",
      "نشا الذرة (Zea Mays Starch)",
      "جليسريل ستيرات SE",
      "حمض الستيريك",
      "بنزوات الصوديوم",
      "فينوكسي إيثانول",
      "وماء نقي",
    ],
    ingredientsEn: [
      "Opuntia Ficus-Indica (Prickly Pear) Seed Oil 3%",
      "Niacinamide 4%",
      "Hyaluronic Acid 1%",
      "Melaleuca Alternifolia (Tea Tree) Extract 1%",
      "AHA 2%",
      "Glycerin",
      "Panthenol",
      "Mandelic Acid",
      "Citric Acid",
      "Triethanolamine",
      "Dimethicone",
      "Zea Mays Starch (Corn Starch)",
      "Glyceryl Stearate SE",
      "Stearic Acid",
      "Sodium Benzoate",
      "Phenoxyethanol",
      "Aqua",
    ],
    benefits: [
      "غير دهني – لا يترك أثرًا لزجًا",
      "لا يسبب انسداد المسام (Non-comedogenic)",
      "مناسب للبشرة الدهنية والمعرضة لظهور البثور",
      "يناسب البشرة المعرضة لحب الشباب",
      "يوفر ترطيبًا فعالًا ويقلل من الشوائب",
      "يشد المسام ويتحكم في اللمعان الزائد",
    ],
    benefitsEn: [
      "Non-greasy, non-sticky texture",
      "Non-comedogenic formula",
      "Suitable for blemish prone and oily skin",
      "Also suitable for acne prone skin",
      "Provides effective hydration and minimizes blemishes",
      "Tightens pores and controls excess shine",
    ],
    usage:
      "Massage a small amount on cleansed skin AM and PM.",
    usageAr:
      "يُدلّك القليل من الكريم على بشرة نظيفة صباحًا ومساءً.",
    texture:
      "Non-greasy, non-sticky, non-comedogenic.",
    textureAr:
      "غير دهني – لا يترك أثرًا لزجًا – لا يسبب انسداد المسام (Non-comedogenic).",
    indications:
      "Blemish prone skin and oily skin. Also suitable for acne prone skin.",
    indicationsAr:
      "مناسب للبشرة الدهنية والمعرضة لظهور البثور. كما يناسب البشرة المعرضة لحب الشباب.",
    recommendations:
      "For external use only. Keep out of reach of children. Avoid direct contact with the eyes. In case of eye contact, rinse thoroughly with water.",
    recommendationsAr:
      "للاستخدام الخارجي فقط. يُحفظ بعيدًا عن متناول الأطفال. تجنب ملامسة العينين مباشرة. في حال ملامسة العين، تُغسل جيدًا بالماء.",
    storage:
      "Keep at a temperature not exceeding 30 °C.",
    storageAr:
      "يُحفظ في درجة حرارة لا تتجاوز 30 درجة مئوية.",
  },
  "prickly-pear-facial-moisturizer-dry-skin": {
    id: "prickly-pear-facial-moisturizer-dry-skin",
    name: "Prickly Pear - Facial Moisturizer For Dry Skin",
    nameAr: "التين الشوكي - مرطب الوجه للبشرة الجافة",
    edaNotification: "COSMTOL25116839",
    price: 479,
    oldPrice: "",
    discount: "",
    image: "/جاف/Dry 5.jpg",
    images: ["/جاف/Dry 5.jpg", "/جاف/Dry 3.jpg", "/جاف/Dry 2.jpg", "/جاف/Dry 1.jpg", "/جاف/Dry 4.jpg"],
    category: "skincare",
    subcategory: "facial",
    description:
      "A deeply hydrating and nourishing cream specifically formulated for dry skin. It provides intense hydration, strengthens the skin barrier, soothes irritation and locks in moisture for a soft, smooth and nourished complexion.",
    descriptionAr:
      "كريم مرطب بعمق ومغذٍّ مصمم خصيصًا للبشرة الجافة. يمنح ترطيبًا مكثفًا وطويل الأمد، يقوي الحاجز الواقي للبشرة، يهدئ التهيُّج، و يحتفظ بالرطوبة داخل الجلد ليترك البشرة ناعمة، ملساء، ومغذية بوضوح.",
    ingredients: [
      "زيت بذور التين الشوكي (Opuntia Ficus-Indica)",
      "سيراميد NP",
      "سيراميد AP",
      "سيراميد EOP",
      "حمض الهيالورونيك",
      "جلسرين",
      "بانثينول",
      "أسيتات التوكوفيرول (فيتامين هـ)",
      "كابريليك ترايجليسيرايد",
      "تري إيثانول أمين",
      "دايميثيكون",
      "كاربومير",
      "سيتيل ألكحول",
      "غليسيريل ستيرات SE",
      "سيتيرييث 20",
      "فينوكسي ايثانول",
      "وماء نقي",
    ],
    ingredientsEn: [
      "OPUNTIA FICUS-INDICA (Prickly Pear) Seed Oil 3%",
      "Ceramide NP 3%",
      "Ceramide AP",
      "Ceramide EOP",
      "Hyaluronic acid 1%",
      "Panthenol 3%",
      "Vitamin E 0.5%",
      "Glycerin",
      "Tocopheryl acetate",
      "Caprylic triglyceride",
      "Triethanolamine",
      "Dimethicone",
      "Carbomer",
      "Cetearyl Alcohol",
      "Glyceryl Stearate SE",
      "Ceteareth 20",
      "Phenoxyethanol",
      "Aqua",
    ],
    benefits: [
      "كريمي – سريع الامتصاص – غير دهني",
      "مناسب للبشرة الجافة والجافة جدًا",
      "يمكن استخدامه للبشرة العادية",
      "يمنح ترطيبًا مكثفًا وطويل الأمد",
      "يقوي الحاجز الواقي للبشرة",
      "يهدئ التهيُّج ويحتفظ بالرطوبة",
    ],
    benefitsEn: [
      "Creamy, fast-absorbing, non-greasy texture",
      "Suitable for dry and very dry skin",
      "Also suitable for normal skin type",
      "Provides intense and long-lasting hydration",
      "Strengthens the skin barrier",
      "Soothes irritation and locks in moisture",
    ],
    usage:
      "Massage a small amount on cleansed skin AM and PM.",
    usageAr:
      "يُدلّك القليل من الكريم على بشرة نظيفة صباحًا ومساءً.",
    texture:
      "Creamy, fast-absorbing, non-greasy.",
    textureAr:
      "كريمي – سريع الامتصاص – غير دهني.",
    indications:
      "Dry and very dry skin. Also suitable for normal skin type.",
    indicationsAr:
      "مناسب للبشرة الجافة والجافة جدًا. كما يمكن استخدامه للبشرة العادية.",
    recommendations:
      "For external use only. Keep out of reach of children. Avoid direct contact with the eyes. In case of eye contact, rinse thoroughly with water.",
    recommendationsAr:
      "للاستخدام الخارجي فقط. يُحفظ بعيدًا عن متناول الأطفال. يُتجنب ملامسة العينين مباشرة. في حال ملامسة العين، تُغسل جيدًا بالماء.",
    storage:
      "Keep at a temperature not exceeding 30 °C.",
    storageAr:
      "يُحفظ في درجة حرارة لا تتجاوز 30 درجة مئوية.",
  },
  "prickly-pear-body-lotion": {
    id: "prickly-pear-body-lotion",
    name: "Prickly Pear - Body Lotion",
    nameAr: "التين الشوكي - لوشن الجسم",
    edaNotification: "COSMTOL25117039",
    price: 389,
    oldPrice: "",
    discount: "",
    image: "/لوشن/SHA01366.jpg",
    images: ["/لوشن/SHA01366.jpg", "/لوشن/SHA01367.jpg", "/لوشن/SHA01368.jpg", "/لوشن/SHA01370.jpg", "/لوشن/SHA01372.jpg"],
    category: "skincare",
    subcategory: "body",
    description:
      "A deeply moisturizing and nourishing body lotion suitable for all skin types. It delivers long-lasting hydration, enhances skin elasticity, strengthens the skin barrier and absorbs quickly without feeling greasy. Enriched with nourishing ingredients it leaves the skin soft, smooth and replenished throughout the day.",
    descriptionAr:
      "لوشن غني بالترطيب والتغذية يناسب جميع أنواع البشرة. يمنح ترطيبًا عميقًا وطويل الأمد، ويعزز مرونة البشرة، ويقوي حاجزها الواقي. يُمتص بسرعة دون أن يترك أي أثر دهني، وبفضل تركيبته الغنية بالمكونات المغذية، يترك البشرة ناعمة، ملساء، ومنتعشة طوال اليوم.",
    ingredients: [
      "زيت بذور التين الشوكي (Opuntia Ficus-Indica)",
      "سيراميد NP",
      "سيراميد AP",
      "سيراميد EOP",
      "حمض الهيالورونيك",
      "جلسرين",
      "بانثينول",
      "زيت اللوز الحلو (Prunus Amygdalus Dulcis)",
      "كابريليك/كابريك ترايجليسيرايد",
      "مستخلص الألوفيرا (Aloe Barbadensis)",
      "زبدة الشيا (Butyrospermum Parkii Butter)",
      "ألانتوين",
      "يوريا",
      "تري إيثانول أمين",
      "دايميثيكون",
      "كاربومير",
      "سيتيل ألكحول",
      "جليسريل ستيرات SE",
      "سيتيرييث 20",
      "فينوكسي إيثانول",
      "وماء نقي",
    ],
    ingredientsEn: [
      "OPUNTIA FICUS-INDICA (prickly pear) Seed Oil 2%",
      "Ceramide NP 1.5%",
      "Ceramide AP",
      "Ceramide EOP",
      "Hyaluronic acid 0.5%",
      "Sweet Almond Oil 3%",
      "Shea Butter 2%",
      "Urea 5%",
      "Glycerin",
      "Panthenol",
      "PRUNUS AMYGDALUS DULCIS (Sweet Almond) Oil",
      "Caprylic/Capric Triglyceride",
      "Aloe Barbadensis (aloe vera) Extract",
      "Butyrospermum Parkii Butter",
      "Allantoin",
      "Triethanolamine",
      "Dimethicone",
      "Carbomer",
      "Cetearyl Alcohol",
      "Glyceryl Stearate SE",
      "Ceteareth 20",
      "Phenoxyethanol",
      "Aqua",
    ],
    benefits: [
      "ملمس ناعم وسريع الامتصاص",
      "لمسة خفيفة وغير دهنية",
      "مناسب لجميع أنواع البشرة",
      "يمنح ترطيبًا طويل الأمد",
      "يعزز مرونة البشرة ويقوي حاجزها",
      "يمتص بسرعة دون أثر دهني",
    ],
    benefitsEn: [
      "Luxuriously smooth and fast-absorbing texture",
      "Lightweight, non-greasy feel",
      "Suitable for all skin types",
      "Provides long-lasting hydration",
      "Enhances skin elasticity and strengthens barrier",
      "Absorbs quickly without feeling greasy",
    ],
    usage:
      "Gently massage a generous amount onto your body after a shower or whenever your skin needs deep hydration and nourishment. For best results, use daily.",
    usageAr:
      "يُدلّك كمية مناسبة من اللوشن برفق على الجسم بعد الاستحمام، أو في أي وقت تحتاج فيه البشرة إلى ترطيب وتغذية عميقة. لأفضل النتائج، يُستخدم يوميًا.",
    texture:
      "Luxuriously smooth and fast-absorbing with a lightweight, non-greasy feel, leaving your skin soft, supple and refreshed.",
    textureAr:
      "ملمس ناعم وسريع الامتصاص، لمسة خفيفة وغير دهنية تمنح البشرة إحساسًا بالنعومة والانتعاش الفوري.",
    indications:
      "Suitable for all skin types, providing long-lasting hydration and care for healthy and radiant skin.",
    indicationsAr:
      "مناسب لجميع أنواع البشرة، يمنح ترطيبًا طويل الأمد وعناية متكاملة لبشرة صحية ومشرقة.",
    recommendations:
      "For external use only. Keep out of reach of children. Avoid direct contact with the eyes. In case of eye contact, rinse thoroughly with water.",
    recommendationsAr:
      "للاستخدام الخارجي فقط. يُحفظ بعيدًا عن متناول الأطفال. يُتجنب ملامسة العينين مباشرة. في حال ملامسة العين، تُغسل جيدًا بالماء.",
    storage:
      "Keep at a temperature not exceeding 30 °C.",
    storageAr:
      "يُحفظ في درجة حرارة لا تتجاوز 30 درجة مئوية.",
  },
};

export default function ProductDetail() {
  const params = useParams();
  const { addToCart } = useCart();
  const { language, content } = useLanguage();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [selectedImage, setSelectedImage] = useState(0);
  const [notification, setNotification] = useState({ isVisible: false, product: null, quantity: 1 });

  const id = params.id;
  const product = products[id];
  
  // Get product metadata
  const metadata = product ? productMetadata[id] : null;
  const productUrl = product ? `${siteMetadata.siteUrl}/product/${id}` : '';
  const productImageUrl = product ? `${siteMetadata.siteUrl}${product.image}` : '';

  // Generate breadcrumb schema
  const breadcrumbItems = product ? [
    { name: content[language].productDetail.breadcrumb.home, url: siteMetadata.siteUrl },
    { name: content[language].productDetail.breadcrumb.products, url: `${siteMetadata.siteUrl}/products` },
    { name: language === "ar" ? product.nameAr : product.name, url: productUrl }
  ] : [];

  // Update document metadata dynamically
  useEffect(() => {
    if (!product) return;
    if (metadata) {
      document.title = metadata.title[language];
      
      // Update meta description
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        document.head.appendChild(metaDesc);
      }
      metaDesc.content = metadata.description[language];
      
      // Update meta keywords
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.name = 'keywords';
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.content = metadata.keywords[language];
      
      // Update canonical
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = productUrl;
      
      // Update OG tags
      const ogTags = [
        { property: 'og:title', content: metadata.title[language] },
        { property: 'og:description', content: metadata.description[language] },
        { property: 'og:url', content: productUrl },
        { property: 'og:image', content: productImageUrl },
        { property: 'og:type', content: 'product' },
        { property: 'product:price:amount', content: product.price.toString() },
        { property: 'product:price:currency', content: 'EGP' },
      ];
      
      ogTags.forEach(({ property, content }) => {
        let tag = document.querySelector(`meta[property="${property}"]`);
        if (!tag) {
          tag = document.createElement('meta');
          tag.setAttribute('property', property);
          document.head.appendChild(tag);
        }
        tag.content = content;
      });
      
      // Add Product Schema
      let productSchema = document.getElementById('product-schema');
      if (!productSchema) {
        productSchema = document.createElement('script');
        productSchema.id = 'product-schema';
        productSchema.type = 'application/ld+json';
        document.head.appendChild(productSchema);
      }
      productSchema.textContent = JSON.stringify(generateProductSchema(id, language));
      
      // Add Breadcrumb Schema
      let breadcrumbSchema = document.getElementById('breadcrumb-schema');
      if (!breadcrumbSchema) {
        breadcrumbSchema = document.createElement('script');
        breadcrumbSchema.id = 'breadcrumb-schema';
        breadcrumbSchema.type = 'application/ld+json';
        document.head.appendChild(breadcrumbSchema);
      }
      breadcrumbSchema.textContent = JSON.stringify(generateBreadcrumbSchema(breadcrumbItems));
    }
  }, [id, language, metadata, product, productUrl, productImageUrl, content, breadcrumbItems]);

  const handleAddToCart = () => {
    if (!product) return;
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setNotification({ 
      isVisible: true, 
      product: product, 
      quantity 
    });
  };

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

  return (
    <div className={styles.productDetail}>
      <div className="container">
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb} itemScope itemType="https://schema.org/BreadcrumbList">
          <span itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <Link href="/" itemProp="item">
              <span itemProp="name">{content[language].productDetail.breadcrumb.home}</span>
            </Link>
            <meta itemProp="position" content="1" />
          </span>{" "}
          /
          <span itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <Link href="/products" itemProp="item">
              <span itemProp="name">{content[language].productDetail.breadcrumb.products}</span>
            </Link>
            <meta itemProp="position" content="2" />
          </span>{" "}
          /
          <span itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <span itemProp="name">{language === "ar" ? product.nameAr : product.name}</span>
            <meta itemProp="position" content="3" />
          </span>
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
                    width={90}
                    height={90}
                    quality={95}
                  />
                </div>
              ))}
            </div>

            {/* Main Product Image */}
            <div className={styles.mainImageWrapper}>
              {product.discount && <div className={styles.saleBadge}>SALE {product.discount}</div>}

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
                  width={600}
                  height={600}
                  className={styles.productImg}
                  quality={95}
                  priority
                  style={{ objectFit: 'contain' }}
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

            {product.edaNotification && (
              <div className={styles.edaNotification}>
                <span className={styles.edaLabel}>
                  {content[language].productDetail.edaNotification}:
                </span>
                <span className={styles.edaValue}>{product.edaNotification}</span>
              </div>
            )}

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
            <button
              className={`${styles.tabHeader} ${
                activeTab === "texture" ? styles.active : ""
              }`}
              onClick={() => setActiveTab("texture")}
            >
              {language === "ar" ? "الملمس" : "Texture"}
            </button>
            <button
              className={`${styles.tabHeader} ${
                activeTab === "indications" ? styles.active : ""
              }`}
              onClick={() => setActiveTab("indications")}
            >
              {language === "ar" ? "دواعي الاستخدام" : "Indications"}
            </button>
            <button
              className={`${styles.tabHeader} ${
                activeTab === "recommendations" ? styles.active : ""
              }`}
              onClick={() => setActiveTab("recommendations")}
            >
              {language === "ar" ? "الاحتياطات" : "Recommendations"}
            </button>
            <button
              className={`${styles.tabHeader} ${
                activeTab === "storage" ? styles.active : ""
              }`}
              onClick={() => setActiveTab("storage")}
            >
              {language === "ar" ? "التخزين" : "Storage"}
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

            {activeTab === "texture" && (
              <div className={styles.tabPane}>
                <h3>{language === "ar" ? "الملمس" : "Texture"}</h3>
                <p>{language === "ar" ? product.textureAr : product.texture}</p>
              </div>
            )}

            {activeTab === "indications" && (
              <div className={styles.tabPane}>
                <h3>{language === "ar" ? "دواعي الاستخدام" : "Indications"}</h3>
                <p>{language === "ar" ? product.indicationsAr : product.indications}</p>
              </div>
            )}

            {activeTab === "recommendations" && (
              <div className={styles.tabPane}>
                <h3>{language === "ar" ? "الاحتياطات" : "Recommendations"}</h3>
                <p>{language === "ar" ? product.recommendationsAr : product.recommendations}</p>
              </div>
            )}

            {activeTab === "storage" && (
              <div className={styles.tabPane}>
                <h3>{language === "ar" ? "التخزين" : "Storage"}</h3>
                <p>{language === "ar" ? product.storageAr : product.storage}</p>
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
