import styles from '../../app/cart/cart.module.css'

export default function CheckoutForm({
  orderForm,
  handleInputChange,
  deliveryAreas,
  language,
  content,
  promoCode,
  setPromoCode,
  handleApplyPromo,
  appliedPromo,
  handleRemovePromo,
  promoError,
  getDeliveryFee,
  getCartTotal,
}) {
  return (
    <>
      <div className={styles.formGroup}>
        <label>{content[language].cart.form.name} *</label>
        <input
          type="text"
          name="name"
          value={orderForm.name}
          onChange={handleInputChange}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label>{language === 'ar' ? 'البريد الإلكتروني' : 'Email'} *</label>
        <input
          type="email"
          name="email"
          value={orderForm.email}
          onChange={handleInputChange}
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
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label>{content[language].cart.form.address} *</label>
        <textarea
          name="address"
          value={orderForm.address}
          onChange={handleInputChange}
          rows="3"
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label>{language === 'ar' ? 'منطقة التوصيل' : 'Delivery Area'} *</label>
        <select
          name="deliveryArea"
          value={orderForm.deliveryArea}
          onChange={handleInputChange}
          required
          className={styles.deliverySelect}
        >
          <option value="">{language === 'ar' ? 'اختر منطقة التوصيل' : 'Select area'}</option>
          {Object.entries(deliveryAreas).map(([key, area]) => (
            <option key={key} value={key}>
              {language === 'ar' ? area.nameAr : area.nameEn}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.promoCodeSection}>
        <h3>{language === 'ar' ? 'كود الخصم' : 'Promo Code'}</h3>
        {!appliedPromo ? (
          <div className={styles.promoCodeInput}>
            <input
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
              placeholder={language === 'ar' ? 'أدخل الكود' : 'Code'}
            />
            <button type="button" onClick={handleApplyPromo} className={styles.applyPromoBtn}>
              {language === 'ar' ? 'تطبيق' : 'Apply'}
            </button>
          </div>
        ) : (
          <div className={styles.appliedPromo}>
            <span>🎉 {appliedPromo.code}</span>
            <button type="button" onClick={handleRemovePromo}>
              ✕
            </button>
          </div>
        )}
        {promoError && <p className={styles.promoError}>{promoError}</p>}
      </div>
    </>
  )
}
