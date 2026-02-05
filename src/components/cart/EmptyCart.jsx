import Link from 'next/link'
import { useLanguage } from '../../app/contexts/LanguageContext'
import styles from '../../app/cart/cart.module.css'

export default function EmptyCart() {
  const { language, content } = useLanguage()
  return (
    <div className={styles.emptyCart}>
      <div className="container">
        <div className={styles.emptyCartContent}>
          <h1>🛒 {content[language].cart.emptyCart}</h1>
          <p>{content[language].cart.emptyCartMessage}</p>
          <Link href="/products" className="btn btn-primary">
            {content[language].cart.continueShopping}
          </Link>
        </div>
      </div>
    </div>
  )
}
