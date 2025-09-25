'use client';

import { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './cart.module.css';
import Image from 'next/image';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
  const { language, content } = useLanguage();
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderForm, setOrderForm] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    notes: ''
  });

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
      [e.target.name]: e.target.value
    });
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!orderForm.name || !orderForm.phone || !orderForm.address || !orderForm.city) {
      alert(content[language].cart.messages.fillAllFields);
      return;
    }
    
    // Here you would typically send the order to your backend
    alert(content[language].cart.messages.orderSuccess);
    clearCart();
    setShowCheckout(false);
    setOrderForm({
      name: '',
      phone: '',
      address: '',
      city: '',
      notes: ''
    });
  };

  if (items.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <div className="container">
          <div className={styles.emptyCartContent}>
            <h1>🛒 {content[language].cart.emptyCart}</h1>
            <p>{content[language].cart.emptyCartMessage}</p>
            <a href="/products" className="btn btn-primary">{content[language].cart.continueShopping}</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cartPage}>
      <div className="container">
        <h1 className={styles.pageTitle}>🛒 {content[language].cart.title}</h1>
        
        {!showCheckout ? (
          <>
            <div className={styles.cartItems}>
              {items.map((item) => (
                <div key={item.id} className={styles.cartItem}>
                  <div className={styles.itemImage}>
                    <Image src={item.image || '/cleanser.svg'} alt={item.name} width={80} height={80} />
                  </div>
                  <div className={styles.itemDetails}>
                    <h3>{language === 'ar' ? item.nameAr || item.name : item.name}</h3>
                    <p className={styles.itemPrice}>{content[language].cart.price}: {item.price} {language === 'ar' ? 'جنيه' : 'EGP'}</p>
                  </div>
                  <div className={styles.quantityControls}>
                    <button 
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      className={styles.quantityBtn}
                    >
                      -
                    </button>
                    <span className={styles.quantity}>{item.quantity}</span>
                    <button 
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      className={styles.quantityBtn}
                    >
                      + 
                    </button>
                  </div>
                  <div className={styles.itemTotal}>
                    {item.price * item.quantity} {language === 'ar' ? 'جنيه' : 'EGP'}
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
                <h3>{content[language].cart.total}: {getCartTotal()} {language === 'ar' ? 'جنيه' : 'EGP'}</h3>
                <p className={styles.codNote}>{content[language].cart.codAvailable}</p>
              </div>
              <div className={styles.cartActions}>
                <button onClick={clearCart} className="btn btn-secondary">
                  {content[language].cart.clearCart}
                </button>
                <button onClick={() => setShowCheckout(true)} className="btn btn-primary">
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
                <select
                  name="city"
                  value={orderForm.city}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">{content[language].cart.form.selectCity}</option>
                  <option value="cairo">{content[language].cart.form.cities.cairo}</option>
                  <option value="giza">{content[language].cart.form.cities.giza}</option>
                  <option value="alexandria">{content[language].cart.form.cities.alexandria}</option>
                  <option value="other">{content[language].cart.form.cities.other}</option>
                </select>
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

              <div className={styles.orderSummary}>
                <h3>{content[language].cart.orderSummary}:</h3>
                {items.map((item) => (
                  <div key={item.id} className={styles.orderItem}>
                    <span>{language === 'ar' ? item.nameAr || item.name : item.name} × {item.quantity}</span>
                    <span>{item.price * item.quantity} {language === 'ar' ? 'جنيه' : 'EGP'}</span>
                  </div>
                ))}
                <div className={styles.orderTotal}>
                  <strong>{content[language].cart.total}: {getCartTotal()} {language === 'ar' ? 'جنيه' : 'EGP'}</strong>
                </div>
                <p className={styles.paymentNote}>{content[language].cart.codPayment}</p>
              </div>

              <div className={styles.formActions}>
                <button type="button" onClick={() => setShowCheckout(false)} className="btn btn-secondary">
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
