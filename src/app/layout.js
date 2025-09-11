'use client';

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from 'next/link';
import Image from "next/image";
import styles from "./page.module.css";
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { useState, useEffect } from 'react';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

function LayoutContent({ children }) {
  const { language, toggleLanguage, content } = useLanguage();
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleDropdown = (dropdownName) => {
    setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(`.${styles.navItem}`)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <div className="container">
          <nav className={styles.nav}>
            <div className={styles.logo}>
              <h1>Pub Thera</h1>
            </div>
            <div className={styles.navMenu}>
              <Link href="/">{content[language].nav.home}</Link>
              <a href="/about">{content[language].nav.about}</a>
              <div className={`${styles.navItem} ${activeDropdown === 'products' ? styles.active : ''}`} onClick={() => toggleDropdown('products')}>
                <a href="/products" onClick={(e) => e.preventDefault()}>{content[language].nav.products}</a>
                <div className={styles.dropdown}>
                  <div className={styles.dropdownContent}>
                    <div className={styles.dropdownColumn}>
                      <h4>By Category</h4>
                      <a href="/products#cleansers">Prickly Pear Cleanser</a>
                      <a href="/products#serums">Anti-Aging Serum</a>
                      <a href="/products#moisturizers">Luxury Moisturizer</a>
                      <a href="/products">All Products</a>
                    </div>
                    <div className={styles.dropdownColumn}>
                      <h4>By Skin Type</h4>
                      <a href="/products#normal">Normal Skin</a>
                      <a href="/products#dry">Dry Skin</a>
                      <a href="/products#oily">Oily Skin</a>
                      <a href="/products#sensitive">Sensitive Skin</a>
                    </div>
                    <div className={styles.dropdownColumn}>
                      <h4>Key Benefits</h4>
                      <a href="/blogs#anti-aging">Anti-Aging</a>
                      <a href="/blogs#hydration">Deep Hydration</a>
                      <a href="/blogs#regeneration">Skin Regeneration</a>
                      <a href="/products">Premium Care</a>
                    </div>
                  </div>
                </div>
              </div>
              <a href="/contact">{content[language].nav.contact}</a>
              <a href="/blogs">{content[language].nav.blogs}</a>
              <div className={styles.languageSwitcher}>
                <span className={styles.activeLanguage}>{language === 'en' ? 'EN' : 'AR'}</span>
                <span className={styles.separator}>|</span>
                <button onClick={toggleLanguage} className={styles.inactiveLanguage}>
                  {language === 'en' ? 'AR' : 'EN'}
                </button>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {children}
      </main>

      {/* WhatsApp Button */}
      <div className={styles.whatsappButton}>
        <a href="https://wa.me/201234567890" target="_blank" rel="noopener noreferrer" title="تواصل معنا عبر الواتس آب">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488"/>
          </svg>
        </a>
      </div>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerContent}>
            <div className={styles.footerSection}>
              <div className={styles.footerLogo}>
                <h3>Pub Thera</h3>
                <p>Premium skincare with ultra-rare prickly pear oil. Experience the luxury of nature&apos;s most precious ingredients.</p>
              </div>
            </div>
            <div className={styles.footerSection}>
              <h4>{content[language].footer.company}</h4>
              <a href="/about">{content[language].footer.aboutUs}</a>
              <a href="/blogs">{content[language].footer.blogs}</a>
              <a href="/blogs#benefits">{content[language].footer.benefits}</a>
              <a href="/products">{content[language].footer.premiumCare}</a>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>{content[language].footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <LanguageProvider>
          <LayoutContent>{children}</LayoutContent>
        </LanguageProvider>
      </body>
    </html>
  );
}
