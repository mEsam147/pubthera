"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import styles from "./CartNotification.module.css";
import Image from "next/image";

export default function CartNotification({ 
  isVisible, 
  onClose, 
  product, 
  quantity = 1 
}) {
  const { language } = useLanguage();

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000); // Auto close after 3 seconds

      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <>
      {isVisible && (
        <div
          className={styles.notificationOverlay}
          onClick={onClose}
        >
          <div
            className={styles.notificationCard}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Success Icon */}
            <div className={styles.successIcon}>
              <div>
                ✓
              </div>
            </div>

            {/* Product Info */}
            <div className={styles.productInfo}>
              <div className={styles.productImage}>
                <Image
                  src={product?.image || "/cleanser.svg"}
                  alt={product?.name || "Product"}
                  width={60}
                  height={60}
                />
              </div>
              <div className={styles.productDetails}>
                <h3>
                  {language === "ar" 
                    ? product?.nameAr || product?.name 
                    : product?.name}
                </h3>
                {/* <p>
                  {language === "ar" ? "اللون:" : "Color:"} {product?.color || "olive green"}
                </p> */}
              </div>
            </div>

            {/* Message */}
            <div className={styles.message}>
              {language === "ar" 
                ? "تم إضافة المنتج إلى السلة" 
                : "Item added to your cart"}
            </div>

            {/* Action Buttons */}
            <div className={styles.actionButtons}>
              <button
                className={styles.viewCartBtn}
                onClick={() => {
                  window.location.href = "/cart";
                }}
              >
                {language === "ar" ? `عرض السلة (${quantity})` : `View cart (${quantity})`}
              </button>
              
              <button
                className={styles.continueBtn}
                onClick={onClose}
              >
                {language === "ar" ? "متابعة التسوق" : "Continue shopping"}
              </button>
            </div>

            {/* Close Button */}
            <button className={styles.closeBtn} onClick={onClose}>
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}
