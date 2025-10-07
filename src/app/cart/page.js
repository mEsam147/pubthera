"use client";

import { useState } from "react";
import { useCart } from "../contexts/CartContext";
import { useLanguage } from "../contexts/LanguageContext";
import styles from "./cart.module.css";
import Image from "next/image";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, getCartTotal, clearCart } =
    useCart();
  const { language, content } = useLanguage();
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderForm, setOrderForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    deliveryArea: "",
    notes: "",
  });
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");

  // Promo codes database
  const promoCodes = {
    WELCOME10: { type: "percentage", value: 10, description: "10% discount" },
    FREEDEL: { type: "freeDelivery", value: 0, description: "Free delivery" },
    SAVE50: { type: "fixed", value: 50, description: "50 EGP off" },
    SUMMER20: { type: "percentage", value: 20, description: "20% discount" },
  };

  // Delivery areas configuration
  const deliveryAreas = {
    cairo: { fee: 60, nameEn: "Cairo", nameAr: "القاهرة" },
    giza: { fee: 60, nameEn: "Giza", nameAr: "الجيزة" },
    alexandria: { fee: 70, nameEn: "Alexandria", nameAr: "الإسكندرية" },
    waghBahry: { fee: 70, nameEn: "Wagh Bahry", nameAr: "وجه بحري" },
    fayoum: { fee: 70, nameEn: "Fayoum", nameAr: "الفيوم" },
    baniSuef: { fee: 70, nameEn: "Bani Suef", nameAr: "بني سويف" },
    upperEgypt: { fee: 90, nameEn: "Upper Egypt", nameAr: "وجه قبلي" },
  };

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleInputChange = (e) => {
    setOrderForm({
      ...orderForm,
      [e.target.name]: e.target.value,
    });
  };

  // Calculate delivery fee based on selected area
  const getDeliveryFee = () => {
    if (!orderForm.deliveryArea || !deliveryAreas[orderForm.deliveryArea]) {
      return 0;
    }

    // Check if promo code provides free delivery
    if (appliedPromo && appliedPromo.type === "freeDelivery") {
      return 0;
    }

    // Free shipping if cart total is more than 800 EGP
    const subtotal = getCartTotal();
    if (subtotal > 800) {
      return 0;
    }

    return deliveryAreas[orderForm.deliveryArea].fee;
  };

  // Calculate discount from promo code
  const getPromoDiscount = () => {
    if (!appliedPromo) return 0;

    const subtotal = getCartTotal();

    if (appliedPromo.type === "percentage") {
      return Math.round((subtotal * appliedPromo.value) / 100);
    } else if (appliedPromo.type === "fixed") {
      return appliedPromo.value;
    }

    return 0;
  };

  // Calculate final total
  const getFinalTotal = () => {
    const subtotal = getCartTotal();
    const deliveryFee = getDeliveryFee();
    const discount = getPromoDiscount();

    return Math.max(0, subtotal + deliveryFee - discount);
  };

  // Handle promo code application
  const handleApplyPromo = () => {
    const code = promoCode.trim().toUpperCase();

    if (!code) {
      setPromoError(
        language === "ar"
          ? "الرجاء إدخال كود الخصم"
          : "Please enter a promo code"
      );
      return;
    }

    if (promoCodes[code]) {
      setAppliedPromo({ ...promoCodes[code], code });
      setPromoError("");
      setPromoCode("");
    } else {
      setPromoError(
        language === "ar" ? "كود الخصم غير صالح" : "Invalid promo-code"
      );
      setAppliedPromo(null);
    }
  };

  // Remove applied promo code
  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoError("");
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();

    // Validate required fields
    if (
      !orderForm.name ||
      !orderForm.phone ||
      !orderForm.address ||
      !orderForm.city ||
      !orderForm.deliveryArea
    ) {
      alert(
        language === "ar"
          ? "الرجاء ملء جميع الحقول المطلوبة"
          : "Please fill all required fields"
      );
      return;
    }

    // Here you would typically send the order to your backend
    const orderData = {
      ...orderForm,
      items,
      subtotal: getCartTotal(),
      deliveryFee: getDeliveryFee(),
      discount: getPromoDiscount(),
      total: getFinalTotal(),
      promoCode: appliedPromo?.code || null,
    };

    console.log("Order submitted:", orderData);
    alert(
      language === "ar"
        ? "تم إرسال طلبك بنجاح!"
        : "Order submitted successfully!"
    );
    clearCart();
    setShowCheckout(false);
    setAppliedPromo(null);
    setOrderForm({
      name: "",
      phone: "",
      address: "",
      city: "",
      deliveryArea: "",
      notes: "",
    });
  };

  if (items.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <div className="container">
          <div className={styles.emptyCartContent}>
            <h1>🛒 {content[language].cart.emptyCart}</h1>
            <p>{content[language].cart.emptyCartMessage}</p>
            <a href="/products" className="btn btn-primary">
              {content[language].cart.continueShopping}
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cartPage}>
      <div className="container">
        {!showCheckout ? (
          <>
            <div className={styles.cartItems}>
              {items.map((item) => (
                <div key={item.id} className={styles.cartItem}>
                  <div className={styles.itemImage}>
                    <Image
                      src={item.image || "/cleanser.svg"}
                      alt={item.name}
                      width={80}
                      height={80}
                    />
                  </div>
                  <div className={styles.itemDetails}>
                    <h3>
                      {language === "ar" ? item.nameAr || item.name : item.name}
                    </h3>
                    <p className={styles.itemPrice}>
                      {content[language].cart.price}: {item.price}{" "}
                      {language === "ar" ? "جنيه" : "EGP"}
                    </p>
                  </div>
                  <div className={styles.quantityControls}>
                    <button
                      onClick={() =>
                        handleQuantityChange(item.id, item.quantity - 1)
                      }
                      className={styles.quantityBtn}
                    >
                      -
                    </button>
                    <span className={styles.quantity}>{item.quantity}</span>
                    <button
                      onClick={() =>
                        handleQuantityChange(item.id, item.quantity + 1)
                      }
                      className={styles.quantityBtn}
                    >
                      +
                    </button>
                  </div>
                  <div className={styles.itemTotal}>
                    {item.price * item.quantity}{" "}
                    {language === "ar" ? "جنيه" : "EGP"}
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className={styles.removeBtn}
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>

            <div className={styles.cartSummary}>
              <div className={styles.total}>
                <h3>
                  {content[language].cart.total}: {getCartTotal()}{" "}
                  {language === "ar" ? "جنيه" : "EGP"}
                </h3>
                <p className={styles.codNote}>
                  {content[language].cart.codAvailable}
                </p>
              </div>
              <div className={styles.cartActions}>
                <button onClick={clearCart} className="btn btn-secondary">
                  {content[language].cart.clearCart}
                </button>
                <button
                  onClick={() => setShowCheckout(true)}
                  className="btn btn-primary"
                >
                  {content[language].cart.checkout}
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className={styles.checkoutForm}>
            <h2>{content[language].cart.form.title}</h2>
            <form onSubmit={handleSubmitOrder}>
              <div className={styles.formGroup}>
                <label>{content[language].cart.form.name} *</label>
                <input
                  type="text"
                  name="name"
                  value={orderForm.name}
                  onChange={handleInputChange}
                  placeholder={content[language].cart.form.namePlaceholder}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>{content[language].cart.form.phone} *</label>
                <input
                  type="tel"
                  name="phone"
                  value={orderForm.phone}
                  onChange={handleInputChange}
                  placeholder={content[language].cart.form.phonePlaceholder}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>{content[language].cart.form.address} *</label>
                <textarea
                  name="address"
                  value={orderForm.address}
                  onChange={handleInputChange}
                  placeholder={content[language].cart.form.addressPlaceholder}
                  rows="3"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>{content[language].cart.form.city} *</label>
                <input
                  type="text"
                  name="city"
                  value={orderForm.city}
                  onChange={handleInputChange}
                  placeholder={
                    language === "ar" ? "أدخل المدينة" : "Enter city"
                  }
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>
                  {language === "ar" ? "منطقة التوصيل" : "Delivery Area"} *
                </label>
                <select
                  name="deliveryArea"
                  value={orderForm.deliveryArea}
                  onChange={handleInputChange}
                  required
                  className={styles.deliverySelect}
                >
                  <option value="">
                    {language === "ar"
                      ? "اختر منطقة التوصيل"
                      : "Select delivery area"}
                  </option>
                  <option value="cairo">
                    {language === "ar" ? "القاهرة" : "Cairo"} - 60{" "}
                    {language === "ar" ? "جنيه" : "EGP"}
                  </option>
                  <option value="giza">
                    {language === "ar" ? "الجيزة" : "Giza"} - 60{" "}
                    {language === "ar" ? "جنيه" : "EGP"}
                  </option>
                  <option value="alexandria">
                    {language === "ar" ? "الإسكندرية" : "Alexandria"} - 70{" "}
                    {language === "ar" ? "جنيه" : "EGP"}
                  </option>
                  <option value="waghBahry">
                    {language === "ar" ? "وجه بحري" : "Wagh Bahry"} - 70{" "}
                    {language === "ar" ? "جنيه" : "EGP"}
                  </option>
                  <option value="fayoum">
                    {language === "ar" ? "الفيوم" : "Fayoum"} - 70{" "}
                    {language === "ar" ? "جنيه" : "EGP"}
                  </option>
                  <option value="baniSuef">
                    {language === "ar" ? "بني سويف" : "Bani Suef"} - 70{" "}
                    {language === "ar" ? "جنيه" : "EGP"}
                  </option>
                  <option value="upperEgypt">
                    {language === "ar" ? "وجه قبلي (صعيد مصر)" : "Upper Egypt"}{" "}
                    - 90 {language === "ar" ? "جنيه" : "EGP"}
                  </option>
                </select>
                {orderForm.deliveryArea && (
                  <div className={styles.deliveryFeeNote}>
                    {language === "ar" ? "رسوم التوصيل:" : "Delivery fee:"}{" "}
                    {getDeliveryFee()} {language === "ar" ? "جنيه" : "EGP"}
                  </div>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>{content[language].cart.form.notes}</label>
                <textarea
                  name="notes"
                  value={orderForm.notes}
                  onChange={handleInputChange}
                  placeholder={content[language].cart.form.notesPlaceholder}
                  rows="2"
                />
              </div>

              {/* Promo Code Section */}
              <div className={styles.promoCodeSection}>
                <h3>{language === "ar" ? "كود الخصم" : "Promo Code"}</h3>
                {!appliedPromo ? (
                  <div className={styles.promoCodeInput}>
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) =>
                        setPromoCode(e.target.value.toUpperCase())
                      }
                      placeholder={
                        language === "ar"
                          ? "أدخل كود الخصم"
                          : "Enter promo code"
                      }
                      className={styles.promoInput}
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className={styles.applyPromoBtn}
                    >
                      {language === "ar" ? "تطبيق" : "Apply"}
                    </button>
                  </div>
                ) : (
                  <div className={styles.appliedPromo}>
                    <div className={styles.promoDetails}>
                      <span className={styles.promoCode}>
                        🎉 {appliedPromo.code}
                      </span>
                      <span className={styles.promoDescription}>
                        {appliedPromo.description}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemovePromo}
                      className={styles.removePromoBtn}
                    >
                      ✕
                    </button>
                  </div>
                )}
                {promoError && (
                  <p className={styles.promoError}>{promoError}</p>
                )}
              </div>

              <div className={styles.orderSummary}>
                <h3>{content[language].cart.orderSummary}:</h3>
                {items.map((item) => (
                  <div key={item.id} className={styles.orderItem}>
                    <span>
                      {language === "ar" ? item.nameAr || item.name : item.name}{" "}
                      × {item.quantity}
                    </span>
                    <span>
                      {item.price * item.quantity}{" "}
                      {language === "ar" ? "جنيه" : "EGP"}
                    </span>
                  </div>
                ))}

                <div className={styles.orderItem}>
                  <span>
                    {language === "ar" ? "المجموع الفرعي:" : "Subtotal:"}
                  </span>
                  <span>
                    {getCartTotal()} {language === "ar" ? "جنيه" : "EGP"}
                  </span>
                </div>

                {orderForm.deliveryArea && (
                  <div className={styles.orderItem}>
                    <span>
                      {language === "ar" ? "رسوم التوصيل:" : "Delivery Fee:"}
                    </span>
                    <span
                      className={
                        appliedPromo?.type === "freeDelivery"
                          ? styles.freeDelivery
                          : ""
                      }
                    >
                      {appliedPromo?.type === "freeDelivery" ? (
                        <>
                          <s>{deliveryAreas[orderForm.deliveryArea].fee}</s>{" "}
                          {language === "ar" ? "مجاناً" : "FREE"}
                        </>
                      ) : (
                        `${getDeliveryFee()} ${
                          language === "ar" ? "جنيه" : "EGP"
                        }`
                      )}
                    </span>
                  </div>
                )}

                {appliedPromo && getPromoDiscount() > 0 && (
                  <div className={`${styles.orderItem} ${styles.discountItem}`}>
                    <span>{language === "ar" ? "الخصم:" : "Discount:"}</span>
                    <span className={styles.discountAmount}>
                      -{getPromoDiscount()} {language === "ar" ? "جنيه" : "EGP"}
                    </span>
                  </div>
                )}

                <div className={styles.orderTotal}>
                  <strong>
                    {content[language].cart.total}: {getFinalTotal()}{" "}
                    {language === "ar" ? "جنيه" : "EGP"}
                  </strong>
                </div>
                <p className={styles.paymentNote}>
                  {content[language].cart.codPayment}
                </p>
              </div>

              <div className={styles.formActions}>
                <button
                  type="button"
                  onClick={() => setShowCheckout(false)}
                  className="btn btn-secondary"
                >
                  {content[language].cart.form.cancel}
                </button>
                <button type="submit" className="btn btn-primary">
                  {content[language].cart.form.submitOrder}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
