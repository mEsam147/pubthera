"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en");

  const toggleLanguage = () => {
    const newLanguage = language === "en" ? "ar" : "en";
    setLanguage(newLanguage);

    // Update document direction and language
    document.documentElement.lang = newLanguage;
    document.documentElement.dir = newLanguage === "ar" ? "rtl" : "ltr";
  };

  // Set initial direction on component mount
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  const content = {
    en: {
      nav: {
        home: "Home",
        about: "About Us",
        contact: "Contact Us",
        blogs: "Blogs & Articles",
        products: "Products",
      },
      footer: {
        company: "Company",
        aboutUs: "About Us",
        blogs: "Blogs & Articles",
        benefits: "Prickly Pear Benefits",
        premiumCare: "Premium Care",
        contactUs: "Contact Us",
        ourMission: "Our Mission",
        products: "Products",
        antiAgingSerums: "Anti-Aging Serums",
        luxuryCleanser: "Luxury Cleansers",
        premiumMoisturizers: "Premium Moisturizers",
        viewAllProducts: "View All Products",
        resources: "Resources",
        skincareScience: "Skincare Science",
        beautyTips: "Beauty Tips",
        companyInfo: {
          tagline: {
            part1: "CaringFor",
            part2: "Public",
          },
          description:
            "Premium skincare featuring the world's most expensive oil - prickly pear oil. Specialized in luxury healthcare products, skincare, and nutrition. Our products are certified and registered with the Ministry of Health.",
          highlight: "🌵 World's Most Expensive Oil",
          subtitle: "From million seeds to one precious liter",
        },
        badges: {
          premiumQuality: "🏆 Premium Quality",
          ministryCertified: "✅ Ministry Certified",
          cashOnDelivery: "🚚 Cash on Delivery",
          worldsMostExpensive: "🌵 World's Most Expensive Oil",
        },
        copyright:
          "© 2024 PubThera. All rights reserved. | Cash on Delivery Available",
      },
      home: {
        hero: {
          badge: "Founded 2024 - Innovation & Science Based",
          title: "PubThera - Leading Healthcare & Skincare Innovation",
          subtitle:
            "Specialized in healthcare products, skincare, and nutrition. Our products are certified and registered with the Ministry of Health, combining scientific expertise with advanced technology.",
        },
        company: {
          overview:
            "PubThera was founded in 2024, specializing in healthcare products, skincare, and nutrition, based on innovation and scientific research. Our products are certified and registered with the Ministry of Health.",
          vision:
            "To be a leading company in pharmaceuticals, skincare, and nutrition, relying on science and innovation.",
          mission:
            "Combining scientific expertise and advanced technology to produce high-quality products that comply with standards and support healthy lifestyles.",
          coreValues: [
            "Innovation",
            "Quality",
            "Integrity",
            "Science-Based",
            "Customer-Centric",
            "Excellence",
          ],
        },
        sections: {
          healthcare: {
            title: "Healthcare",
            content: [
              "Nutritional supplements for men and women",
              "Innovative ingredients",
              "Tested & approved",
              "Goal: Better quality of life",
            ],
          },
          skincare: {
            title: "Skin Care",
            content: [
              "Science & Innovation",
              "Products from specialized laboratories",
              "Natural ingredients like Prickly Pear Seed Oil",
              "Cold Compression technology to preserve benefits",
              "Rare and valuable product",
            ],
          },
        },
        intro: {
          title: "The Science Behind Prickly Pear Oil",
          description:
            "Extracted from the seeds of the Opuntia cactus, prickly pear oil is one of the world's most expensive and effective skincare ingredients. Rich in vitamin E, essential fatty acids, and antioxidants, it provides unparalleled anti-aging and regenerative benefits.",
        },
        buttons: {
          exploreProducts: "Explore Products",
          learnMore: "Learn More",
          learnMoreAboutUs: "Learn More About Us",
          comingSoon: "Coming Soon",
        },
        labels: {
          bestSeller: "Best Seller",
          aboutPubThera: "About PubThera",
          ourVision: "Our Vision",
          ourMission: "Our Mission",
          ourCoreValues: "Our Core Values",
          keyIngredients: "Key Ingredients",
          ourProductCategories: "Our Product Categories",
        },
        products: {
          cleanser: {
            benefits: [
              "Contains world's most expensive prickly pear oil",
              "Rich in antioxidants and vitamin E",
              "Anti-aging and healing properties",
              "Suitable for all skin types",
              "Premium natural ingredients",
            ],
            priceHighlight: "Premium Formula - Limited Edition",
          },
          serum: {
            title: "PRICKLY PEAR OIL ANTI-AGING SERUM",
            description:
              "Our concentrated serum features pure prickly pear oil - one of nature's most expensive and effective anti-aging ingredients. Each drop contains powerful compounds that regenerate skin cells and restore youthful radiance.",
            benefits: [
              "100% pure prickly pear oil concentrate",
              "Reduces fine lines and wrinkles",
              "Promotes skin regeneration",
              "World's most expensive and precious formula",
              "Clinically proven results",
            ],
            priceHighlight: "Premium luxury formula",
          },
          moisturizer: {
            title: "PRICKLY PEAR OIL LUXURY MOISTURIZER",
            description:
              "Indulge in the ultimate skincare luxury with our premium moisturizer. Infused with rare prickly pear oil, this formula provides deep hydration while delivering powerful anti-aging benefits that transform your skin.",
            benefits: [
              "Enriched with premium prickly pear oil",
              "24-hour deep hydration",
              "Firms and tightens skin",
              "Reduces signs of aging",
              "Luxury skincare experience",
            ],
            priceHighlight: "Exclusive Premium Collection",
          },
        },
        ingredients: {
          pricklyPearOil: {
            title: "Prickly Pear Oil",
            rarity: "1 liter = 1 million seeds",
            benefits: [
              "Deep moisturization",
              "Skin regeneration",
              "Rich in vitamins and antioxidants",
            ],
          },
          ceramides: {
            title: "Ceramides",
            benefits: [
              "Strengthen skin's natural barrier",
              "Prevent moisture loss",
              "Improve appearance and smoothness",
            ],
          },
        },
        favorites: {
          title: "Our Premium Collection",
        },
      },
      about: {
        hero: {
          title: "About PubThera",
          subtitle: "Discover our story and commitment to premium skincare",
        },
        overview: {
          title: "Company Overview",
          stats: {
            founded: "Founded",
            certified: "Ministry Certified",
            allProducts: "All Products",
            scienceBased: "Science-Based",
            innovation: "Innovation",
          },
        },
        visionMission: {
          vision: {
            title: "Our Vision",
          },
          mission: {
            title: "Our Mission",
          },
        },
        coreValues: {
          title: "Our Core Values",
        },
        categories: {
          title: "Our Product Categories",
        },
        keyIngredients: {
          title: "Key Ingredients",
        },
        story: {
          title: "Our Story",
          description1:
            "PubThera was born from a partnership with Mustafa, driven by a shared vision to bring the world's most precious skincare ingredient to discerning customers who appreciate true luxury and effectiveness.",
          description2:
            "Our journey began with the discovery of prickly pear oil - a rare and extraordinary ingredient that represents the pinnacle of luxury skincare. This isn't just expensive; it's a testament to its incredible rarity and unmatched benefits for skin health.",
        },
        oilSection: {
          title: "The Power of Prickly Pear Oil",
          benefits: {
            rare: {
              title: "World's Most Expensive Oil",
              description:
                "Extracted from the seeds of the prickly pear cactus, this oil is one of the world's most expensive and rare skincare ingredients.",
            },
            value: {
              title: "Exceptional Value",
              description:
                "This oil represents the pinnacle of luxury skincare ingredients with unmatched rarity and effectiveness.",
            },
            proven: {
              title: "Proven Benefits",
              description:
                "Rich in vitamin E, antioxidants, and essential fatty acids that regenerate and protect skin.",
            },
            scientific: {
              title: "Scientific Excellence",
              description:
                "Clinically proven anti-aging properties with remarkable healing and moisturizing capabilities.",
            },
          },
        },
        products: {
          title: "Our Premium Collection",
          cleanser: {
            title: "Prickly Pear Oil Gentle Cleanser",
            description:
              "Luxurious cleansing with the power of rare prickly pear oil",
          },
          serum: {
            title: "Anti-Aging Serum",
            description:
              "Concentrated prickly pear oil for maximum anti-aging benefits",
          },
          moisturizer: {
            title: "Luxury Moisturizer",
            description:
              "Ultimate hydration with premium prickly pear oil infusion",
          },
        },
        values: {
          title: "Our Values",
          quality: {
            title: "Premium Quality",
            description:
              "We use only the finest, most rare ingredients to create exceptional skincare products.",
          },
          excellence: {
            title: "Natural Excellence",
            description:
              "Harnessing the power of nature's most precious oils for unmatched skin benefits.",
          },
          care: {
            title: "Customer Care",
            description:
              "Providing convenient cash-on-delivery service and exceptional customer support.",
          },
          innovation: {
            title: "Innovation",
            description:
              "Continuously researching and developing new ways to deliver premium skincare solutions.",
          },
        },
      },
      products: {
        hero: {
          title: "Premium Products",
          subtitle:
            "Discover our exclusive collection of prickly pear oil skincare",
          badge: "🌵 World's Most Expensive Oil",
        },
        filters: {
          all: "All Products",
          cleansers: "Cleansers",
          serums: "Serums",
          moisturizers: "Moisturizers",
        },
        collection: {
          title: "Our Premium Collection",
          orderButton: "Order Now - Cash on Delivery",
          cleanser: {
            badge: "Best Seller",
            title: "Prickly Pear Oil Gentle Cleanser",
            description:
              "Luxurious cleansing with the power of rare prickly pear oil. Gently removes impurities while nourishing your skin.",
            price: "Premium Formula",
            features: {
              oil: "World's most expensive prickly pear oil",
              gentle: "Gentle on all skin types",
              deep: "Deep cleansing formula",
            },
          },
          serum: {
            badge: "Premium",
            title: "Anti-Aging Serum",
            description:
              "Concentrated prickly pear oil serum for maximum anti-aging benefits. Reduces fine lines and promotes skin regeneration.",
            price: "Luxury Treatment",
            features: {
              concentration: "High concentration formula",
              antiAging: "Anti-aging properties",
              regeneration: "Skin regeneration",
            },
          },
          moisturizer: {
            badge: "Luxury",
            title: "Luxury Moisturizer",
            description:
              "Ultimate hydration with premium prickly pear oil infusion. Locks in moisture for 24-hour skin protection.",
            price: "Ultimate Care",
            features: {
              hydration: "24-hour hydration",
              infusion: "Premium oil infusion",
              protection: "Skin barrier protection",
            },
          },
        },
        benefits: {
          title: "Why Choose Prickly Pear Oil?",
        },
      },
      products: {
        hero: {
          title: "Our Premium Products",
          subtitle:
            "Discover our exclusive collection of luxury skincare products",
          badge: "Premium Natural Skincare",
        },
        collection: {
          title: "Our Product Collection",
        },
        filters: {
          all: "All Products",
          healthcare: "Healthcare",
          skincare: "Skin Care",
          facial: "Facial Moisturizers",
          body: "Body Moisturizers",
        },
        products: {
          cleanser: {
            name: "Prickly Pear Oil Gentle Cleanser",
            description:
              "A gentle yet effective cleanser that removes impurities while nourishing your skin with precious prickly pear oil.",
            benefits: [
              "Deep yet gentle cleansing",
              "Maintains skin moisture",
              "Suitable for sensitive skin",
              "Does not cause dryness",
            ],
            price: "Premium Care",
            addToCart: "Add to Cart - 299 EGP",
            moreDetails: "More Details",
          },
          serum: {
            name: "Prickly Pear Oil Anti-Aging Serum",
            description:
              "This world's most expensive oil serum delivers deep moisturization, promotes skin regeneration, and provides rich vitamins for youthful skin.",
            benefits: [
              "World's most expensive prickly pear oil concentrate",
              "Premium luxury oil",
              "One of the world's most expensive oils",
              "Clinically proven anti-aging results",
            ],
            price: "Ultra-Premium",
            addToCart: "Add to Cart - 599 EGP",
            moreDetails: "More Details",
          },
          moisturizer: {
            name: "Prickly Pear Oil Luxury Moisturizer",
            description:
              "Indulge in ultimate skincare luxury. This premium moisturizer delivers deep hydration while providing powerful anti-aging benefits.",
            benefits: [
              "Enriched with premium prickly pear oil",
              "24-hour deep hydration",
              "Firms and tightens skin",
              "Luxury skincare experience",
            ],
            price: "Luxury Collection",
            addToCart: "Add to Cart - 399 EGP",
            moreDetails: "More Details",
          },
        },
        badges: {
          new: "New",
          bestSeller: "Best Seller",
          exclusive: "Exclusive",
          cod: "Cash on Delivery",
        },
        categories: {
          healthcare: {
            title: "Healthcare",
            subtitle: "Supplements",
            description:
              "High-quality nutritional supplements designed to support overall health and wellness. Our supplements are formulated with innovative ingredients, thoroughly tested, and approved by health authorities.",
            items: [
              "Nutritional supplements for men",
              "Nutritional supplements for women",
              "Innovative ingredients",
              "Tested & approved by Ministry of Health",
            ],
          },
          skincare: {
            title: "Skin Care",
            facial: {
              title: "Facial Moisturizers",
              description:
                "Premium facial moisturizers containing rare prickly pear oil and ceramides. Specially designed for facial skin with advanced absorption technology.",
              items: [
                "Anti-aging creams",
                "Daily facial moisturizers",
                "Night repair creams",
                "Prickly pear oil enhanced formulas",
              ],
            },
            body: {
              title: "Body Moisturizers",
              description:
                "Luxury body moisturizers with natural ingredients and cold-press technology. Designed for comprehensive hydration and body skin renewal.",
              items: [
                "Full body moisturizing lotion",
                "Intensive body repair creams",
                "Natural ingredient formulas",
                "Cold-press technology",
              ],
            },
          },
        },
        ingredients: {
          pricklyPear: {
            title: "🌵 Prickly Pear Oil",
            badge: "World's Most Expensive Oil",
            description:
              "From one million seeds we produce only one liter of this precious golden oil. It is considered one of the rarest and most valuable natural oils in the world.",
            benefits: [
              "Deep and intensive skin moisturization",
              "Nourishes skin with essential vitamins",
              "Natural skin cell regeneration",
              "Rich in powerful antioxidants",
              "Fights signs of aging",
            ],
          },
          ceramides: {
            title: "💎 Ceramides",
            badge: "Natural Protection",
            description:
              "Essential lipid compounds that maintain the skin's natural barrier and ensure optimal hydration.",
            benefits: [
              "Strengthens skin's natural barrier",
              "Prevents natural moisture loss",
              "Improves skin smoothness and elasticity",
              "Protection from external factors",
              "Soothes sensitive skin",
            ],
          },
        },
      },
      cart: {
        title: "Shopping Cart",
        emptyCart: "Your cart is empty",
        emptyCartMessage: "Add some products to get started!",
        continueShopping: "Continue Shopping",
        quantity: "Quantity",
        price: "Price",
        total: "Total",
        remove: "Remove",
        checkout: "Checkout",
        orderSummary: "Order Summary",
        subtotal: "Subtotal",
        shipping: "Shipping",
        freeShipping: "Free",
        grandTotal: "Grand Total",
        proceedToCheckout: "Proceed to Checkout",
        clearCart: "Clear Cart",
        codAvailable: "💰 Cash on Delivery Available",
        codPayment: "💰 Cash on Delivery",
        form: {
          title: "Delivery Information",
          name: "Full Name",
          phone: "Phone Number",
          address: "Detailed Address",
          city: "City",
          notes: "Additional Notes",
          namePlaceholder: "Enter your full name",
          phonePlaceholder: "Enter your phone number",
          addressPlaceholder: "Enter your detailed address",
          notesPlaceholder: "Any special instructions...",
          selectCity: "Select City",
          cities: {
            cairo: "Cairo",
            giza: "Giza",
            alexandria: "Alexandria",
            other: "Other",
          },
          submitOrder: "Confirm Order",
          cancel: "Back to Cart",
        },
        orderForm: {
          title: "Order Information",
          name: "Full Name",
          phone: "Phone Number",
          address: "Address",
          city: "City",
          notes: "Order Notes (Optional)",
          submitOrder: "Submit Order",
          cancel: "Cancel",
        },
        messages: {
          orderSuccess:
            "Your order has been submitted successfully! We will contact you soon to confirm your order.",
          fillAllFields: "Please fill in all required fields.",
        },
      },
      productDetail: {
        notFound: "Product Not Found",
        notFoundMessage: "Sorry, the requested product is not available.",
        backToProducts: "Back to Products",
        breadcrumb: {
          home: "Home",
          products: "Products",
        },
        quantity: "Quantity",
        addToCart: "Add to Cart",
        keyFeatures: "Key Features",
        tabs: {
          description: "Detailed Description",
          ingredients: "Ingredients",
          usage: "How to Use",
        },
        relatedProducts: "Related Products",
        viewDetails: "View Details",
        badges: {
          skincare: "🧴 Skincare",
          healthcare: "🏥 Healthcare",
          cod: "💰 Cash on Delivery",
        },
      },
      contact: {
        hero: {
          title: "Contact Us",
          subtitle: "Get in touch with our skincare experts",
        },
        methods: {
          phone: "Phone",
          email: "Email",
          whatsapp: "WhatsApp",
          address: "Address",
          chatNow: "Chat Now",
          callNow: "Call Now",
          sendEmail: "Send Email",
        },
        form: {
          title: "Send us a Message",
          description:
            "Have questions about our premium prickly pear oil products? We're here to help!",
          namePlaceholder: "Your Name",
          emailPlaceholder: "Your Email",
          subjectPlaceholder: "Subject",
          messagePlaceholder: "Your Message",
          sendButton: "Send Message",
        },
        info: {
          getInTouch: "Get in Touch",
          businessHours: "Business Hours",
          businessHoursText:
            "Sunday - Thursday: 9:00 AM - 8:00 PM\nFriday - Saturday: 10:00 AM - 6:00 PM",
          responseTime: "Response Time",
          responseTimeText:
            "WhatsApp: Instant\nEmail: Within 24 hours\nPhone: Immediate",
          paymentOptions: "Payment Options",
          paymentOptionsText:
            "💰 Cash on Delivery\n📱 Mobile Payment\n🏦 Bank Transfer",
          shippingAreas: "Shipping Areas",
          shippingAreasText:
            "🚚 Cairo & Giza: Same Day\n📦 Alexandria: Next Day\n🌍 All Egypt: 2-3 Days",
        },
        faq: {
          title: "Frequently Asked Questions",
          questions: {
            order: {
              question: "How do I place an order?",
              answer:
                "Simply contact us via WhatsApp, phone, or email with your product selection. We'll confirm your order and arrange cash-on-delivery.",
            },
            special: {
              question: "What makes prickly pear oil so special?",
              answer:
                "Prickly pear oil is one of the world's most expensive skincare ingredients. It's incredibly rare and packed with anti-aging properties.",
            },
            cod: {
              question: "Do you offer cash on delivery?",
              answer:
                "Yes! We offer convenient cash-on-delivery service throughout Egypt. Pay when you receive your premium products.",
            },
            shipping: {
              question: "How long does shipping take?",
              answer:
                "Cairo & Giza: Same day delivery. Alexandria: Next day. Other governorates: 2-3 business days.",
            },
            returns: {
              question: "Can I return products?",
              answer:
                "We offer a 14-day return policy for unopened products. Contact us immediately if you have any concerns.",
            },
            sensitive: {
              question: "Are your products suitable for sensitive skin?",
              answer:
                "Our prickly pear oil products are gentle and suitable for all skin types, including sensitive skin. However, we recommend patch testing first.",
            },
          },
        },
      },
      blogs: {
        hero: {
          title: "Blogs & Articles",
          subtitle: "Learn about prickly pear oil and skincare science",
        },
        featured: {
          title: "Featured Article",
          readMore: "Read More",
          articleTitle:
            "The Science Behind Prickly Pear Oil: World's Most Expensive Skincare Ingredient",
          articleExcerpt:
            "Discover why prickly pear oil is considered one of the world's most precious skincare ingredients. From its rare extraction process to its incredible anti-aging properties, learn what makes this oil so valuable.",
          author: "By PubThera Team",
          readTime: "5 min read",
          date: "December 2024",
        },
        articles: {
          title: "Latest Articles",
          categories: {
            science: "Skincare Science",
            tips: "Beauty Tips",
            research: "Research",
            natural: "Natural Beauty",
            guide: "Skin Care Guide",
            spotlight: "Ingredient Spotlight",
            expert: "Expert Tips",
          },
          posts: {
            antiAging: {
              title: "10 Amazing Anti-Aging Benefits of Prickly Pear Oil",
              excerpt:
                "Explore the scientifically proven benefits of prickly pear oil for mature skin, including its ability to reduce wrinkles and improve skin elasticity.",
              readTime: "3 min read",
              date: "Nov 2024",
            },
            routine: {
              title:
                "How to Build the Perfect Prickly Pear Oil Skincare Routine",
              excerpt:
                "Learn how to incorporate our premium prickly pear oil products into your daily skincare routine for maximum benefits and glowing skin.",
              readTime: "4 min read",
              date: "Nov 2024",
            },
            extraction: {
              title: "The Rare Extraction Process: From Cactus to Premium Oil",
              excerpt:
                "Discover the meticulous process behind extracting prickly pear oil and why it takes thousands of seeds to produce just one liter of this precious ingredient.",
              readTime: "6 min read",
              date: "Oct 2024",
            },
            natural: {
              title:
                "Why Natural Ingredients Matter: The Prickly Pear Advantage",
              excerpt:
                "Discover why choosing natural, premium ingredients like prickly pear oil is better for your skin and the environment.",
              readTime: "5 min read",
              date: "Oct 2024",
            },
            skinTypes: {
              title:
                "Prickly Pear Oil for Different Skin Types: A Complete Guide",
              excerpt:
                "Whether you have dry, oily, sensitive, or combination skin, learn how prickly pear oil can benefit your specific skin type.",
              readTime: "6 min read",
              date: "Sep 2024",
            },
            journey: {
              title: "From Desert to Skincare: The Journey of Prickly Pear Oil",
              excerpt:
                "Follow the fascinating journey of prickly pear oil from the harsh desert environment to your premium skincare routine.",
              readTime: "4 min read",
              date: "Sep 2024",
            },
            expert: {
              title: "Dermatologist-Approved Tips for Using Prickly Pear Oil",
              excerpt:
                "Get professional advice from dermatologists on how to maximize the benefits of prickly pear oil in your skincare routine.",
              readTime: "5 min read",
              date: "Sep 2024",
            },
          },
          readMore: "Read More",
        },
        newsletter: {
          title: "Stay Updated with PubThera",
          description:
            "Subscribe to our newsletter for the latest healthcare and skincare tips, product updates, and exclusive offers on our certified products.",
          placeholder: "Enter your email address",
          subscribe: "Subscribe",
          benefits: [
            "🏥 Get exclusive access to healthcare and skincare articles",
            "💎 Be the first to know about new certified products",
            "📱 Receive health and beauty tips directly to your inbox",
          ],
        },
      },
    },
    ar: {
      nav: {
        home: "الرئيسية",
        about: "من نحن",
        contact: "اتصل بنا",
        blogs: "المقالات والمدونات",
        products: "المنتجات",
      },
      footer: {
        company: "الشركة",
        aboutUs: "من نحن",
        blogs: "المقالات والمدونات",
        benefits: "فوائد التين الشوكي",
        premiumCare: "العناية المتميزة",
        contactUs: "اتصل بنا",
        ourMission: "رسالتنا",
        products: "المنتجات",
        antiAgingSerums: "سيروم مكافحة الشيخوخة",
        luxuryCleanser: "منظفات فاخرة",
        premiumMoisturizers: "مرطبات متميزة",
        viewAllProducts: "عرض جميع المنتجات",
        resources: "الموارد",
        skincareScience: "علوم العناية بالبشرة",
        beautyTips: "نصائح الجمال",
        companyInfo: {
          tagline: {
            part1: "نهتم",
            part2: "بالجمهور",
          },
          description:
            "منتجات عناية فاخرة تحتوي على أغلى زيت في العالم - زيت التين الشوكي. متخصصون في منتجات الرعاية الصحية الفاخرة والعناية بالبشرة والتغذية. منتجاتنا معتمدة ومسجلة بوزارة الصحة.",
          highlight: "🌵 أغلى زيت في العالم",
          subtitle: "من مليون بذرة إلى لتر واحد ثمين",
        },
        badges: {
          premiumQuality: "🏆 جودة متميزة",
          ministryCertified: "✅ معتمد من وزارة الصحة",
          cashOnDelivery: "🚚 الدفع عند الاستلام",
          worldsMostExpensive: "🌵 أغلى زيت في العالم",
        },
        copyright:
          "© 2024 ببثيرا. جميع الحقوق محفوظة. | الدفع عند الاستلام متاح",
      },
      home: {
        hero: {
          badge: "تأسست 2024 - قائمة على الابتكار والعلم",
          title: "ببثيرا - رائدة في ابتكارات الرعاية الصحية والعناية بالبشرة",
          subtitle:
            "متخصصة في منتجات الرعاية الصحية والعناية بالبشرة والتغذية. منتجاتنا معتمدة ومسجلة بوزارة الصحة، تجمع بين الخبرة العلمية والتكنولوجيا المتقدمة.",
        },
        company: {
          overview:
            "شركة PubThera تأسست عام 2024، متخصصة في منتجات الرعاية الصحية والعناية بالبشرة والتغذية، قائمة على الابتكار والبحث العلمي، منتجاتها معتمدة ومسجلة بوزارة الصحة.",
          vision:
            "أن تكون شركة رائدة في مجال الأدوية، العناية بالبشرة، والتغذية، بالاعتماد على العلم والابتكار.",
          mission:
            "الجمع بين الخبرة العلمية والتكنولوجيا المتقدمة لإنتاج منتجات عالية الجودة، متوافقة مع المعايير، وتدعم أنماط حياة صحية.",
          coreValues: [
            "الابتكار",
            "الجودة",
            "النزاهة",
            "قائم على العلم",
            "محوره العميل",
            "التميز",
          ],
        },
        sections: {
          healthcare: {
            title: "الرعاية الصحية",
            content: [
              "مكملات غذائية للرجال والنساء",
              "مكونات مبتكرة",
              "مختبرة ومعتمدة",
              "الهدف: جودة حياة أفضل",
            ],
          },
          skincare: {
            title: "العناية بالبشرة",
            content: [
              "العلم والابتكار",
              "منتجات من مختبرات متخصصة",
              "مكونات طبيعية مثل زيت بذور التين الشوكي",
              "تقنية الضغط البارد للحفاظ على الفوائد",
              "منتج نادر وقيم",
            ],
          },
        },
        intro: {
          title: "العلم وراء زيت التين الشوكي",
          description:
            "مستخرج من بذور صبار الأوبونتيا، زيت التين الشوكي هو واحد من أغلى وأكثر مكونات العناية بالبشرة فعالية في العالم. غني بفيتامين E والأحماض الدهنية الأساسية ومضادات الأكسدة، يوفر فوائد مكافحة الشيخوخة والتجديد التي لا مثيل لها.",
        },
        buttons: {
          exploreProducts: "استكشف المنتجات",
          learnMore: "تعرف أكثر",
          learnMoreAboutUs: "تعرف أكثر عنا",
        },
        labels: {
          bestSeller: "الأكثر مبيعاً",
          aboutPubThera: "عن ببثيرا",
          ourVision: "رؤيتنا",
          ourMission: "مهمتنا",
          ourCoreValues: "قيمنا الأساسية",
          keyIngredients: "المكونات الأساسية",
          ourProductCategories: "فئات منتجاتنا",
        },
        products: {
          cleanser: {
            benefits: [
              "يحتوي على أغلى زيت تين شوكي في العالم",
              "غني بمضادات الأكسدة وفيتامين E",
              "خصائص مكافحة الشيخوخة والشفاء",
              "مناسب لجميع أنواع البشرة",
              "مكونات طبيعية متميزة",
            ],
            priceHighlight: "تركيبة متميزة - إصدار محدود",
          },
          serum: {
            title: "سيروم زيت التين الشوكي المضاد للشيخوخة",
            description:
              "سيرومنا المركز يحتوي على زيت التين الشوكي النقي - واحد من أغلى وأكثر مكونات مكافحة الشيخوخة فعالية في الطبيعة. كل قطرة تحتوي على مركبات قوية تجدد خلايا البشرة وتستعيد الإشراق الشبابي.",
            benefits: [
              "مركز زيت التين الشوكي النقي",
              "يقلل الخطوط الدقيقة والتجاعيد",
              "يعزز تجديد البشرة",
              "أغلى وأثمن تركيبة في العالم",
              "نتائج مثبتة سريرياً",
            ],
            priceHighlight: "تركيبة فاخرة متميزة",
          },
          moisturizer: {
            title: "مرطب زيت التين الشوكي الفاخر",
            description:
              "انغمس في الرفاهية المطلقة للعناية بالبشرة مع مرطبنا المتميز. مُعزز بزيت التين الشوكي النادر، توفر هذه التركيبة ترطيباً عميقاً مع تقديم فوائد قوية مضادة للشيخوخة تحول بشرتك.",
            benefits: [
              "مُعزز بزيت التين الشوكي المتميز",
              "ترطيب عميق لمدة 24 ساعة",
              "يشد ويقوي البشرة",
              "يقلل علامات الشيخوخة",
              "تجربة عناية فاخرة بالبشرة",
            ],
            priceHighlight: "مجموعة متميزة حصرية",
          },
        },
        ingredients: {
          pricklyPearOil: {
            title: "زيت التين الشوكي",
            rarity: "لتر واحد = مليون بذرة",
            benefits: [
              "ترطيب عميق",
              "تجديد البشرة",
              "غني بالفيتامينات ومضادات الأكسدة",
            ],
          },
          ceramides: {
            title: "السيراميد",
            benefits: [
              "تقوية الحاجز الطبيعي للبشرة",
              "منع فقدان الرطوبة",
              "تحسين المظهر والنعومة",
            ],
          },
        },
        favorites: {
          title: "مجموعتنا المتميزة",
        },
      },
      about: {
        hero: {
          title: "عن ببثيرا",
          subtitle: "اكتشف قصتنا والتزامنا بالعناية المتميزة بالبشرة",
        },
        overview: {
          title: "نظرة عامة على الشركة",
          stats: {
            founded: "تأسست",
            certified: "معتمدة من الوزارة",
            allProducts: "جميع المنتجات",
            scienceBased: "قائمة على العلم",
            innovation: "الابتكار",
          },
        },
        visionMission: {
          vision: {
            title: "رؤيتنا",
          },
          mission: {
            title: "مهمتنا",
          },
        },
        coreValues: {
          title: "قيمنا الأساسية",
        },
        categories: {
          title: "فئات منتجاتنا",
        },
        keyIngredients: {
          title: "المكونات الأساسية",
        },
        story: {
          title: "قصتنا",
          description1:
            "وُلدت ببثيرا من شراكة مع مصطفى، مدفوعة برؤية مشتركة لجلب أثمن مكونات العناية بالبشرة في العالم للعملاء المميزين الذين يقدرون الرفاهية الحقيقية والفعالية.",
          description2:
            "بدأت رحلتنا باكتشاف زيت التين الشوكي - مكون نادر واستثنائي يمثل قمة الرفاهية في العناية بالبشرة. هذا ليس مجرد غلاء؛ إنه شهادة على ندرته المذهلة وفوائده التي لا مثيل لها لصحة البشرة.",
        },
        oilSection: {
          title: "قوة زيت التين الشوكي",
          benefits: {
            rare: {
              title: "مكون فائق الندرة",
              description:
                "مستخرج من بذور صبار التين الشوكي، هذا الزيت هو واحد من أغلى وأندر مكونات العناية بالبشرة في العالم.",
            },
            value: {
              title: "قيمة استثنائية",
              description:
                "يمثل هذا الزيت قمة مكونات العناية الفاخرة بالبشرة بندرته وفعاليته التي لا مثيل لها.",
            },
            proven: {
              title: "فوائد مثبتة",
              description:
                "غني بفيتامين E ومضادات الأكسدة والأحماض الدهنية الأساسية التي تجدد وتحمي البشرة.",
            },
            scientific: {
              title: "تميز علمي",
              description:
                "خصائص مكافحة الشيخوخة مثبتة سريرياً مع قدرات شفاء وترطيب رائعة.",
            },
          },
        },
        products: {
          title: "مجموعتنا المتميزة",
          cleanser: {
            title: "منظف زيت التين الشوكي اللطيف",
            description: "تنظيف فاخر بقوة زيت التين الشوكي النادر",
          },
          serum: {
            title: "سيروم مكافحة الشيخوخة",
            description: "زيت التين الشوكي المركز لأقصى فوائد مكافحة الشيخوخة",
          },
          moisturizer: {
            title: "مرطب فاخر",
            description: "ترطيب مثالي مع تركيبة زيت التين الشوكي المتميزة",
          },
        },
        values: {
          title: "قيمنا",
          quality: {
            title: "الجودة المتميزة",
            description:
              "نستخدم فقط أجود وأندر المكونات لإنتاج منتجات عناية استثنائية بالبشرة.",
          },
          excellence: {
            title: "التميز الطبيعي",
            description:
              "تسخير قوة أثمن زيوت الطبيعة لفوائد لا مثيل لها للبشرة.",
          },
          care: {
            title: "العناية بالعملاء",
            description:
              "توفير خدمة الدفع عند الاستلام المريحة ودعم عملاء استثنائي.",
          },
          innovation: {
            title: "الابتكار",
            description:
              "البحث والتطوير المستمر لطرق جديدة لتقديم حلول عناية متميزة بالبشرة.",
          },
        },
      },
      products: {
        hero: {
          title: "المنتجات المتميزة",
          subtitle:
            "اكتشف مجموعتنا الحصرية من منتجات العناية بزيت التين الشوكي",
          badge: "🌵 أغلى زيت في العالم",
        },
        filters: {
          all: "جميع المنتجات",
          cleansers: "المنظفات",
          serums: "السيروم",
          moisturizers: "المرطبات",
        },
        collection: {
          title: "مجموعتنا المتميزة",
          orderButton: "اطلب الآن - الدفع عند الاستلام",
          cleanser: {
            badge: "الأكثر مبيعاً",
            title: "منظف زيت التين الشوكي اللطيف",
            description:
              "تنظيف فاخر بقوة زيت التين الشوكي النادر. ينظف الشوائب بلطف مع تغذية البشرة.",
            price: "تركيبة متميزة",
            features: {
              oil: "أغلى زيت تين شوكي في العالم",
              gentle: "لطيف على جميع أنواع البشرة",
              deep: "تركيبة تنظيف عميق",
            },
          },
          serum: {
            badge: "متميز",
            title: "سيروم مكافحة الشيخوخة",
            description:
              "سيروم زيت التين الشوكي المركز لأقصى فوائد مكافحة الشيخوخة. يقلل الخطوط الدقيقة ويعزز تجديد البشرة.",
            price: "علاج فاخر",
            features: {
              concentration: "تركيبة عالية التركيز",
              antiAging: "خصائص مكافحة الشيخوخة",
              regeneration: "تجديد البشرة",
            },
          },
          moisturizer: {
            badge: "فاخر",
            title: "مرطب فاخر",
            description:
              "ترطيب مثالي مع تركيبة زيت التين الشوكي المتميزة. يحبس الرطوبة لحماية البشرة لمدة 24 ساعة.",
            price: "عناية مثالية",
            features: {
              hydration: "ترطيب لمدة 24 ساعة",
              infusion: "تركيبة زيت متميزة",
              protection: "حماية حاجز البشرة",
            },
          },
        },
        benefits: {
          title: "لماذا تختار زيت التين الشوكي؟",
        },
      },
      products: {
        hero: {
          title: "منتجاتنا المتميزة",
          subtitle: "اكتشف مجموعتنا الحصرية من منتجات العناية الفاخرة بالبشرة",
          badge: "عناية طبيعية متميزة",
        },
        collection: {
          title: "مجموعة منتجاتنا",
        },
        filters: {
          all: "جميع المنتجات",
          healthcare: "الرعاية الصحية",
          skincare: "العناية بالبشرة",
          facial: "مرطبات الوجه",
          body: "مرطبات الجسم",
        },
        products: {
          cleanser: {
            name: "منظف زيت التين الشوكي اللطيف",
            description:
              "منظف لطيف وفعال يزيل الشوائب مع تغذية بشرتك بزيت التين الشوكي الثمين.",
            benefits: [
              "تنظيف عميق ولطيف",
              "يحافظ على رطوبة البشرة",
              "مناسب للبشرة الحساسة",
              "لا يسبب جفاف البشرة",
            ],
            price: "عناية متميزة",
            addToCart: "إضافة للسلة - 299 ج",
            moreDetails: "تفاصيل أكثر",
          },
          serum: {
            name: "سيروم زيت التين الشوكي المضاد للشيخوخة",
            description:
              "سيروم أغلى زيت في العالم يوفر ترطيباً عميقاً ويعزز تجديد البشرة ويقدم فيتامينات غنية للبشرة الشابة.",
            benefits: [
              "مركز زيت التين الشوكي الأغلى في العالم",
              "زيت فاخر متميز",
              "واحد من أغلى الزيوت في العالم",
              "نتائج مضادة للشيخوخة مثبتة سريرياً",
            ],
            price: "فائق التميز",
            addToCart: "إضافة للسلة - 599 ج",
            moreDetails: "تفاصيل أكثر",
          },
          moisturizer: {
            name: "مرطب زيت التين الشوكي الفاخر",
            description:
              "انغمس في الرفاهية المطلقة للعناية بالبشرة. هذا المرطب المتميز يوفر ترطيباً عميقاً مع فوائد قوية مضادة للشيخوخة.",
            benefits: [
              "مُعزز بزيت التين الشوكي المتميز",
              "ترطيب عميق لمدة 24 ساعة",
              "يشد ويقوي البشرة",
              "تجربة عناية فاخرة بالبشرة",
            ],
            price: "مجموعة فاخرة",
            addToCart: "إضافة للسلة - 399 ج",
            moreDetails: "تفاصيل أكثر",
          },
        },
        badges: {
          new: "جديد",
          bestSeller: "الأكثر مبيعاً",
          exclusive: "حصري",
          cod: "الدفع عند الاستلام",
        },
        categories: {
          healthcare: {
            title: "الرعاية الصحية",
            subtitle: "المكملات الغذائية",
            description:
              "مكملات غذائية عالية الجودة مصممة لدعم الصحة العامة والعافية. مكملاتنا مُصاغة بمكونات مبتكرة، مختبرة بدقة، ومعتمدة من السلطات الصحية.",
            items: [
              "مكملات غذائية للرجال",
              "مكملات غذائية للنساء",
              "مكونات مبتكرة",
              "مختبرة ومعتمدة من وزارة الصحة",
            ],
          },
          skincare: {
            title: "العناية بالبشرة",
            facial: {
              title: "مرطبات الوجه",
              description:
                "مرطبات الوجه المتميزة التي تحتوي على زيت التين الشوكي النادر والسيراميد. مُصممة خصيصاً لبشرة الوجه بتقنية امتصاص متقدمة.",
              items: [
                "كريمات مكافحة الشيخوخة",
                "مرطبات يومية للوجه",
                "كريمات الإصلاح الليلي",
                "تركيبات مُعززة بزيت التين الشوكي",
              ],
            },
            body: {
              title: "مرطبات الجسم",
              description:
                "مرطبات الجسم الفاخرة بمكونات طبيعية وتقنية الضغط البارد. مُصممة للترطيب الشامل وتجديد بشرة الجسم.",
              items: [
                "لوشن مرطب للجسم بالكامل",
                "كريمات الإصلاح المكثف للجسم",
                "تركيبات بمكونات طبيعية",
                "تقنية الضغط البارد",
              ],
            },
          },
        },
        ingredients: {
          pricklyPear: {
            title: "🌵 زيت التين الشوكي",
            badge: "أغلى زيت في العالم",
            description:
              "من مليون بذرة ننتج لتر واحد فقط من هذا الزيت الذهبي الفاخر. يُعتبر من أندر وأثمن الزيوت الطبيعية في العالم.",
            benefits: [
              "ترطيب عميق ومكثف للبشرة",
              "تغذية البشرة بالفيتامينات الأساسية",
              "تجديد خلايا البشرة طبيعياً",
              "غني بمضادات الأكسدة القوية",
              "يحارب علامات التقدم في السن",
            ],
          },
          ceramides: {
            title: "💎 السيراميد",
            badge: "حماية طبيعية",
            description:
              "مركبات دهنية أساسية تحافظ على الحاجز الطبيعي للبشرة وتضمن الترطيب المثالي.",
            benefits: [
              "تقوية الحاجز الطبيعي للبشرة",
              "منع فقدان الترطيب الطبيعي",
              "تحسين نعومة ومرونة البشرة",
              "حماية من العوامل الخارجية",
              "تهدئة البشرة الحساسة",
            ],
          },
        },
      },
      cart: {
        title: "سلة التسوق",
        emptyCart: "سلة التسوق فارغة",
        emptyCartMessage: "أضف بعض المنتجات للبدء!",
        continueShopping: "متابعة التسوق",
        quantity: "الكمية",
        price: "السعر",
        total: "المجموع",
        remove: "إزالة",
        checkout: "الدفع",
        orderSummary: "ملخص الطلب",
        subtotal: "المجموع الفرعي",
        shipping: "الشحن",
        freeShipping: "مجاني",
        grandTotal: "المجموع الكلي",
        proceedToCheckout: "متابعة إلى الدفع",
        clearCart: "إفراغ السلة",
        codAvailable: "💰 الدفع عند الاستلام متاح",
        codPayment: "💰 الدفع عند الاستلام",
        form: {
          title: "معلومات التوصيل",
          name: "الاسم الكامل",
          phone: "رقم الهاتف",
          address: "العنوان التفصيلي",
          city: "المدينة",
          notes: "ملاحظات إضافية",
          namePlaceholder: "أدخل اسمك الكامل",
          phonePlaceholder: "أدخل رقم هاتفك",
          addressPlaceholder: "أدخل عنوانك التفصيلي",
          notesPlaceholder: "أي تعليمات خاصة...",
          selectCity: "اختر المدينة",
          cities: {
            cairo: "القاهرة",
            giza: "الجيزة",
            alexandria: "الإسكندرية",
            other: "أخرى",
          },
          submitOrder: "تأكيد الطلب",
          cancel: "العودة للسلة",
        },
        orderForm: {
          title: "معلومات الطلب",
          name: "الاسم الكامل",
          phone: "رقم الهاتف",
          address: "العنوان",
          city: "المدينة",
          notes: "ملاحظات الطلب (اختياري)",
          submitOrder: "إرسال الطلب",
          cancel: "إلغاء",
        },
        messages: {
          orderSuccess:
            "تم إرسال طلبك بنجاح! سيتم التواصل معك قريباً لتأكيد الطلب.",
          fillAllFields: "يرجى ملء جميع الحقول المطلوبة.",
        },
      },
      productDetail: {
        notFound: "المنتج غير موجود",
        notFoundMessage: "عذراً، المنتج المطلوب غير متاح.",
        backToProducts: "العودة للمنتجات",
        breadcrumb: {
          home: "الرئيسية",
          products: "المنتجات",
        },
        quantity: "الكمية",
        addToCart: "إضافة للسلة",
        keyFeatures: "المميزات الرئيسية",
        tabs: {
          description: "الوصف التفصيلي",
          ingredients: "المكونات",
          usage: "طريقة الاستخدام",
        },
        relatedProducts: "منتجات ذات صلة",
        viewDetails: "عرض التفاصيل",
        badges: {
          skincare: "🧴 العناية بالبشرة",
          healthcare: "🏥 الرعاية الصحية",
          cod: "💰 الدفع عند الاستلام",
        },
      },
      contact: {
        hero: {
          title: "اتصل بنا",
          subtitle: "تواصل مع خبراء العناية بالبشرة لدينا",
        },
        methods: {
          phone: "الهاتف",
          email: "البريد الإلكتروني",
          whatsapp: "واتساب",
          address: "العنوان",
          chatNow: "تحدث الآن",
          callNow: "اتصل الآن",
          sendEmail: "أرسل إيميل",
        },
        form: {
          title: "أرسل لنا رسالة",
          description:
            "هل لديك أسئلة حول منتجات زيت التين الشوكي المتميزة؟ نحن هنا لمساعدتك!",
          namePlaceholder: "اسمك",
          emailPlaceholder: "بريدك الإلكتروني",
          subjectPlaceholder: "الموضوع",
          messagePlaceholder: "رسالتك",
          sendButton: "أرسل الرسالة",
        },
        info: {
          getInTouch: "تواصل معنا",
          businessHours: "ساعات العمل",
          businessHoursText:
            "الأحد - الخميس: 9:00 صباحاً - 8:00 مساءً\nالجمعة - السبت: 10:00 صباحاً - 6:00 مساءً",
          responseTime: "وقت الاستجابة",
          responseTimeText: "واتساب: فوري\nالإيميل: خلال 24 ساعة\nالهاتف: فوري",
          paymentOptions: "خيارات الدفع",
          paymentOptionsText:
            "💰 الدفع عند الاستلام\n📱 الدفع المحمول\n🏦 التحويل البنكي",
          shippingAreas: "مناطق الشحن",
          shippingAreasText:
            "🚚 القاهرة والجيزة: نفس اليوم\n📦 الإسكندرية: اليوم التالي\n🌍 جميع أنحاء مصر: 2-3 أيام",
        },
        faq: {
          title: "الأسئلة الشائعة",
          questions: {
            order: {
              question: "كيف أقوم بطلب منتج؟",
              answer:
                "ببساطة تواصل معنا عبر واتساب أو الهاتف أو الإيميل مع اختيارك للمنتج. سنؤكد طلبك ونرتب الدفع عند الاستلام.",
            },
            special: {
              question: "ما الذي يجعل زيت التين الشوكي مميزاً؟",
              answer:
                "زيت التين الشوكي هو أحد أغلى مكونات العناية بالبشرة في العالم. إنه نادر جداً ومليء بخصائص مكافحة الشيخوخة.",
            },
            cod: {
              question: "هل تقدمون خدمة الدفع عند الاستلام؟",
              answer:
                "نعم! نقدم خدمة الدفع عند الاستلام المريحة في جميع أنحاء مصر. ادفع عندما تستلم منتجاتك المتميزة.",
            },
            shipping: {
              question: "كم يستغرق الشحن؟",
              answer:
                "القاهرة والجيزة: التوصيل في نفس اليوم. الإسكندرية: اليوم التالي. المحافظات الأخرى: 2-3 أيام عمل.",
            },
            returns: {
              question: "هل يمكنني إرجاع المنتجات؟",
              answer:
                "نقدم سياسة إرجاع لمدة 14 يوماً للمنتجات غير المفتوحة. تواصل معنا فوراً إذا كان لديك أي مخاوف.",
            },
            sensitive: {
              question: "هل منتجاتكم مناسبة للبشرة الحساسة؟",
              answer:
                "منتجات زيت التين الشوكي لدينا لطيفة ومناسبة لجميع أنواع البشرة، بما في ذلك البشرة الحساسة. ومع ذلك، نوصي بإجراء اختبار رقعة أولاً.",
            },
          },
        },
      },
      blogs: {
        hero: {
          title: "المقالات والمدونات",
          subtitle: "تعلم عن زيت التين الشوكي وعلوم العناية بالبشرة",
        },
        featured: {
          title: "المقال المميز",
          readMore: "اقرأ المزيد",
          articleTitle:
            "العلم وراء زيت التين الشوكي: أغلى مكون للعناية بالبشرة في العالم",
          articleExcerpt:
            "اكتشف لماذا يعتبر زيت التين الشوكي أحد أثمن مكونات العناية بالبشرة في العالم. من عملية الاستخراج النادرة إلى خصائصه المذهلة المضادة للشيخوخة، تعلم ما يجعل هذا الزيت قيماً جداً.",
          author: "بواسطة فريق ببثيرا",
          readTime: "5 دقائق قراءة",
          date: "ديسمبر 2024",
        },
        articles: {
          title: "أحدث المقالات",
          categories: {
            science: "علوم العناية بالبشرة",
            tips: "نصائح الجمال",
            research: "البحوث",
            natural: "الجمال الطبيعي",
            guide: "دليل العناية بالبشرة",
            spotlight: "تسليط الضوء على المكونات",
            expert: "نصائح الخبراء",
          },
          posts: {
            antiAging: {
              title: "10 فوائد مذهلة مضادة للشيخوخة لزيت التين الشوكي",
              excerpt:
                "استكشف الفوائد المثبتة علمياً لزيت التين الشوكي للبشرة الناضجة، بما في ذلك قدرته على تقليل التجاعيد وتحسين مرونة البشرة.",
              readTime: "3 دقائق قراءة",
              date: "نوفمبر 2024",
            },
            routine: {
              title: "كيفية بناء روتين العناية المثالي بزيت التين الشوكي",
              excerpt:
                "تعلم كيفية دمج منتجات زيت التين الشوكي المتميزة في روتين العناية اليومي للحصول على أقصى فائدة وبشرة متوهجة.",
              readTime: "4 دقائق قراءة",
              date: "نوفمبر 2024",
            },
            extraction: {
              title: "عملية الاستخراج النادرة: من الصبار إلى الزيت المتميز",
              excerpt:
                "اكتشف العملية الدقيقة وراء استخراج زيت التين الشوكي ولماذا يتطلب الأمر آلاف البذور لإنتاج لتر واحد من هذا المكون الثمين.",
              readTime: "6 دقائق قراءة",
              date: "أكتوبر 2024",
            },
            natural: {
              title: "لماذا المكونات الطبيعية مهمة: ميزة التين الشوكي",
              excerpt:
                "اكتشف لماذا اختيار المكونات الطبيعية المتميزة مثل زيت التين الشوكي أفضل لبشرتك وللبيئة.",
              readTime: "5 دقائق قراءة",
              date: "أكتوبر 2024",
            },
            skinTypes: {
              title: "زيت التين الشوكي لأنواع البشرة المختلفة: دليل شامل",
              excerpt:
                "سواء كانت بشرتك جافة أو دهنية أو حساسة أو مختلطة، تعلم كيف يمكن لزيت التين الشوكي أن يفيد نوع بشرتك المحدد.",
              readTime: "6 دقائق قراءة",
              date: "سبتمبر 2024",
            },
            journey: {
              title: "من الصحراء إلى العناية بالبشرة: رحلة زيت التين الشوكي",
              excerpt:
                "تابع الرحلة الرائعة لزيت التين الشوكي من البيئة الصحراوية القاسية إلى روتين العناية المتميز بالبشرة.",
              readTime: "4 دقائق قراءة",
              date: "سبتمبر 2024",
            },
            expert: {
              title: "نصائح معتمدة من أطباء الجلدية لاستخدام زيت التين الشوكي",
              excerpt:
                "احصل على نصائح مهنية من أطباء الجلدية حول كيفية تعظيم فوائد زيت التين الشوكي في روتين العناية بالبشرة.",
              readTime: "5 دقائق قراءة",
              date: "سبتمبر 2024",
            },
          },
          readMore: "اقرأ المزيد",
        },
        newsletter: {
          title: "ابق على اطلاع مع ببثيرا",
          description:
            "اشترك في نشرتنا الإخبارية للحصول على أحدث نصائح الرعاية الصحية والعناية بالبشرة، وتحديثات المنتجات، والعروض الحصرية على منتجاتنا المعتمدة.",
          placeholder: "أدخل عنوان بريدك الإلكتروني",
          subscribe: "اشترك",
          benefits: [
            "🏥 احصل على وصول حصري لمقالات الرعاية الصحية والعناية بالبشرة",
            "💎 كن أول من يعرف عن المنتجات المعتمدة الجديدة",
            "📱 تلقى نصائح الصحة والجمال مباشرة في صندوق بريدك",
          ],
        },
      },
    },
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, content }}>
      {children}
    </LanguageContext.Provider>
  );
};
