"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./components/animations.css";
import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";
import { LanguageProvider, useLanguage } from "./contexts/LanguageContext";
import { CartProvider } from "./contexts/CartContext";
import { useState, useEffect } from "react";
import { useCart } from "./contexts/CartContext";
import { Facebook, Instagram } from "lucide-react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

function LayoutContent({ children }) {
  const { language, content, toggleLanguage } = useLanguage();
  const { getCartItemsCount } = useCart();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFooterSection, setOpenFooterSection] = useState(null);

  const toggleDropdown = (dropdownName) => {
    setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
  };

  const toggleFooterSection = (sectionName) => {
    setOpenFooterSection(openFooterSection === sectionName ? null : sectionName);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(`.${styles.navItem}`)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className={styles.page}>
      {/* Promotional Banner */}
      <div className={styles.promoBanner}>
        <div className="container">
          <div className={styles.promoContent}>
            <span className={styles.promoText}>
              {language === "ar" 
                ? "توصيل مجاني لجميع الطلبات فوق 800 جنيه مصري" 
                : "Free delivery for all orders over 800 EGP"}
            </span>
            <div>
              <Link href="/products" className={styles.promoLink}>
                {language === "ar" ? "تسوق الآن" : "Shop Now"}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className={styles.header}>
        <div className="container">
          <nav className={styles.nav}>
            <div className={styles.logo}>
              <h1>
                <span style={{ color: "#000000" }}>
                  Pub
                </span>
                <span style={{ color: "#E03C31" }}>
                  Thera
                </span>
              </h1>
              <div className={styles.slogan}>
                <span style={{ color: "#E03C31" }}>
                  {content[language].footer.companyInfo.tagline.part1}{" "}
                </span>
                <span style={{ color: "#000000" }}>
                  {" "}
                  {content[language].footer.companyInfo.tagline.part2}
                </span>
              </div>
            </div>
            {/* Desktop Navigation */}
            <div className={styles.navMenu}>
              {[
                { href: "/", text: content[language].nav.home },
                { href: "/about", text: content[language].nav.about },
                { href: "/products", text: content[language].nav.products },
                { href: "/contact", text: content[language].nav.contact },
                { href: "/blogs", text: content[language].nav.blogs }
              ].map((item, index) => (
                <div key={item.href}>
                  {item.href === "/" || item.href === "/products" ? (
                    <Link href={item.href}>{item.text}</Link>
                  ) : (
                    <a href={item.href}>{item.text}</a>
                  )}
                </div>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className={styles.headerActions}>
              <div>
                <Link href="/cart" className={styles.cartLink}>
                  <span>
                    🛒
                  </span>
                  {" "}
                  <span className={styles.cartCount}>
                    {getCartItemsCount()}
                  </span>
                </Link>
              </div>
              <div className={styles.languageSwitcher}>
                <span className={styles.activeLanguage}>
                  {language === "en" ? "EN" : "AR"}
                </span>
                <span className={styles.separator}>|</span>
                <button
                  onClick={toggleLanguage}
                  className={styles.inactiveLanguage}
                >
                  {language === "en" ? "AR" : "EN"}
                </button>
              </div>
            </div>

            {/* Mobile Actions */}
            <div className={styles.mobileActions}>
              <div>
                <Link href="/cart" className={styles.mobileCartIcon}>
                  <span>
                    🛒
                  </span>
                  {" "}
                  <span className={styles.cartCount}>
                    {getCartItemsCount()}
                  </span>
                </Link>
              </div>
              <button
                className={styles.mobileMenuBtn}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
            {/* Mobile Menu */}
            <div
              className={`${styles.mobileMenu} ${
                mobileMenuOpen ? styles.mobileMenuOpen : ""
              }`}
            >
              {[
                { href: "/", text: content[language].nav.home },
                { href: "/about", text: content[language].nav.about },
                { href: "/products", text: content[language].nav.products },
                { href: "/contact", text: content[language].nav.contact },
                { href: "/blogs", text: content[language].nav.blogs }
              ].map((item, index) => (
                <div key={item.href}>
                  {item.href === "/" || item.href === "/products" ? (
                    <Link href={item.href} onClick={() => setMobileMenuOpen(false)}>
                      {item.text}
                    </Link>
                  ) : (
                    <a href={item.href} onClick={() => setMobileMenuOpen(false)}>
                      {item.text}
                    </a>
                  )}
                </div>
              ))}
              <div className={styles.languageSwitcher}>
                <span className={styles.activeLanguage}>
                  {language === "en" ? "EN" : "AR"}
                </span>
                <span className={styles.separator}>|</span>
                <button
                  onClick={toggleLanguage}
                  className={styles.inactiveLanguage}
                >
                  {language === "en" ? "AR" : "EN"}
                </button>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* WhatsApp Button */}
      <div className={styles.whatsappButton}>
        <a
          href="https://wa.me/201031007445"
          target="_blank"
          rel="noopener noreferrer"
          title="تواصل معنا عبر الواتس أب"
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488" />
          </svg>
        </a>
      </div>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerContent}>
            <div className={styles.footerSection}>
              <div className={styles.footerLogo}>
                <h3
                  style={{
                    borderBottom: "2px solid #E03C31",
                    paddingBottom: "0.5rem",
                    marginBottom: "1rem",
                  }}
                >
                  <span style={{ color: "#E03C31" }}>Pub</span>
                  <span style={{ color: "#ffffff" }}>Thera</span>
                </h3>
                <div
                  style={{
                    fontSize: "1rem",
                    marginBottom: "1.5rem",
                    fontWeight: "500",
                  }}
                >
                  <span style={{ color: "#E03C31" }}>
                    {content[language].footer.companyInfo.tagline.part1}
                  </span>
                  <span style={{ color: "#ffffff" }}>
                    {content[language].footer.companyInfo.tagline.part2}
                  </span>
                </div>
                <p>{content[language].footer.companyInfo.description}</p>
                <div style={{ marginTop: "2rem" }}>
                  <div
                    style={{
                      color: "#E03C31",
                      fontWeight: "bold",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {content[language].footer.companyInfo.highlight}
                  </div>
                  <div style={{ color: "#ccc", fontSize: "0.9rem" }}>
                    {content[language].footer.companyInfo.subtitle}
                  </div>
                </div>
                <div className={styles.footerSocial}>
                  <a
                    href="https://www.instagram.com/pubthera/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <Instagram
                      style={{ color: "#C13584", width: "2rem", height: "2rem" }}
                    />
                  </a>
                  <a
                    href="https://www.facebook.com/profile.php?id=61582317240917"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <Facebook
                      style={{ color: "#4267B2", width: "2rem", height: "2rem" }}
                    />
                  </a>
                  <a
                    href="https://www.threads.com/@pubthera"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Threads"
                  >
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 192 192"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                    >
                      <path
                        fill="#fff"
                        d="M141.537 88.988a66.667 66.667 0 0 0-2.518-1.143c-1.482-27.307-16.403-42.94-41.457-43.1h-.34c-14.986 0-27.449 6.396-35.12 18.036l13.779 9.452c5.73-8.695 14.925-10.548 21.342-10.548h.229c6.679.053 11.847 1.812 15.363 5.228 3.369 3.275 5.497 8.117 6.326 14.396a146.767 146.767 0 0 0-19.457-1.011c-24.537 0-41.362 11.691-41.362 28.764 0 8.546 3.2 15.843 9.01 20.548 5.363 4.335 12.502 6.544 20.643 6.544 11.27 0 20.643-3.71 26.835-10.629 5.062-5.651 8.254-13.615 9.655-24.06.933 1.074 1.76 2.178 2.467 3.305 4.688 7.476 6.913 15.718 6.617 24.513-.518 15.397-7.11 28.988-18.555 38.281-11.424 9.279-26.726 14.061-44.29 13.836-35.379-.456-64.084-29.705-64.084-65.258 0-35.916 29.169-65.16 65.085-65.16 35.917 0 65.086 29.244 65.086 65.16v1.017h17.061v-1.017c0-45.346-36.8-82.221-82.147-82.221-45.346 0-82.146 36.875-82.146 82.221 0 44.97 36.214 81.735 80.897 82.207h.616c20.458 0 38.126-5.595 51.066-16.175 13.673-11.182 21.683-27.296 22.313-45.27.384-10.996-2.262-21.522-8.084-32.181ZM97.891 136.002c-14.188 0-23.148-6.45-23.148-16.676 0-10.336 9.245-15.758 26.4-15.758 5.956 0 12.607.543 19.017 1.578-1.18 27.14-12.545 30.856-22.269 30.856Z"
                      />
                    </svg>
                  </a>
                  <a
                    href="https://www.tiktok.com/@pubthera"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                  >
                    <svg
                      width={40}
                      height={40}
                      viewBox="0 0 128 128"
                      xmlns="http://www.w3.org/2000/svg"
                      role="img"
                      aria-label="TikTok Icon"
                    >
                      {/* Cyan offset */}
                      <g transform="translate(-2,0)" opacity="0.95">
                        <path
                          d="M74 14c-6 0-11 3-15 7-3 3-6 8-6 14v44.5c0 7.2-5.8 13-13 13s-13-5.8-13-13 5.8-13 13-13c2.8 0 5.4.9 7.6 2.6V36c0-8.3 6.7-15 15-15h0V14z"
                          fill="#25F4EE"
                        />
                      </g>

                      {/* Magenta offset */}
                      <g transform="translate(2,0)" opacity="0.95">
                        <path
                          d="M74 14c-6 0-11 3-15 7-3 3-6 8-6 14v44.5c0 7.2-5.8 13-13 13s-13-5.8-13-13 5.8-13 13-13c2.8 0 5.4.9 7.6 2.6V36c0-8.3 6.7-15 15-15h0V14z"
                          fill="#ff0033ff"
                        />
                      </g>

                      {/* Main black shape */}
                      <path
                        d="M72 12c-6 0-11 3-15 7-3 3-6 8-6 14v44.5c0 7.2-5.8 13-13 13s-13-5.8-13-13 5.8-13 13-13c2.8 0 5.4.9 7.6 2.6V34c0-8.3 6.7-15 15-15h0V12z"
                        fill="#fff"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div className={styles.footerSection}>
              <h4 onClick={() => toggleFooterSection('company')} className={styles.footerHeading}>
                {content[language].footer.company}
                <span className={styles.footerToggle}>
                  {openFooterSection === 'company' ? '−' : '+'}
                </span>
              </h4>
              <div className={`${styles.footerLinks} ${openFooterSection === 'company' ? styles.footerLinksOpen : ''}`}>
                <a href="/about">{content[language].footer.aboutUs}</a>
                <a href="/products">{content[language].footer.premiumCare}</a>
                <a href="/contact">{content[language].footer.contactUs}</a>
                <a href="/about#mission">{content[language].footer.ourMission}</a>
              </div>
            </div>

            <div className={styles.footerSection}>
              <h4 onClick={() => toggleFooterSection('products')} className={styles.footerHeading}>
                {content[language].footer.products}
                <span className={styles.footerToggle}>
                  {openFooterSection === 'products' ? '−' : '+'}
                </span>
              </h4>
              <div className={`${styles.footerLinks} ${openFooterSection === 'products' ? styles.footerLinksOpen : ''}`}>
                <a href="/products#serums">
                  {content[language].footer.antiAgingSerums}
                </a>
                <a href="/products#cleansers">
                  {content[language].footer.luxuryCleanser}
                </a>
                <a href="/products#moisturizers">
                  {content[language].footer.premiumMoisturizers}
                </a>
                <a href="/products">{content[language].footer.viewAllProducts}</a>
              </div>
            </div>

            <div className={styles.footerSection}>
              <h4 onClick={() => toggleFooterSection('resources')} className={styles.footerHeading}>
                {content[language].footer.resources}
                <span className={styles.footerToggle}>
                  {openFooterSection === 'resources' ? '−' : '+'}
                </span>
              </h4>
              <div className={`${styles.footerLinks} ${openFooterSection === 'resources' ? styles.footerLinksOpen : ''}`}>
                <a href="/blogs">{content[language].footer.blogs}</a>
                <a href="/blogs#benefits">{content[language].footer.benefits}</a>
                <a href="/blogs#skincare">
                  {content[language].footer.skincareScience}
                </a>
                <a href="/blogs#tips">{content[language].footer.beautyTips}</a>
              </div>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "1rem",
              }}
            >
              <p style={{ margin: 0, color: "#ccc" }}>
                {content[language].footer.copyright}
              </p>
              <div className={styles.footerBadges}>
                <span>{content[language].footer.badges.premiumQuality}</span>
                <span>{content[language].footer.badges.ministryCertified}</span>
                <span>{content[language].footer.badges.cashOnDelivery}</span>
                <span>
                  {content[language].footer.badges.worldsMostExpensive}
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function RootLayout({ children }) {
  return (
    <LanguageProvider>
      <CartProvider>
        <LayoutWrapper>{children}</LayoutWrapper>
      </CartProvider>
    </LanguageProvider>
  );
}

function LayoutWrapper({ children }) {
  const { language } = useLanguage();

  return (
    <html
      lang={language === "ar" ? "ar" : "en"}
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content={
            language === "ar"
              ? "بب ثيرا - منتجات العناية الطبيعية بالبشرة بزيت التين الشوكي الأغلى في العالم. منتجات فاخرة معتمدة من وزارة الصحة."
              : "PubThera - Premium natural skincare products featuring the world's most expensive prickly pear oil. Luxury certified products for exceptional skin care."
          }
        />
        <meta
          name="keywords"
          content={
            language === "ar"
              ? "زيت التين الشوكي, العناية بالبشرة, منتجات طبيعية, بب ثيرا, مستحضرات تجميل, العناية الفاخرة"
              : "prickly pear oil, skincare, natural products, PubThera, cosmetics, luxury skincare, anti-aging"
          }
        />
        <meta name="author" content="PubThera" />
        <meta
          property="og:title"
          content={
            language === "ar"
              ? "بب ثيرا - العناية المبتكرة"
              : "PubThera - Innovative Care"
          }
        />
        <meta
          property="og:description"
          content={
            language === "ar"
              ? "اكتشف منتجات العناية الطبيعية بالبشرة بزيت التين الشوكي الأغلى في العالم"
              : "Discover premium natural skincare products featuring the world's most expensive prickly pear oil"
          }
        />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="alternate icon" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/icon.svg" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#E03C31" />
        
        {/* Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "PubThera",
              "description": language === "ar" 
                ? "منتجات العناية الطبيعية بالبشرة بزيت التين الشوكي الأغلى في العالم"
                : "Premium natural skincare products featuring the world's most expensive prickly pear oil",
              "url": "https://pubthera.com",
              "logo": "https://pubthera.com/icon.svg",
              "image": "https://pubthera.com/icon.svg",
              "sameAs": [
                "https://www.instagram.com/pubthera/",
                "https://www.facebook.com/profile.php?id=61582317240917",
                "https://www.threads.com/@pubthera",
                "https://www.tiktok.com/@pubthera"
              ],
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+20-102-555-3030",
                "contactType": "customer service",
                "availableLanguage": ["Arabic", "English"]
              },
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "EG",
                "addressLocality": "Cairo"
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "PubThera Skincare Products",
                "itemListElement": [
                  {
                    "@type": "Product",
                    "name": "Prickly Pear - Facial Moisturizer For Oily Skin",
                    "description": "Lightweight moisturizer specially formulated for oily skin",
                    "image": "https://pubthera.com/serum.svg",
                    "offers": {
                      "@type": "Offer",
                      "price": "599",
                      "priceCurrency": "EGP",
                      "availability": "https://schema.org/InStock"
                    }
                  },
                  {
                    "@type": "Product", 
                    "name": "Prickly Pear - Body Lotion",
                    "description": "Nourishing body lotion with rare prickly pear oil",
                    "image": "https://pubthera.com/cleanser.svg",
                    "offers": {
                      "@type": "Offer",
                      "price": "399",
                      "priceCurrency": "EGP", 
                      "availability": "https://schema.org/InStock"
                    }
                  },
                  {
                    "@type": "Product",
                    "name": "Prickly Pear - Facial Moisturizer For Dry Skin", 
                    "description": "Rich intensive moisturizer for dry skin",
                    "image": "https://pubthera.com/moisturizer.svg",
                    "offers": {
                      "@type": "Offer",
                      "price": "399",
                      "priceCurrency": "EGP",
                      "availability": "https://schema.org/InStock"
                    }
                  }
                ]
              }
            })
          }}
        />
        
        <title>
          {language === "ar"
            ? "بب ثيرا - العناية المبتكرة"
            : "PubThera - Innovative Care"}
        </title>
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <LayoutContent>{children}</LayoutContent>
      </body>
    </html>
  );
}
