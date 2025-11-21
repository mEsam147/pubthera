"use client";

import { useState } from "react";
import { useCart } from "../contexts/CartContext";
import { useLanguage } from "../contexts/LanguageContext";
import styles from "./cart.module.css";
import Image from "next/image";
import { submitOrderToGoogleSheetsForm, validateOrderData } from "../utils/googleSheets";
import SimpleOrderConfirmation from "../components/SimpleOrderConfirmation";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, getCartTotal, clearCart } =
    useCart();
  const { language, content } = useLanguage();
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderForm, setOrderForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    deliveryArea: "",
    notes: "",
  });
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [showOrderConfirmation, setShowOrderConfirmation] = useState(false);
  const [confirmedCustomerName, setConfirmedCustomerName] = useState("");
  const [confirmedOrderData, setConfirmedOrderData] = useState(null);
  const [orderJustSubmitted, setOrderJustSubmitted] = useState(false);

  // Promo codes database
  const promoCodes = {
    WELCOME10: { type: "percentage", value: 10, description: "10% discount" },
    FREEDEL: { type: "freeDelivery", value: 0, description: "Free delivery" },
    SAVE50: { type: "fixed", value: 50, description: "50 EGP off" },
    SUMMER20: { type: "percentage", value: 20, description: "20% discount" },
    FIRST100: { type: "fixed", value: 100, description: "100 EGP off (FIRST100)" },
  };

  // Delivery areas configuration - Unified delivery fee of 65 EGP
  const deliveryAreas = {
    alSharqia: { fee: 65, nameEn: "Al Sharqia", nameAr: "الشرقية" },
    alexandria: { fee: 65, nameEn: "Alexandria", nameAr: "الإسكندرية" },
    aswan: { fee: 65, nameEn: "Aswan", nameAr: "أسوان" },
    asyut: { fee: 65, nameEn: "Asyut", nameAr: "أسيوط" },
    beheira: { fee: 65, nameEn: "Beheira", nameAr: "البحيرة" },
    baniSuef: { fee: 65, nameEn: "Bani Suef", nameAr: "بني سويف" },
    cairo: { fee: 65, nameEn: "Cairo", nameAr: "القاهرة" },
    dakahlia: { fee: 65, nameEn: "Dakahlia", nameAr: "الدقهلية" },
    damietta: { fee: 65, nameEn: "Damietta", nameAr: "دمياط" },
    faiyum: { fee: 65, nameEn: "Faiyum", nameAr: "الفيوم" },
    gharbia: { fee: 65, nameEn: "Gharbia", nameAr: "الغربية" },
    giza: { fee: 65, nameEn: "Giza", nameAr: "الجيزة" },
    helwan: { fee: 65, nameEn: "Helwan", nameAr: "حلوان" },
    ismailia: { fee: 65, nameEn: "Ismailia", nameAr: "الإسماعيلية" },
    kafrElSheikh: { fee: 65, nameEn: "Kafr el-Sheikh", nameAr: "كفر الشيخ" },
    luxor: { fee: 65, nameEn: "Luxor", nameAr: "الأقصر" },
    matrouh: { fee: 65, nameEn: "Matrouh", nameAr: "مطروح" },
    minya: { fee: 65, nameEn: "Minya", nameAr: "المنيا" },
    monufia: { fee: 65, nameEn: "Monufia", nameAr: "المنوفية" },
    newValley: { fee: 65, nameEn: "New Valley", nameAr: "الوادي الجديد" },
    northSinai: { fee: 65, nameEn: "North Sinai", nameAr: "شمال سيناء" },
    portSaid: { fee: 65, nameEn: "Port Said", nameAr: "بورسعيد" },
    qalyubia: { fee: 65, nameEn: "Qalyubia", nameAr: "القليوبية" },
    qena: { fee: 65, nameEn: "Qena", nameAr: "قنا" },
    redSea: { fee: 65, nameEn: "Red Sea", nameAr: "البحر الأحمر" },
    sixthOfOctober: { fee: 65, nameEn: "6th of October", nameAr: "6 أكتوبر" },
    sohag: { fee: 65, nameEn: "Sohag", nameAr: "سوهاج" },
    southSinai: { fee: 65, nameEn: "South Sinai", nameAr: "جنوب سيناء" },
    suez: { fee: 65, nameEn: "Suez", nameAr: "السويس" },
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

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    try {
      // Prepare order data
      const orderData = {
        ...orderForm,
        items,
        subtotal: getCartTotal(),
        deliveryFee: getDeliveryFee(),
        discount: getPromoDiscount(),
        total: getFinalTotal(),
        promoCode: appliedPromo?.code || null,
      };

      // Validate order data
      validateOrderData(orderData);

      // Submit to Google Sheets
      await submitOrderToGoogleSheetsForm(orderData);

      // Send confirmation email to customer
      try {
        const emailResponse = await fetch('/api/send-order-email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(orderData)
        });
        
        const emailResult = await emailResponse.json();
        if (emailResult.success) {
          console.log('Email sent successfully:', emailResult);
        } else {
          console.error('Email sending failed:', emailResult.error);
        }
      } catch (emailError) {
        console.error('Error sending email:', emailError);
        // Don't fail the order if email fails
      }

      // Save customer name and order data before clearing
      const customerName = orderData.name;
      
      // Store order data in sessionStorage to show in Thank You page
      sessionStorage.setItem('orderConfirmation', JSON.stringify({
        customerName,
        orderData,
        language
      }));
      
      // Clear cart
      clearCart();
      
      // Clear form
      setShowCheckout(false);
      setAppliedPromo(null);
      setOrderForm({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        deliveryArea: "",
        notes: "",
      });
      
      // Redirect to Thank You page
      window.location.href = '/thank-you';

    } catch (error) {
      console.error("Error submitting order:", error);
      setSubmitError(
        language === "ar"
          ? "حدث خطأ أثناء إرسال الطلب. الرجاء المحاولة مرة أخرى."
          : "Error submitting order. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0 && !orderJustSubmitted) {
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
                <label>{language === "ar" ? "البريد الإلكتروني" : "Email"} *</label>
                <input
                  type="email"
                  name="email"
                  value={orderForm.email}
                  onChange={handleInputChange}
                  placeholder={language === "ar" ? "أدخل بريدك الإلكتروني" : "Enter your email"}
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
                  {Object.entries(deliveryAreas).map(([key, area]) => (
                    <option key={key} value={key}>
                      {language === "ar" ? area.nameAr : area.nameEn}
                    </option>
                  ))}
                </select>
                {orderForm.deliveryArea && (
                  <div className={styles.deliveryFeeNote}>
                    {language === "ar" ? "رسوم التوصيل:" : "Delivery fee:"}{" "}
                    {getDeliveryFee()} {language === "ar" ? "جنيه" : "EGP"}
                    {getDeliveryFee() === 0 && getCartTotal() > 800 && (
                      <div className={styles.freeDeliveryHint}>
                        {language === "ar" 
                          ? "🎉 توصيل مجاني! طلبك تعدى 800 جنيه" 
                          : "🎉 Free delivery! Your order exceeds 800 EGP"}
                      </div>
                    )}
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

              {/* Error Message */}
              {submitError && (
                <div className={styles.errorMessage}>
                  <p style={{ color: '#E03C31', textAlign: 'center', margin: '1rem 0' }}>
                    {submitError}
                  </p>
                </div>
              )}

              <div className={styles.formActions}>
                <button
                  type="button"
                  onClick={() => setShowCheckout(false)}
                  className="btn btn-secondary"
                  disabled={isSubmitting}
                >
                  {content[language].cart.form.cancel}
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting 
                    ? (language === "ar" ? "جاري الإرسال..." : "Submitting...")
                    : content[language].cart.form.submitOrder
                  }
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Order Confirmation Modal */}
      <SimpleOrderConfirmation
        isVisible={showOrderConfirmation}
        onClose={() => {
          console.log('Closing order confirmation');
          setShowOrderConfirmation(false);
          setOrderJustSubmitted(false);
          setConfirmedOrderData(null);
          // Clear cart when modal is closed with small delay
          setTimeout(() => {
            clearCart();
          }, 300);
        }}
        language={language}
        customerName={confirmedCustomerName}
        orderData={confirmedOrderData}
      />
    </div>
  );
}
