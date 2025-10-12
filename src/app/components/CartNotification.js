"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={styles.notificationOverlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.notificationCard}
            initial={{ scale: 0.8, y: 50, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.8, y: 50, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Success Icon */}
            <div className={styles.successIcon}>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 400 }}
              >
                ✓
              </motion.div>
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
                <p>
                  {language === "ar" ? "اللون:" : "Color:"} {product?.color || "olive green"}
                </p>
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
              <motion.button
                className={styles.viewCartBtn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  window.location.href = "/cart";
                }}
              >
                {language === "ar" ? `عرض السلة (${quantity})` : `View cart (${quantity})`}
              </motion.button>
              
              <motion.button
                className={styles.continueBtn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
              >
                {language === "ar" ? "متابعة التسوق" : "Continue shopping"}
              </motion.button>
            </div>

            {/* Close Button */}
            <button className={styles.closeBtn} onClick={onClose}>
              ✕
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
