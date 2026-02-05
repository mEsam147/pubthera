import Image from 'next/image'
import styles from '../../app/cart/cart.module.css'

export default function CartItem({ item, language, content, onUpdateQuantity, onRemove }) {
  return (
    <div className={styles.cartItem}>
      <div className={styles.itemImage}>
        <Image src={item.image || '/cleanser.svg'} alt={item.name} width={80} height={80} />
      </div>
      <div className={styles.itemDetails}>
        <h3>{language === 'ar' ? item.nameAr || item.name : item.name}</h3>
        <p className={styles.itemPrice}>
          {content[language].cart.price}: {item.price} {language === 'ar' ? 'جنيه' : 'EGP'}
        </p>
      </div>
      <div className={styles.quantityControls}>
        <button
          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
          className={styles.quantityBtn}
        >
          -
        </button>
        <span className={styles.quantity}>{item.quantity}</span>
        <button
          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          className={styles.quantityBtn}
        >
          +
        </button>
      </div>
      <div className={styles.itemTotal}>
        {item.price * item.quantity} {language === 'ar' ? 'جنيه' : 'EGP'}
      </div>
      <button onClick={() => onRemove(item.id)} className={styles.removeBtn}>
        🗑️
      </button>
    </div>
  )
}
