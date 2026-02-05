'use client'

import { useParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Head from 'next/head'
import { useCart } from '../../contexts/CartContext'
import { useLanguage } from '../../contexts/LanguageContext'
import CartNotification from '../../components/CartNotification'
import styles from './product.module.css'
import {
  productMetadata,
  generateProductSchema,
  generateBreadcrumbSchema,
  siteMetadata,
} from '../../lib/metadata'
import Breadcrumb from '@/components/common/BreadCrumb'
import ProductGallery from '@/components/products/ProductGallery'
import ProductInfo from '@/components/products/ProductInfo'
import ProductTabs from '@/components/products/ProductTabs'
import RelatedProducts from '@/components/products/RelatedProducts'

// Product data
const products = {
  'prickly-pear-facial-moisturizer-oily-skin': {
    id: 'prickly-pear-facial-moisturizer-oily-skin',
    name: 'Prickly Pear - Facial Moisturizer For Oily Skin',
    nameAr: 'التين الشوكي - مرطب الوجه للبشرة الدهنية',
    edaNotification: 'COSMTOL25116086',
    price: 479,
    oldPrice: '',
    discount: '',
    image: '/دهنيه/Oily 5.jpg',
    images: [
      '/دهنيه/Oily 5.jpg',
      '/دهنيه/Oily 2.jpg',
      '/دهنيه/Oily 3.jpg',
      '/دهنيه/Oily 4.jpg',
      '/دهنيه/Oily 1.jpg',
    ],
    category: 'skincare',
    subcategory: 'facial',
    description:
      'A lightweight cream specifically formulated for combined to oily skin. It provides effective hydration, minimizes blemishes, tightens pores and controls excess shine for a smooth and balanced complexion.',
    descriptionAr:
      'كريم خفيف الوزن مصمم خصيصًا للبشرة المختلطة إلى الدهنية. يوفر ترطيبًا فعالًا، ويقلل من الشوائب، ويشد المسام، ويتحكم في اللمعان الزائد، ليمنح البشرة مظهرًا ناعمًا ومتوازنًا.',
    ingredients: [
      'زيت بذور التين الشوكي (Opuntia Ficus-Indica)',
      'نياسيناميد',
      'حمض الهيالورونيك',
      'مستخلص شجرة الشاي (Melaleuca Alternifolia)',
      'جلسرين',
      'بانثينول',
      'حمض الماندليك',
      'حمض الستريك',
      'تري إيثانول أمين',
      'دايميثيكون',
      'نشا الذرة (Zea Mays Starch)',
      'جليسريل ستيرات SE',
      'حمض الستيريك',
      'بنزوات الصوديوم',
      'فينوكسي إيثانول',
      'وماء نقي',
    ],
    ingredientsEn: [
      'Opuntia Ficus-Indica (Prickly Pear) Seed Oil 3%',
      'Niacinamide 4%',
      'Hyaluronic Acid 1%',
      'Melaleuca Alternifolia (Tea Tree) Extract 1%',
      'AHA 2%',
      'Glycerin',
      'Panthenol',
      'Mandelic Acid',
      'Citric Acid',
      'Triethanolamine',
      'Dimethicone',
      'Zea Mays Starch (Corn Starch)',
      'Glyceryl Stearate SE',
      'Stearic Acid',
      'Sodium Benzoate',
      'Phenoxyethanol',
      'Aqua',
    ],
    benefits: [
      'غير دهني – لا يترك أثرًا لزجًا',
      'لا يسبب انسداد المسام (Non-comedogenic)',
      'مناسب للبشرة الدهنية والمعرضة لظهور البثور',
      'يناسب البشرة المعرضة لحب الشباب',
      'يوفر ترطيبًا فعالًا ويقلل من الشوائب',
      'يشد المسام ويتحكم في اللمعان الزائد',
    ],
    benefitsEn: [
      'Non-greasy, non-sticky texture',
      'Non-comedogenic formula',
      'Suitable for blemish prone and oily skin',
      'Also suitable for acne prone skin',
      'Provides effective hydration and minimizes blemishes',
      'Tightens pores and controls excess shine',
    ],
    usage: 'Massage a small amount on cleansed skin AM and PM.',
    usageAr: 'يُدلّك القليل من الكريم على بشرة نظيفة صباحًا ومساءً.',
    texture: 'Non-greasy, non-sticky, non-comedogenic.',
    textureAr: 'غير دهني – لا يترك أثرًا لزجًا – لا يسبب انسداد المسام (Non-comedogenic).',
    indications: 'Blemish prone skin and oily skin. Also suitable for acne prone skin.',
    indicationsAr:
      'مناسب للبشرة الدهنية والمعرضة لظهور البثور. كما يناسب البشرة المعرضة لحب الشباب.',
    recommendations:
      'For external use only. Keep out of reach of children. Avoid direct contact with the eyes. In case of eye contact, rinse thoroughly with water.',
    recommendationsAr:
      'للاستخدام الخارجي فقط. يُحفظ بعيدًا عن متناول الأطفال. تجنب ملامسة العينين مباشرة. في حال ملامسة العين، تُغسل جيدًا بالماء.',
    storage: 'Keep at a temperature not exceeding 30 °C.',
    storageAr: 'يُحفظ في درجة حرارة لا تتجاوز 30 درجة مئوية.',
  },
  'prickly-pear-facial-moisturizer-dry-skin': {
    id: 'prickly-pear-facial-moisturizer-dry-skin',
    name: 'Prickly Pear - Facial Moisturizer For Dry Skin',
    nameAr: 'التين الشوكي - مرطب الوجه للبشرة الجافة',
    edaNotification: 'COSMTOL25116839',
    price: 479,
    oldPrice: '',
    discount: '',
    image: '/جاف/Dry 5.jpg',
    images: [
      '/جاف/Dry 5.jpg',
      '/جاف/Dry 3.jpg',
      '/جاف/Dry 2.jpg',
      '/جاف/Dry 1.jpg',
      '/جاف/Dry 4.jpg',
    ],
    category: 'skincare',
    subcategory: 'facial',
    description:
      'A deeply hydrating and nourishing cream specifically formulated for dry skin. It provides intense hydration, strengthens the skin barrier, soothes irritation and locks in moisture for a soft, smooth and nourished complexion.',
    descriptionAr:
      'كريم مرطب بعمق ومغذٍّ مصمم خصيصًا للبشرة الجافة. يمنح ترطيبًا مكثفًا وطويل الأمد، يقوي الحاجز الواقي للبشرة، يهدئ التهيُّج، و يحتفظ بالرطوبة داخل الجلد ليترك البشرة ناعمة، ملساء، ومغذية بوضوح.',
    ingredients: [
      'زيت بذور التين الشوكي (Opuntia Ficus-Indica)',
      'سيراميد NP',
      'سيراميد AP',
      'سيراميد EOP',
      'حمض الهيالورونيك',
      'جلسرين',
      'بانثينول',
      'أسيتات التوكوفيرول (فيتامين هـ)',
      'كابريليك ترايجليسيرايد',
      'تري إيثانول أمين',
      'دايميثيكون',
      'كاربومير',
      'سيتيل ألكحول',
      'غليسيريل ستيرات SE',
      'سيتيرييث 20',
      'فينوكسي ايثانول',
      'وماء نقي',
    ],
    ingredientsEn: [
      'OPUNTIA FICUS-INDICA (Prickly Pear) Seed Oil 3%',
      'Ceramide NP 3%',
      'Ceramide AP',
      'Ceramide EOP',
      'Hyaluronic acid 1%',
      'Panthenol 3%',
      'Vitamin E 0.5%',
      'Glycerin',
      'Tocopheryl acetate',
      'Caprylic triglyceride',
      'Triethanolamine',
      'Dimethicone',
      'Carbomer',
      'Cetearyl Alcohol',
      'Glyceryl Stearate SE',
      'Ceteareth 20',
      'Phenoxyethanol',
      'Aqua',
    ],
    benefits: [
      'كريمي – سريع الامتصاص – غير دهني',
      'مناسب للبشرة الجافة والجافة جدًا',
      'يمكن استخدامه للبشرة العادية',
      'يمنح ترطيبًا مكثفًا وطويل الأمد',
      'يقوي الحاجز الواقي للبشرة',
      'يهدئ التهيُّج ويحتفظ بالرطوبة',
    ],
    benefitsEn: [
      'Creamy, fast-absorbing, non-greasy texture',
      'Suitable for dry and very dry skin',
      'Also suitable for normal skin type',
      'Provides intense and long-lasting hydration',
      'Strengthens the skin barrier',
      'Soothes irritation and locks in moisture',
    ],
    usage: 'Massage a small amount on cleansed skin AM and PM.',
    usageAr: 'يُدلّك القليل من الكريم على بشرة نظيفة صباحًا ومساءً.',
    texture: 'Creamy, fast-absorbing, non-greasy.',
    textureAr: 'كريمي – سريع الامتصاص – غير دهني.',
    indications: 'Dry and very dry skin. Also suitable for normal skin type.',
    indicationsAr: 'مناسب للبشرة الجافة والجافة جدًا. كما يمكن استخدامه للبشرة العادية.',
    recommendations:
      'For external use only. Keep out of reach of children. Avoid direct contact with the eyes. In case of eye contact, rinse thoroughly with water.',
    recommendationsAr:
      'للاستخدام الخارجي فقط. يُحفظ بعيدًا عن متناول الأطفال. يُتجنب ملامسة العينين مباشرة. في حال ملامسة العين، تُغسل جيدًا بالماء.',
    storage: 'Keep at a temperature not exceeding 30 °C.',
    storageAr: 'يُحفظ في درجة حرارة لا تتجاوز 30 درجة مئوية.',
  },
  'prickly-pear-body-lotion': {
    id: 'prickly-pear-body-lotion',
    name: 'Prickly Pear - Body Lotion',
    nameAr: 'التين الشوكي - لوشن الجسم',
    edaNotification: 'COSMTOL25117039',
    price: 389,
    oldPrice: '',
    discount: '',
    image: '/لوشن/SHA01366.jpg',
    images: [
      '/لوشن/SHA01366.jpg',
      '/لوشن/SHA01367.jpg',
      '/لوشن/SHA01368.jpg',
      '/لوشن/SHA01370.jpg',
      '/لوشن/SHA01372.jpg',
    ],
    category: 'skincare',
    subcategory: 'body',
    description:
      'A deeply moisturizing and nourishing body lotion suitable for all skin types. It delivers long-lasting hydration, enhances skin elasticity, strengthens the skin barrier and absorbs quickly without feeling greasy. Enriched with nourishing ingredients it leaves the skin soft, smooth and replenished throughout the day.',
    descriptionAr:
      'لوشن غني بالترطيب والتغذية يناسب جميع أنواع البشرة. يمنح ترطيبًا عميقًا وطويل الأمد، ويعزز مرونة البشرة، ويقوي حاجزها الواقي. يُمتص بسرعة دون أن يترك أي أثر دهني، وبفضل تركيبته الغنية بالمكونات المغذية، يترك البشرة ناعمة، ملساء، ومنتعشة طوال اليوم.',
    ingredients: [
      'زيت بذور التين الشوكي (Opuntia Ficus-Indica)',
      'سيراميد NP',
      'سيراميد AP',
      'سيراميد EOP',
      'حمض الهيالورونيك',
      'جلسرين',
      'بانثينول',
      'زيت اللوز الحلو (Prunus Amygdalus Dulcis)',
      'كابريليك/كابريك ترايجليسيرايد',
      'مستخلص الألوفيرا (Aloe Barbadensis)',
      'زبدة الشيا (Butyrospermum Parkii Butter)',
      'ألانتوين',
      'يوريا',
      'تري إيثانول أمين',
      'دايميثيكون',
      'كاربومير',
      'سيتيل ألكحول',
      'جليسريل ستيرات SE',
      'سيتيرييث 20',
      'فينوكسي إيثانول',
      'وماء نقي',
    ],
    ingredientsEn: [
      'OPUNTIA FICUS-INDICA (prickly pear) Seed Oil 2%',
      'Ceramide NP 1.5%',
      'Ceramide AP',
      'Ceramide EOP',
      'Hyaluronic acid 0.5%',
      'Sweet Almond Oil 3%',
      'Shea Butter 2%',
      'Urea 5%',
      'Glycerin',
      'Panthenol',
      'PRUNUS AMYGDALUS DULCIS (Sweet Almond) Oil',
      'Caprylic/Capric Triglyceride',
      'Aloe Barbadensis (aloe vera) Extract',
      'Butyrospermum Parkii Butter',
      'Allantoin',
      'Triethanolamine',
      'Dimethicone',
      'Carbomer',
      'Cetearyl Alcohol',
      'Glyceryl Stearate SE',
      'Ceteareth 20',
      'Phenoxyethanol',
      'Aqua',
    ],
    benefits: [
      'ملمس ناعم وسريع الامتصاص',
      'لمسة خفيفة وغير دهنية',
      'مناسب لجميع أنواع البشرة',
      'يمنح ترطيبًا طويل الأمد',
      'يعزز مرونة البشرة ويقوي حاجزها',
      'يمتص بسرعة دون أثر دهني',
    ],
    benefitsEn: [
      'Luxuriously smooth and fast-absorbing texture',
      'Lightweight, non-greasy feel',
      'Suitable for all skin types',
      'Provides long-lasting hydration',
      'Enhances skin elasticity and strengthens barrier',
      'Absorbs quickly without feeling greasy',
    ],
    usage:
      'Gently massage a generous amount onto your body after a shower or whenever your skin needs deep hydration and nourishment. For best results, use daily.',
    usageAr:
      'يُدلّك كمية مناسبة من اللوشن برفق على الجسم بعد الاستحمام، أو في أي وقت تحتاج فيه البشرة إلى ترطيب وتغذية عميقة. لأفضل النتائج، يُستخدم يوميًا.',
    texture:
      'Luxuriously smooth and fast-absorbing with a lightweight, non-greasy feel, leaving your skin soft, supple and refreshed.',
    textureAr:
      'ملمس ناعم وسريع الامتصاص، لمسة خفيفة وغير دهنية تمنح البشرة إحساسًا بالنعومة والانتعاش الفوري.',
    indications:
      'Suitable for all skin types, providing long-lasting hydration and care for healthy and radiant skin.',
    indicationsAr:
      'مناسب لجميع أنواع البشرة، يمنح ترطيبًا طويل الأمد وعناية متكاملة لبشرة صحية ومشرقة.',
    recommendations:
      'For external use only. Keep out of reach of children. Avoid direct contact with the eyes. In case of eye contact, rinse thoroughly with water.',
    recommendationsAr:
      'للاستخدام الخارجي فقط. يُحفظ بعيدًا عن متناول الأطفال. يُتجنب ملامسة العينين مباشرة. في حال ملامسة العين، تُغسل جيدًا بالماء.',
    storage: 'Keep at a temperature not exceeding 30 °C.',
    storageAr: 'يُحفظ في درجة حرارة لا تتجاوز 30 درجة مئوية.',
  },
}

export default function ProductDetail() {
  const params = useParams()
  const { addToCart } = useCart()
  const { language, content } = useLanguage()
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const [selectedImage, setSelectedImage] = useState(0)
  const [notification, setNotification] = useState({ isVisible: false, product: null, quantity: 1 })

  const id = params.id
  const product = products[id]

  // Get product metadata
  const metadata = product ? productMetadata[id] : null
  const productUrl = product ? `${siteMetadata.siteUrl}/product/${id}` : ''
  const productImageUrl = product ? `${siteMetadata.siteUrl}${product.image}` : ''

  // Generate breadcrumb schema
  const breadcrumbItems = product
    ? [
        { name: content[language].productDetail.breadcrumb.home, url: siteMetadata.siteUrl },
        {
          name: content[language].productDetail.breadcrumb.products,
          url: `${siteMetadata.siteUrl}/products`,
        },
        { name: language === 'ar' ? product.nameAr : product.name, url: productUrl },
      ]
    : []

  // Update document metadata dynamically
  useEffect(() => {
    if (!product) return
    if (metadata) {
      document.title = metadata.title[language]

      // Update meta description
      let metaDesc = document.querySelector('meta[name="description"]')
      if (!metaDesc) {
        metaDesc = document.createElement('meta')
        metaDesc.name = 'description'
        document.head.appendChild(metaDesc)
      }
      metaDesc.content = metadata.description[language]

      // Update meta keywords
      let metaKeywords = document.querySelector('meta[name="keywords"]')
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta')
        metaKeywords.name = 'keywords'
        document.head.appendChild(metaKeywords)
      }
      metaKeywords.content = metadata.keywords[language]

      // Update canonical
      let canonical = document.querySelector('link[rel="canonical"]')
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.rel = 'canonical'
        document.head.appendChild(canonical)
      }
      canonical.href = productUrl

      // Update OG tags
      const ogTags = [
        { property: 'og:title', content: metadata.title[language] },
        { property: 'og:description', content: metadata.description[language] },
        { property: 'og:url', content: productUrl },
        { property: 'og:image', content: productImageUrl },
        { property: 'og:type', content: 'product' },
        { property: 'product:price:amount', content: product.price.toString() },
        { property: 'product:price:currency', content: 'EGP' },
      ]

      ogTags.forEach(({ property, content }) => {
        let tag = document.querySelector(`meta[property="${property}"]`)
        if (!tag) {
          tag = document.createElement('meta')
          tag.setAttribute('property', property)
          document.head.appendChild(tag)
        }
        tag.content = content
      })

      // Add Product Schema
      let productSchema = document.getElementById('product-schema')
      if (!productSchema) {
        productSchema = document.createElement('script')
        productSchema.id = 'product-schema'
        productSchema.type = 'application/ld+json'
        document.head.appendChild(productSchema)
      }
      productSchema.textContent = JSON.stringify(generateProductSchema(id, language))

      // Add Breadcrumb Schema
      let breadcrumbSchema = document.getElementById('breadcrumb-schema')
      if (!breadcrumbSchema) {
        breadcrumbSchema = document.createElement('script')
        breadcrumbSchema.id = 'breadcrumb-schema'
        breadcrumbSchema.type = 'application/ld+json'
        document.head.appendChild(breadcrumbSchema)
      }
      breadcrumbSchema.textContent = JSON.stringify(generateBreadcrumbSchema(breadcrumbItems))
    }
  }, [id, language, metadata, product, productUrl, productImageUrl, content, breadcrumbItems])

  const handleAddToCart = () => {
    if (!product) return
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    setNotification({
      isVisible: true,
      product: product,
      quantity,
    })
  }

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
    )
  }

  return (
    <div className={styles.productDetail}>
      <div className="container">
        {/* Breadcrumb */}
        {/* <nav className={styles.breadcrumb} itemScope itemType="https://schema.org/BreadcrumbList">
          <span itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <Link href="/" itemProp="item">
              <span itemProp="name">{content[language].productDetail.breadcrumb.home}</span>
            </Link>
            <meta itemProp="position" content="1" />
          </span>{' '}
          /
          <span itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <Link href="/products" itemProp="item">
              <span itemProp="name">{content[language].productDetail.breadcrumb.products}</span>
            </Link>
            <meta itemProp="position" content="2" />
          </span>{' '}
          /
          <span itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <span itemProp="name">{language === 'ar' ? product.nameAr : product.name}</span>
            <meta itemProp="position" content="3" />
          </span>
        </nav> */}

        <Breadcrumb product={product} language={language} content={content} />

        <div className={styles.productLayout}>
          <ProductGallery
            images={product.images}
            selectedImage={selectedImage}
            setSelectedImage={setSelectedImage}
            productName={language === 'ar' ? product.nameAr : product.name}
            discount={product.discount}
          />

          <ProductInfo
            product={product}
            language={language}
            content={content}
            quantity={quantity}
            setQuantity={setQuantity}
            handleAddToCart={handleAddToCart}
          />
        </div>
        {/* Product Details Tabs */}
        <ProductTabs
          product={product}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          language={language}
          content={content}
        />

        {/* Related Products */}
        <RelatedProducts
          products={products}
          currentProductId={product.id}
          category={product.category}
          language={language}
          content={content}
        />
      </div>

      {/* Cart Notification */}
      <CartNotification
        isVisible={notification.isVisible}
        onClose={() => setNotification({ isVisible: false, product: null, quantity: 1 })}
        product={notification.product}
        quantity={notification.quantity}
      />
    </div>
  )
}
