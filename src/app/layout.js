"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./components/animations.css";
import Script from "next/script";
import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";
import { LanguageProvider, useLanguage } from "./contexts/LanguageContext";
import { CartProvider } from "./contexts/CartContext";
import { useState, useEffect, useRef } from "react";
import { useCart } from "./contexts/CartContext";
import { Facebook, Instagram, MessageCircle } from "lucide-react";
import { FaTiktok, FaThreads, FaWhatsapp } from "react-icons/fa6";
import { siteMetadata, generateOrganizationSchema, generateWebsiteSchema, generateLocalBusinessSchema } from "./lib/metadata";
import { usePathname } from "next/navigation";
import { posts } from "./blogs/postsData";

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
                ? " توصيل مجاني لجميع الطلبات فوق 800 جنيه مصري" 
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
              <div className={styles.brandName}>
                <span style={{ color: "#000000" }}>
                  Pub
                </span>
                <span style={{ color: "#E03C31" }}>
                  Thera
                </span>
              </div>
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
          <FaWhatsapp size={30} color="white" />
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
                    <FaThreads
                      style={{ color: "#ffffff", width: "2rem", height: "2rem" }}
                    />
                  </a>
                  <a
                    href="https://www.tiktok.com/@pubthera"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                  >
                    <FaTiktok
                      style={{ color: "#ffffff", width: "2rem", height: "2rem" }}
                    />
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
  const pathname = usePathname();
  const hasTrackedRef = useRef(false);

  useEffect(() => {
    if (hasTrackedRef.current) {
      if (typeof window !== "undefined") {
        if (window.fbq) {
          window.fbq("track", "PageView");
        }
        if (window.ttq && typeof window.ttq.page === "function") {
          window.ttq.page();
        }
      }
    } else {
      hasTrackedRef.current = true;
    }
  }, [pathname]);

  // Dynamic metadata based on current route
  const isBlogPost = pathname && pathname.startsWith("/blogs/") && pathname.split("/").length === 3;
  const slug = isBlogPost ? pathname.split("/")[2] : null;
  const post = slug ? posts.find((p) => p.slug === slug) : null;

  const metaTitle = post
    ? `${post.title[language]} | PubThera`
    : siteMetadata.title[language];
  const metaDescription = post
    ? (post.metaDescription?.[language] || post.excerpt?.[language] || siteMetadata.description[language])
    : siteMetadata.description[language];
  const canonicalUrl = `${siteMetadata.siteUrl}${pathname || ""}`;
  const ogType = post ? "article" : "website";

  return (
    <html
      lang={language === "ar" ? "ar" : "en"}
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        
        {/* Primary Meta Tags */}
        <meta
          name="description"
          content={metaDescription}
        />
        <meta
          name="keywords"
          content={siteMetadata.keywords[language]}
        />
        <meta name="author" content={siteMetadata.author} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <meta name="google-site-verification" content="jsmfTTeJag4waLc0Onw7i65td3BT_QQoZJ85K3dAVrQ" />
        
        {/* Hreflang Tags for Multi-language */}
        <link rel="alternate" hrefLang="en" href={siteMetadata.siteUrl} />
        <link rel="alternate" hrefLang="ar" href={siteMetadata.siteUrl} />
        <link rel="alternate" hrefLang="x-default" href={siteMetadata.siteUrl} />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content={ogType} />
        <meta property="og:url" content={canonicalUrl} />
        <meta
          property="og:title"
          content={metaTitle}
        />
        <meta
          property="og:description"
          content={metaDescription}
        />
        <meta property="og:image" content={`${siteMetadata.siteUrl}${siteMetadata.image}`} />
        <meta property="og:image:secure_url" content={`${siteMetadata.siteUrl}${siteMetadata.image}`} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:alt" content={metaTitle} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content={siteMetadata.siteName} />
        <meta property="og:locale" content={siteMetadata.locale[language]} />
        
        {/* Social Media Profiles */}
        <meta property="og:see_also" content={siteMetadata.social.facebook} />
        <meta property="og:see_also" content={siteMetadata.social.instagram} />
        <meta property="og:see_also" content={siteMetadata.social.tiktok} />
        <meta property="og:see_also" content={siteMetadata.social.threads} />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={canonicalUrl} />
        <meta
          name="twitter:title"
          content={metaTitle}
        />
        <meta
          name="twitter:description"
          content={metaDescription}
        />
        <meta name="twitter:image" content={`${siteMetadata.siteUrl}${siteMetadata.image}`} />
        <meta name="twitter:image:alt" content={metaTitle} />
        <meta name="twitter:creator" content={siteMetadata.twitterHandle} />
        <meta name="twitter:site" content={siteMetadata.twitterHandle} />
        
        {/* Additional Meta Tags */}
        <meta name="format-detection" content="telephone=no" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="PubThera" />
        
        {/* Icons & Manifest */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="alternate icon" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/icon.svg" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#E03C31" />
        
        {/* Schema Markup - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateOrganizationSchema(language))
          }}
        />
        
        {/* Schema Markup - Website */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateWebsiteSchema(language))
          }}
        />
        
        {/* Schema Markup - Local Business */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateLocalBusinessSchema(language))
          }}
        />
        
        <Script id="fb-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '4174574846146317');
fbq('track', 'PageView');`}
        </Script>

        <Script id="tiktok-pixel" strategy="afterInteractive">
          {`!function (w, d, t) {
  w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(
var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script")
;n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};

ttq.load('D4IPCMBC77U1VUV8OGG0');
ttq.page();}(window, document, 'ttq');`}
        </Script>

        <title>{metaTitle}</title>
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=4174574846146317&ev=PageView&noscript=1" />`,
          }}
        />
        <LayoutContent>{children}</LayoutContent>
      </body>
    </html>
  );
}
