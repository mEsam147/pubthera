"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLanguage } from "../contexts/LanguageContext";
import SimpleOrderConfirmation from "../components/SimpleOrderConfirmation";
import styles from "./thank-you.module.css";

export default function ThankYou() {
  const router = useRouter();
  const { language, content } = useLanguage();
  const [showOrderConfirmation, setShowOrderConfirmation] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [customerName, setCustomerName] = useState("");

  useEffect(() => {
    // Scroll to top when page loads
    window.scrollTo(0, 0);
    
    // Check if there's order confirmation data in sessionStorage
    const orderConfirmationData = sessionStorage.getItem('orderConfirmation');
    if (orderConfirmationData) {
      try {
        const data = JSON.parse(orderConfirmationData);
        setCustomerName(data.customerName);
        setOrderData(data.orderData);
        setShowOrderConfirmation(true);
        
        // Clear the sessionStorage after reading
        sessionStorage.removeItem('orderConfirmation');
      } catch (error) {
        console.error('Error parsing order confirmation data:', error);
      }
    }
  }, []);

  const thankYouContent = {
    ar: {
      title: "شكراً لك! 🎉",
      subtitle: "تم استلام طلبك بنجاح",
      continueShopping: "متابعة التسوق",
      backToHome: "العودة للرئيسية"
    },
    en: {
      title: "Thank You! 🎉",
      subtitle: "Your order has been received successfully",
      continueShopping: "Continue Shopping",
      backToHome: "Back to Home"
    }
  };

  const currentContent = thankYouContent[language] || thankYouContent.en;

  return (
    <div className={styles.thankYouPage} dir={language === "ar" ? "rtl" : "ltr"}>
      <div className="container">
        <div className={styles.content}>
          {/* Success Icon */}
          <div className={styles.successIcon}>
            <span className={styles.checkmark}>✓</span>
          </div>

          {/* Main Content */}
          <h1 className={styles.title}>{currentContent.title}</h1>
          <p className={styles.subtitle}>{currentContent.subtitle}</p>

          {/* Action Buttons */}
          <div className={styles.actionButtons}>
            <Link href="/products" className={styles.primaryBtn}>
              {currentContent.continueShopping}
            </Link>
            <Link href="/" className={styles.secondaryBtn}>
              {currentContent.backToHome}
            </Link>
          </div>
        </div>
      </div>

      {/* Order Confirmation Modal */}
      <SimpleOrderConfirmation
        isVisible={showOrderConfirmation}
        onClose={() => setShowOrderConfirmation(false)}
        language={language}
        customerName={customerName}
        orderData={orderData}
      />
    </div>
  );
}
