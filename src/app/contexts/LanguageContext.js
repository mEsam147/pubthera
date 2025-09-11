'use client';

import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  const content = {
    en: {
      nav: {
        home: "Home",
        about: "About Us",
        contact: "Contact Us",
        blogs: "Blogs & Articles",
        products: "Products"
      },
      footer: {
        company: "Company",
        aboutUs: "About Us",
        blogs: "Blogs & Articles",
        benefits: "Prickly Pear Benefits",
        premiumCare: "Premium Care",
        copyright: "© 2024 Pub Thera. All rights reserved. | Cash on Delivery Available"
      },
      home: {
        hero: {
          badge: "Ultra-Rare Prickly Pear Oil",
          title: "Premium Skincare with Nature's Most Precious Oil",
          subtitle: "Experience the transformative power of prickly pear oil - valued at 100,000 EGP per liter raw. Our partnership with Mustafa brings you the world's most exclusive skincare ingredients."
        },
        intro: {
          title: "The Science Behind Prickly Pear Oil",
          description: "Extracted from the seeds of the Opuntia cactus, prickly pear oil is one of the world's most expensive and effective skincare ingredients. Rich in vitamin E, essential fatty acids, and antioxidants, it provides unparalleled anti-aging and regenerative benefits."
        },
        favorites: {
          title: "Our Premium Collection"
        }
      },
      about: {
        hero: {
          title: "About Pub Thera",
          subtitle: "Discover our story and commitment to premium skincare"
        },
        story: {
          title: "Our Story",
          description1: "Pub Thera was born from a partnership with Mustafa, driven by a shared vision to bring the world's most precious skincare ingredient to discerning customers who appreciate true luxury and effectiveness.",
          description2: "Our journey began with the discovery of prickly pear oil - a rare and extraordinary ingredient that costs 100,000 EGP per liter in its raw form. This isn't just expensive; it's a testament to its incredible rarity and unmatched benefits for skin health."
        },
        oilSection: {
          title: "The Power of Prickly Pear Oil",
          benefits: {
            rare: {
              title: "Ultra-Rare Ingredient",
              description: "Extracted from the seeds of the prickly pear cactus, this oil is one of the world's most expensive and rare skincare ingredients."
            },
            value: {
              title: "Exceptional Value",
              description: "At 100,000 EGP per liter raw, this oil represents the pinnacle of luxury skincare ingredients."
            },
            proven: {
              title: "Proven Benefits",
              description: "Rich in vitamin E, antioxidants, and essential fatty acids that regenerate and protect skin."
            },
            scientific: {
              title: "Scientific Excellence",
              description: "Clinically proven anti-aging properties with remarkable healing and moisturizing capabilities."
            }
          }
        },
        products: {
          title: "Our Premium Collection",
          cleanser: {
            title: "Prickly Pear Oil Gentle Cleanser",
            description: "Luxurious cleansing with the power of rare prickly pear oil"
          },
          serum: {
            title: "Anti-Aging Serum",
            description: "Concentrated prickly pear oil for maximum anti-aging benefits"
          },
          moisturizer: {
            title: "Luxury Moisturizer",
            description: "Ultimate hydration with premium prickly pear oil infusion"
          }
        },
        values: {
          title: "Our Values",
          quality: {
            title: "Premium Quality",
            description: "We use only the finest, most rare ingredients to create exceptional skincare products."
          },
          excellence: {
            title: "Natural Excellence",
            description: "Harnessing the power of nature's most precious oils for unmatched skin benefits."
          },
          care: {
            title: "Customer Care",
            description: "Providing convenient cash-on-delivery service and exceptional customer support."
          },
          innovation: {
            title: "Innovation",
            description: "Continuously researching and developing new ways to deliver premium skincare solutions."
          }
        }
      },
      products: {
        hero: {
          title: "Premium Products",
          subtitle: "Discover our exclusive collection of prickly pear oil skincare",
          badge: "🌵 Worth 100,000 EGP per liter raw oil"
        },
        filters: {
          all: "All Products",
          cleansers: "Cleansers",
          serums: "Serums",
          moisturizers: "Moisturizers"
        },
        collection: {
          title: "Our Premium Collection",
          orderButton: "Order Now - Cash on Delivery",
          cleanser: {
            badge: "Best Seller",
            title: "Prickly Pear Oil Gentle Cleanser",
            description: "Luxurious cleansing with the power of rare prickly pear oil. Gently removes impurities while nourishing your skin.",
            price: "Premium Formula",
            features: {
              oil: "Ultra-rare prickly pear oil",
              gentle: "Gentle on all skin types",
              deep: "Deep cleansing formula"
            }
          },
          serum: {
            badge: "Premium",
            title: "Anti-Aging Serum",
            description: "Concentrated prickly pear oil serum for maximum anti-aging benefits. Reduces fine lines and promotes skin regeneration.",
            price: "Luxury Treatment",
            features: {
              concentration: "High concentration formula",
              antiAging: "Anti-aging properties",
              regeneration: "Skin regeneration"
            }
          },
          moisturizer: {
            badge: "Luxury",
            title: "Luxury Moisturizer",
            description: "Ultimate hydration with premium prickly pear oil infusion. Locks in moisture for 24-hour skin protection.",
            price: "Ultimate Care",
            features: {
              hydration: "24-hour hydration",
              infusion: "Premium oil infusion",
              protection: "Skin barrier protection"
            }
          }
        },
        benefits: {
          title: "Why Choose Prickly Pear Oil?"
        }
      },
      contact: {
        hero: {
          title: "Contact Us",
          subtitle: "Get in touch with our skincare experts"
        },
        methods: {
          phone: "Phone",
          email: "Email",
          whatsapp: "WhatsApp",
          address: "Address",
          chatNow: "Chat Now",
          callNow: "Call Now",
          sendEmail: "Send Email"
        },
        form: {
          title: "Send us a Message",
          description: "Have questions about our premium prickly pear oil products? We're here to help!",
          namePlaceholder: "Your Name",
          emailPlaceholder: "Your Email",
          subjectPlaceholder: "Subject",
          messagePlaceholder: "Your Message",
          sendButton: "Send Message"
        },
        info: {
          getInTouch: "Get in Touch",
          businessHours: "Business Hours",
          businessHoursText: "Sunday - Thursday: 9:00 AM - 8:00 PM\nFriday - Saturday: 10:00 AM - 6:00 PM",
          responseTime: "Response Time",
          responseTimeText: "WhatsApp: Instant\nEmail: Within 24 hours\nPhone: Immediate",
          paymentOptions: "Payment Options",
          paymentOptionsText: "💰 Cash on Delivery\n📱 Mobile Payment\n🏦 Bank Transfer",
          shippingAreas: "Shipping Areas",
          shippingAreasText: "🚚 Cairo & Giza: Same Day\n📦 Alexandria: Next Day\n🌍 All Egypt: 2-3 Days"
        },
        faq: {
          title: "Frequently Asked Questions",
          questions: {
            order: {
              question: "How do I place an order?",
              answer: "Simply contact us via WhatsApp, phone, or email with your product selection. We'll confirm your order and arrange cash-on-delivery."
            },
            special: {
              question: "What makes prickly pear oil so special?",
              answer: "Prickly pear oil is one of the world's most expensive skincare ingredients at 100,000 EGP per liter raw. It's incredibly rare and packed with anti-aging properties."
            },
            cod: {
              question: "Do you offer cash on delivery?",
              answer: "Yes! We offer convenient cash-on-delivery service throughout Egypt. Pay when you receive your premium products."
            },
            shipping: {
              question: "How long does shipping take?",
              answer: "Cairo & Giza: Same day delivery. Alexandria: Next day. Other governorates: 2-3 business days."
            },
            returns: {
              question: "Can I return products?",
              answer: "We offer a 14-day return policy for unopened products. Contact us immediately if you have any concerns."
            },
            sensitive: {
              question: "Are your products suitable for sensitive skin?",
              answer: "Our prickly pear oil products are gentle and suitable for all skin types, including sensitive skin. However, we recommend patch testing first."
            }
          }
        }
      },
      blogs: {
        hero: {
          title: "Blogs & Articles",
          subtitle: "Learn about prickly pear oil and skincare science"
        },
        featured: {
          title: "Featured Article",
          readMore: "Read More",
          articleTitle: "The Science Behind Prickly Pear Oil: Why It's Worth 100,000 EGP Per Liter",
          articleExcerpt: "Discover why prickly pear oil is considered one of the world's most precious skincare ingredients. From its rare extraction process to its incredible anti-aging properties, learn what makes this oil so valuable.",
          author: "By Pub Thera Team",
          readTime: "5 min read",
          date: "December 2024"
        },
        articles: {
          title: "Latest Articles",
          categories: {
            science: "Skincare Science",
            tips: "Beauty Tips",
            research: "Research",
            natural: "Natural Beauty",
            guide: "Skin Care Guide",
            spotlight: "Ingredient Spotlight"
          },
          posts: {
            antiAging: {
              title: "10 Amazing Anti-Aging Benefits of Prickly Pear Oil",
              excerpt: "Explore the scientifically proven benefits of prickly pear oil for mature skin, including its ability to reduce wrinkles and improve skin elasticity.",
              readTime: "3 min read",
              date: "Nov 2024"
            },
            routine: {
              title: "How to Build the Perfect Prickly Pear Oil Skincare Routine",
              excerpt: "Learn how to incorporate our premium prickly pear oil products into your daily skincare routine for maximum benefits and glowing skin.",
              readTime: "4 min read",
              date: "Nov 2024"
            },
            extraction: {
              title: "The Rare Extraction Process: From Cactus to Premium Oil",
              excerpt: "Discover the meticulous process behind extracting prickly pear oil and why it takes thousands of seeds to produce just one liter of this precious ingredient.",
              readTime: "6 min read",
              date: "Oct 2024"
            },
            natural: {
              title: "Why Natural Ingredients Matter: The Prickly Pear Advantage",
              excerpt: "Discover why choosing natural, premium ingredients like prickly pear oil is better for your skin and the environment.",
              readTime: "5 min read",
              date: "Oct 2024"
            },
            skinTypes: {
              title: "Prickly Pear Oil for Different Skin Types: A Complete Guide",
              excerpt: "Whether you have dry, oily, sensitive, or combination skin, learn how prickly pear oil can benefit your specific skin type.",
              readTime: "6 min read",
              date: "Sep 2024"
            },
            journey: {
              title: "From Desert to Skincare: The Journey of Prickly Pear Oil",
              excerpt: "Follow the fascinating journey of prickly pear oil from the harsh desert environment to your premium skincare routine.",
              readTime: "4 min read",
              date: "Sep 2024"
            }
          },
          readMore: "Read More"
        }
      }
    },
    ar: {
      nav: {
        home: "الرئيسية",
        about: "من نحن",
        contact: "اتصل بنا",
        blogs: "المقالات والمدونات",
        products: "المنتجات"
      },
      footer: {
        company: "الشركة",
        aboutUs: "من نحن",
        blogs: "المقالات والمدونات",
        benefits: "فوائد التين الشوكي",
        premiumCare: "العناية المتميزة",
        copyright: "© 2024 بب ثيرا. جميع الحقوق محفوظة. | الدفع عند الاستلام متاح"
      },
      home: {
        hero: {
          badge: "زيت التين الشوكي النادر",
          title: "منتجات العناية المتميزة بأثمن زيوت الطبيعة",
          subtitle: "اكتشف القوة التحويلية لزيت التين الشوكي - بقيمة 100,000 جنيه مصري للتر الخام. شراكتنا مع مصطفى تجلب لك أحصر مكونات العناية بالبشرة في العالم."
        },
        intro: {
          title: "العلم وراء زيت التين الشوكي",
          description: "مستخرج من بذور صبار الأوبونتيا، زيت التين الشوكي هو واحد من أغلى وأكثر مكونات العناية بالبشرة فعالية في العالم. غني بفيتامين E والأحماض الدهنية الأساسية ومضادات الأكسدة، يوفر فوائد مكافحة الشيخوخة والتجديد التي لا مثيل لها."
        },
        favorites: {
          title: "مجموعتنا المتميزة"
        }
      },
      about: {
        hero: {
          title: "عن بب ثيرا",
          subtitle: "اكتشف قصتنا والتزامنا بالعناية المتميزة بالبشرة"
        },
        story: {
          title: "قصتنا",
          description1: "وُلدت بب ثيرا من شراكة مع مصطفى، مدفوعة برؤية مشتركة لجلب أثمن مكونات العناية بالبشرة في العالم للعملاء المميزين الذين يقدرون الرفاهية الحقيقية والفعالية.",
          description2: "بدأت رحلتنا باكتشاف زيت التين الشوكي - مكون نادر واستثنائي يكلف 100,000 جنيه مصري للتر في شكله الخام. هذا ليس مجرد غلاء؛ إنه شهادة على ندرته المذهلة وفوائده التي لا مثيل لها لصحة البشرة."
        },
        oilSection: {
          title: "قوة زيت التين الشوكي",
          benefits: {
            rare: {
              title: "مكون فائق الندرة",
              description: "مستخرج من بذور صبار التين الشوكي، هذا الزيت هو واحد من أغلى وأندر مكونات العناية بالبشرة في العالم."
            },
            value: {
              title: "قيمة استثنائية",
              description: "بسعر 100,000 جنيه مصري للتر الخام، يمثل هذا الزيت قمة مكونات العناية الفاخرة بالبشرة."
            },
            proven: {
              title: "فوائد مثبتة",
              description: "غني بفيتامين E ومضادات الأكسدة والأحماض الدهنية الأساسية التي تجدد وتحمي البشرة."
            },
            scientific: {
              title: "تميز علمي",
              description: "خصائص مكافحة الشيخوخة مثبتة سريرياً مع قدرات شفاء وترطيب رائعة."
            }
          }
        },
        products: {
          title: "مجموعتنا المتميزة",
          cleanser: {
            title: "منظف زيت التين الشوكي اللطيف",
            description: "تنظيف فاخر بقوة زيت التين الشوكي النادر"
          },
          serum: {
            title: "سيروم مكافحة الشيخوخة",
            description: "زيت التين الشوكي المركز لأقصى فوائد مكافحة الشيخوخة"
          },
          moisturizer: {
            title: "مرطب فاخر",
            description: "ترطيب مثالي مع تركيبة زيت التين الشوكي المتميزة"
          }
        },
        values: {
          title: "قيمنا",
          quality: {
            title: "الجودة المتميزة",
            description: "نستخدم فقط أجود وأندر المكونات لإنتاج منتجات عناية استثنائية بالبشرة."
          },
          excellence: {
            title: "التميز الطبيعي",
            description: "تسخير قوة أثمن زيوت الطبيعة لفوائد لا مثيل لها للبشرة."
          },
          care: {
            title: "العناية بالعملاء",
            description: "توفير خدمة الدفع عند الاستلام المريحة ودعم عملاء استثنائي."
          },
          innovation: {
            title: "الابتكار",
            description: "البحث والتطوير المستمر لطرق جديدة لتقديم حلول عناية متميزة بالبشرة."
          }
        }
      },
      products: {
        hero: {
          title: "المنتجات المتميزة",
          subtitle: "اكتشف مجموعتنا الحصرية من منتجات العناية بزيت التين الشوكي",
          badge: "🌵 بقيمة 100,000 جنيه مصري للتر الخام"
        },
        filters: {
          all: "جميع المنتجات",
          cleansers: "المنظفات",
          serums: "السيروم",
          moisturizers: "المرطبات"
        },
        collection: {
          title: "مجموعتنا المتميزة",
          orderButton: "اطلب الآن - الدفع عند الاستلام",
          cleanser: {
            badge: "الأكثر مبيعاً",
            title: "منظف زيت التين الشوكي اللطيف",
            description: "تنظيف فاخر بقوة زيت التين الشوكي النادر. ينظف الشوائب بلطف مع تغذية البشرة.",
            price: "تركيبة متميزة",
            features: {
              oil: "زيت التين الشوكي فائق الندرة",
              gentle: "لطيف على جميع أنواع البشرة",
              deep: "تركيبة تنظيف عميق"
            }
          },
          serum: {
            badge: "متميز",
            title: "سيروم مكافحة الشيخوخة",
            description: "سيروم زيت التين الشوكي المركز لأقصى فوائد مكافحة الشيخوخة. يقلل الخطوط الدقيقة ويعزز تجديد البشرة.",
            price: "علاج فاخر",
            features: {
              concentration: "تركيبة عالية التركيز",
              antiAging: "خصائص مكافحة الشيخوخة",
              regeneration: "تجديد البشرة"
            }
          },
          moisturizer: {
            badge: "فاخر",
            title: "مرطب فاخر",
            description: "ترطيب مثالي مع تركيبة زيت التين الشوكي المتميزة. يحبس الرطوبة لحماية البشرة لمدة 24 ساعة.",
            price: "عناية مثالية",
            features: {
              hydration: "ترطيب لمدة 24 ساعة",
              infusion: "تركيبة زيت متميزة",
              protection: "حماية حاجز البشرة"
            }
          }
        },
        benefits: {
          title: "لماذا تختار زيت التين الشوكي؟"
        }
      },
      contact: {
        hero: {
          title: "اتصل بنا",
          subtitle: "تواصل مع خبراء العناية بالبشرة لدينا"
        },
        methods: {
          phone: "الهاتف",
          email: "البريد الإلكتروني",
          whatsapp: "واتساب",
          address: "العنوان",
          chatNow: "تحدث الآن",
          callNow: "اتصل الآن",
          sendEmail: "أرسل إيميل"
        },
        form: {
          title: "أرسل لنا رسالة",
          description: "هل لديك أسئلة حول منتجات زيت التين الشوكي المتميزة؟ نحن هنا لمساعدتك!",
          namePlaceholder: "اسمك",
          emailPlaceholder: "بريدك الإلكتروني",
          subjectPlaceholder: "الموضوع",
          messagePlaceholder: "رسالتك",
          sendButton: "أرسل الرسالة"
        },
        info: {
          getInTouch: "تواصل معنا",
          businessHours: "ساعات العمل",
          businessHoursText: "الأحد - الخميس: 9:00 صباحاً - 8:00 مساءً\nالجمعة - السبت: 10:00 صباحاً - 6:00 مساءً",
          responseTime: "وقت الاستجابة",
          responseTimeText: "واتساب: فوري\nالإيميل: خلال 24 ساعة\nالهاتف: فوري",
          paymentOptions: "خيارات الدفع",
          paymentOptionsText: "💰 الدفع عند الاستلام\n📱 الدفع المحمول\n🏦 التحويل البنكي",
          shippingAreas: "مناطق الشحن",
          shippingAreasText: "🚚 القاهرة والجيزة: نفس اليوم\n📦 الإسكندرية: اليوم التالي\n🌍 جميع أنحاء مصر: 2-3 أيام"
        },
        faq: {
          title: "الأسئلة الشائعة",
          questions: {
            order: {
              question: "كيف أقوم بطلب منتج؟",
              answer: "ببساطة تواصل معنا عبر واتساب أو الهاتف أو الإيميل مع اختيارك للمنتج. سنؤكد طلبك ونرتب الدفع عند الاستلام."
            },
            special: {
              question: "ما الذي يجعل زيت التين الشوكي مميزاً؟",
              answer: "زيت التين الشوكي هو أحد أغلى مكونات العناية بالبشرة في العالم بسعر 100,000 جنيه مصري للتر الخام. إنه نادر جداً ومليء بخصائص مكافحة الشيخوخة."
            },
            cod: {
              question: "هل تقدمون خدمة الدفع عند الاستلام؟",
              answer: "نعم! نقدم خدمة الدفع عند الاستلام المريحة في جميع أنحاء مصر. ادفع عندما تستلم منتجاتك المتميزة."
            },
            shipping: {
              question: "كم يستغرق الشحن؟",
              answer: "القاهرة والجيزة: التوصيل في نفس اليوم. الإسكندرية: اليوم التالي. المحافظات الأخرى: 2-3 أيام عمل."
            },
            returns: {
              question: "هل يمكنني إرجاع المنتجات؟",
              answer: "نقدم سياسة إرجاع لمدة 14 يوماً للمنتجات غير المفتوحة. تواصل معنا فوراً إذا كان لديك أي مخاوف."
            },
            sensitive: {
              question: "هل منتجاتكم مناسبة للبشرة الحساسة؟",
              answer: "منتجات زيت التين الشوكي لدينا لطيفة ومناسبة لجميع أنواع البشرة، بما في ذلك البشرة الحساسة. ومع ذلك، نوصي بإجراء اختبار رقعة أولاً."
            }
          }
        }
      },
      blogs: {
        hero: {
          title: "المقالات والمدونات",
          subtitle: "تعلم عن زيت التين الشوكي وعلوم العناية بالبشرة"
        },
        featured: {
          title: "المقال المميز",
          readMore: "اقرأ المزيد",
          articleTitle: "العلم وراء زيت التين الشوكي: لماذا يستحق 100,000 جنيه مصري للتر",
          articleExcerpt: "اكتشف لماذا يعتبر زيت التين الشوكي أحد أثمن مكونات العناية بالبشرة في العالم. من عملية الاستخراج النادرة إلى خصائصه المذهلة المضادة للشيخوخة، تعلم ما يجعل هذا الزيت قيماً جداً.",
          author: "بواسطة فريق بب ثيرا",
          readTime: "5 دقائق قراءة",
          date: "ديسمبر 2024"
        },
        articles: {
          title: "أحدث المقالات",
          categories: {
            science: "علوم العناية بالبشرة",
            tips: "نصائح الجمال",
            research: "البحوث",
            natural: "الجمال الطبيعي",
            guide: "دليل العناية بالبشرة",
            spotlight: "تسليط الضوء على المكونات"
          },
          posts: {
            antiAging: {
              title: "10 فوائد مذهلة مضادة للشيخوخة لزيت التين الشوكي",
              excerpt: "استكشف الفوائد المثبتة علمياً لزيت التين الشوكي للبشرة الناضجة، بما في ذلك قدرته على تقليل التجاعيد وتحسين مرونة البشرة.",
              readTime: "3 دقائق قراءة",
              date: "نوفمبر 2024"
            },
            routine: {
              title: "كيفية بناء روتين العناية المثالي بزيت التين الشوكي",
              excerpt: "تعلم كيفية دمج منتجات زيت التين الشوكي المتميزة في روتين العناية اليومي للحصول على أقصى فائدة وبشرة متوهجة.",
              readTime: "4 دقائق قراءة",
              date: "نوفمبر 2024"
            },
            extraction: {
              title: "عملية الاستخراج النادرة: من الصبار إلى الزيت المتميز",
              excerpt: "اكتشف العملية الدقيقة وراء استخراج زيت التين الشوكي ولماذا يتطلب الأمر آلاف البذور لإنتاج لتر واحد من هذا المكون الثمين.",
              readTime: "6 دقائق قراءة",
              date: "أكتوبر 2024"
            },
            natural: {
              title: "لماذا المكونات الطبيعية مهمة: ميزة التين الشوكي",
              excerpt: "اكتشف لماذا اختيار المكونات الطبيعية المتميزة مثل زيت التين الشوكي أفضل لبشرتك وللبيئة.",
              readTime: "5 دقائق قراءة",
              date: "أكتوبر 2024"
            },
            skinTypes: {
              title: "زيت التين الشوكي لأنواع البشرة المختلفة: دليل شامل",
              excerpt: "سواء كانت بشرتك جافة أو دهنية أو حساسة أو مختلطة، تعلم كيف يمكن لزيت التين الشوكي أن يفيد نوع بشرتك المحدد.",
              readTime: "6 دقائق قراءة",
              date: "سبتمبر 2024"
            },
            journey: {
              title: "من الصحراء إلى العناية بالبشرة: رحلة زيت التين الشوكي",
              excerpt: "تابع الرحلة الرائعة لزيت التين الشوكي من البيئة الصحراوية القاسية إلى روتين العناية المتميز بالبشرة.",
              readTime: "4 دقائق قراءة",
              date: "سبتمبر 2024"
            }
          },
          readMore: "اقرأ المزيد"
        }
      }
    }
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, content }}>
      {children}
    </LanguageContext.Provider>
  );
};
