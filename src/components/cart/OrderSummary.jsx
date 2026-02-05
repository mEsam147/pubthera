import styles from '../../app/cart/cart.module.css'

export default function OrderSummary({
  items,
  language,
  content,
  subtotal,
  deliveryFee,
  discount,
  total,
  appliedPromo,
  deliveryAreaName,
}) {
  return (
    <div className={styles.orderSummary}>
      <h3>{content[language].cart.orderSummary}:</h3>
      {items.map((item) => (
        <div key={item.id} className={styles.orderItem}>
          <span>
            {language === 'ar' ? item.nameAr || item.name : item.name} × {item.quantity}
          </span>
          <span>
            {item.price * item.quantity} {language === 'ar' ? 'جنيه' : 'EGP'}
          </span>
        </div>
      ))}

      <div className={styles.orderItem}>
        <span>{language === 'ar' ? 'المجموع الفرعي:' : 'Subtotal:'}</span>
        <span>
          {subtotal} {language === 'ar' ? 'جنيه' : 'EGP'}
        </span>
      </div>

      {deliveryAreaName && (
        <div className={styles.orderItem}>
          <span>{language === 'ar' ? 'رسوم التوصيل:' : 'Delivery Fee:'}</span>
          <span className={appliedPromo?.type === 'freeDelivery' ? styles.freeDelivery : ''}>
            {appliedPromo?.type === 'freeDelivery' ? (
              <>{language === 'ar' ? 'مجاناً' : 'FREE'}</>
            ) : (
              `${deliveryFee} ${language === 'ar' ? 'جنيه' : 'EGP'}`
            )}
          </span>
        </div>
      )}

      {discount > 0 && (
        <div className={`${styles.orderItem} ${styles.discountItem}`}>
          <span>{language === 'ar' ? 'الخصم:' : 'Discount:'}</span>
          <span className={styles.discountAmount}>
            -{discount} {language === 'ar' ? 'جنيه' : 'EGP'}
          </span>
        </div>
      )}

      <div className={styles.orderTotal}>
        <strong>
          {content[language].cart.total}: {total} {language === 'ar' ? 'جنيه' : 'EGP'}
        </strong>
      </div>
      <p className={styles.paymentNote}>{content[language].cart.codPayment}</p>
    </div>
  )
}
