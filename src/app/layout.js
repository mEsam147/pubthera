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
import { motion } from "framer-motion";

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
      <motion.div 
        className={styles.promoBanner}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="container">
          <motion.div 
            className={styles.promoContent}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <motion.span 
              className={styles.promoText}
              animate={{ 
                x: [0, 10, 0],
                textShadow: [
                  "0 0 0px rgba(255,255,255,0)",
                  "0 0 20px rgba(255,255,255,0.8)",
                  "0 0 0px rgba(255,255,255,0)"
                ]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut"
              }}
            >
              {language === "ar" 
                ? "توصيل مجاني لجميع الطلبات فوق 800 جنيه مصري" 
                : "Free delivery for all orders over 800 EGP"}
            </motion.span>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link href="/products" className={styles.promoLink}>
                {language === "ar" ? "تسوق الآن" : "Shop Now"}
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Header */}
      <motion.header 
        className={styles.header}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="container">
          <nav className={styles.nav}>
            <motion.div 
              className={styles.logo}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
              >
                <motion.span 
                  style={{ color: "#000000" }}
                  initial={{ x: -20 }}
                  animate={{ x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  Pub
                </motion.span>
                <motion.span 
                  style={{ color: "#E03C31" }}
                  initial={{ x: 20 }}
                  animate={{ x: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  Thera
                </motion.span>
              </motion.h1>
              <motion.div 
                className={styles.slogan}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
              >
                <span style={{ color: "#E03C31" }}>
                  {content[language].footer.companyInfo.tagline.part1}{" "}
                </span>
                <span style={{ color: "#000000" }}>
                  {" "}
                  {content[language].footer.companyInfo.tagline.part2}
                </span>
              </motion.div>
            </motion.div>
            {/* Desktop Navigation */}
            <motion.div 
              className={styles.navMenu}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {[
                { href: "/", text: content[language].nav.home },
                { href: "/about", text: content[language].nav.about },
                { href: "/products", text: content[language].nav.products },
                { href: "/contact", text: content[language].nav.contact },
                { href: "/blogs", text: content[language].nav.blogs }
              ].map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -2,
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.href === "/" || item.href === "/products" ? (
                    <Link href={item.href}>{item.text}</Link>
                  ) : (
                    <a href={item.href}>{item.text}</a>
                  )}
                </motion.div>
              ))}
            </motion.div>

            {/* Right Side Actions */}
            <motion.div 
              className={styles.headerActions}
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Link href="/cart" className={styles.cartLink}>
                  <motion.span
                    animate={{ 
                      rotate: getCartItemsCount() > 0 ? [0, -10, 10, -10, 0] : 0 
                    }}
                    transition={{ 
                      duration: 0.5,
                      repeat: getCartItemsCount() > 0 ? Infinity : 0,
                      repeatDelay: 2
                    }}
                  >
                    🛒
                  </motion.span>
                  {" "}
                  <motion.span 
                    className={styles.cartCount}
                    key={getCartItemsCount()}
                    initial={{ scale: 1.5 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  >
                    {getCartItemsCount()}
                  </motion.span>
                </Link>
              </motion.div>
              <motion.div 
                className={styles.languageSwitcher}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className={styles.activeLanguage}>
                  {language === "en" ? "EN" : "AR"}
                </span>
                <span className={styles.separator}>|</span>
                <motion.button
                  onClick={toggleLanguage}
                  className={styles.inactiveLanguage}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  {language === "en" ? "AR" : "EN"}
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Mobile Actions */}
            <motion.div 
              className={styles.mobileActions}
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Link href="/cart" className={styles.mobileCartIcon}>
                  <motion.span
                    animate={{ 
                      rotate: getCartItemsCount() > 0 ? [0, -15, 15, 0] : 0 
                    }}
                    transition={{ 
                      duration: 0.6,
                      repeat: getCartItemsCount() > 0 ? Infinity : 0,
                      repeatDelay: 3
                    }}
                  >
                    🛒
                  </motion.span>
                  {" "}
                  <motion.span 
                    className={styles.cartCount}
                    key={getCartItemsCount()}
                    initial={{ scale: 1.3 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {getCartItemsCount()}
                  </motion.span>
                </Link>
              </motion.div>
              <motion.button
                className={styles.mobileMenuBtn}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={mobileMenuOpen ? { rotate: 90 } : { rotate: 0 }}
                transition={{ duration: 0.3 }}
              >
                <motion.span
                  animate={mobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3 }}
                ></motion.span>
                <motion.span
                  animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.3 }}
                ></motion.span>
                <motion.span
                  animate={mobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3 }}
                ></motion.span>
              </motion.button>
            </motion.div>
            {/* Mobile Menu */}
            <motion.div
              className={`${styles.mobileMenu} ${
                mobileMenuOpen ? styles.mobileMenuOpen : ""
              }`}
              initial={false}
              animate={mobileMenuOpen ? "open" : "closed"}
              variants={{
                open: {
                  opacity: 1,
                  height: "auto",
                  transition: {
                    duration: 0.4,
                    ease: "easeOut",
                    staggerChildren: 0.1,
                    delayChildren: 0.1
                  }
                },
                closed: {
                  opacity: 0,
                  height: 0,
                  transition: {
                    duration: 0.3,
                    ease: "easeIn",
                    staggerChildren: 0.05,
                    staggerDirection: -1
                  }
                }
              }}
            >
              {[
                { href: "/", text: content[language].nav.home },
                { href: "/about", text: content[language].nav.about },
                { href: "/products", text: content[language].nav.products },
                { href: "/contact", text: content[language].nav.contact },
                { href: "/blogs", text: content[language].nav.blogs }
              ].map((item, index) => (
                <motion.div
                  key={item.href}
                  variants={{
                    open: {
                      opacity: 1,
                      x: 0,
                      transition: {
                        duration: 0.4,
                        ease: "easeOut"
                      }
                    },
                    closed: {
                      opacity: 0,
                      x: -20,
                      transition: {
                        duration: 0.2
                      }
                    }
                  }}
                  whileHover={{ 
                    x: 10, 
                    backgroundColor: "rgba(224, 60, 49, 0.1)",
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.href === "/" || item.href === "/products" ? (
                    <Link href={item.href} onClick={() => setMobileMenuOpen(false)}>
                      {item.text}
                    </Link>
                  ) : (
                    <a href={item.href} onClick={() => setMobileMenuOpen(false)}>
                      {item.text}
                    </a>
                  )}
                </motion.div>
              ))}
              {/* <Link
                href="/cart"
                onClick={() => setMobileMenuOpen(false)}
                className={styles.cartLink}
              >
                🛒{" "}
                <span className={styles.cartCount}>{getCartItemsCount()}</span>
              </Link> */}
              <motion.div 
                className={styles.languageSwitcher}
                variants={{
                  open: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.3, delay: 0.5 }
                  },
                  closed: {
                    opacity: 0,
                    y: -10,
                    transition: { duration: 0.2 }
                  }
                }}
                whileHover={{ scale: 1.02 }}
              >
                <span className={styles.activeLanguage}>
                  {language === "en" ? "EN" : "AR"}
                </span>
                <span className={styles.separator}>|</span>
                <motion.button
                  onClick={toggleLanguage}
                  className={styles.inactiveLanguage}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {language === "en" ? "AR" : "EN"}
                </motion.button>
              </motion.div>
            </motion.div>
          </nav>
        </div>
      </motion.header>

      {/* Main Content */}
      <main>{children}</main>

      {/* WhatsApp Button */}
      <motion.div 
        className={styles.whatsappButton}
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ 
          duration: 0.8, 
          delay: 2,
          type: "spring",
          stiffness: 200,
          damping: 15
        }}
        whileHover={{ 
          scale: 1.1, 
          rotate: [0, -10, 10, 0],
          transition: { duration: 0.5 }
        }}
        whileTap={{ scale: 0.9 }}
      >
        <motion.a
          href="https://wa.me/201234567890"
          target="_blank"
          rel="noopener noreferrer"
          title="تواصل معنا عبر الواتس أب"
          animate={{ 
            boxShadow: [
              "0 0 0 0 rgba(37, 211, 102, 0.7)",
              "0 0 0 10px rgba(37, 211, 102, 0)",
              "0 0 0 20px rgba(37, 211, 102, 0)"
            ]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 1
          }}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488" />
          </svg>
        </motion.a>
      </motion.div>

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
                  {/* <a
                    href="https://wa.me/201234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg
                      width="20"
                      height="20"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488" />
                    </svg>
                  </a>
                  <a href="tel:+201234567890">
                    <svg
                      width="20"
                      height="20"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                    </svg>
                  </a>
                  <a href="mailto:info@pubthera.com">
                    <svg
                      width="20"
                      height="20"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                  </a> */}

                  <Facebook
                    style={{ color: "#4267B2", width: "2rem", height: "2rem" }}
                  />
                  <Instagram
                    style={{ color: "#C13584", width: "2rem", height: "2rem" }}
                  />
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
              ? "بب ثيرا - العناية الفاخرة بالبشرة"
              : "PubThera - Premium Skincare"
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
                "https://www.facebook.com/pubthera",
                "https://www.instagram.com/pubthera",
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
                    "name": "Prickly Pear Oil Anti-Aging Serum",
                    "description": "Premium anti-aging serum with pure prickly pear oil",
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
                    "name": "Prickly Pear Oil Gentle Cleanser",
                    "description": "Gentle cleanser with nourishing prickly pear oil",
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
                    "name": "Prickly Pear Oil Luxury Moisturizer", 
                    "description": "Premium moisturizer with deep hydration",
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
            ? "بب ثيرا - العناية الفاخرة بالبشرة"
            : "PubThera - Premium Skincare"}
        </title>
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <LayoutContent>{children}</LayoutContent>
      </body>
    </html>
  );
}
