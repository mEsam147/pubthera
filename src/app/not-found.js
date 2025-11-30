"use client";

import Link from "next/link";
import { useLanguage } from "./contexts/LanguageContext";
import styles from "./not-found.module.css";

export default function NotFound() {
  const { language, content } = useLanguage();

  return (
    <div className={styles.notFoundContainer}>
      <div className={styles.notFoundContent}>
        <h1 className={styles.errorCode}>404</h1>
        <h2 className={styles.errorTitle}>
          {language === "ar" ? " حالياً الصفحة غير موجودة" : "Page Not Found"}
        </h2>
        <p className={styles.errorDescription}>
          {language === "ar"
            ? "عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها."
            : "Sorry, the page you are looking for does not exist or has been moved."}
        </p>
        
        <div className={styles.suggestions}>
          <h3>
            {language === "ar" ? "جرب هذه الروابط:" : "Try these links:"}
          </h3>
          <div className={styles.linkGrid}>
            <Link href="/" className={styles.suggestedLink}>
              <span className={styles.linkIcon}>🏠</span>
              <span>{language === "ar" ? "الصفحة الرئيسية" : "Home"}</span>
            </Link>
            <Link href="/products" className={styles.suggestedLink}>
              <span className={styles.linkIcon}>🛍️</span>
              <span>{language === "ar" ? "المنتجات" : "Products"}</span>
            </Link>
            <Link href="/about" className={styles.suggestedLink}>
              <span className={styles.linkIcon}>ℹ️</span>
              <span>{language === "ar" ? "من نحن" : "About Us"}</span>
            </Link>
            <Link href="/contact" className={styles.suggestedLink}>
              <span className={styles.linkIcon}>📞</span>
              <span>{language === "ar" ? "اتصل بنا" : "Contact"}</span>
            </Link>
          </div>
        </div>

        <Link href="/" className={styles.homeButton}>
          {language === "ar" ? "العودة للرئيسية" : "Back to Home"}
        </Link>
      </div>
    </div>
  );
}
