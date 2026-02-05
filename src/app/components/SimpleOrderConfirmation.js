'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function SimpleOrderConfirmation({
  isVisible,
  onClose,
  language = 'en',
  customerName = '',
  orderData = null,
}) {
  const router = useRouter()
  console.log('SimpleOrderConfirmation:', { isVisible, customerName, orderData })

  useEffect(() => {
    if (isVisible) {
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden'

      return () => {
        // Restore body scroll when modal is closed
        document.body.style.overflow = 'unset'
      }
    } else {
      // Restore body scroll when modal is not visible
      document.body.style.overflow = 'unset'
    }
  }, [isVisible])

  if (!isVisible) return null

  const content = {
    ar: {
      title: 'تم إرسال طلبك بنجاح! 🎉',
      subtitle: 'شكراً لك على ثقتك في ببثيرا',
      thankYou: `شكراً لك ${customerName || 'عزيزي العميل'}`,
      closeButton: 'إغلاق',
    },
    en: {
      title: 'Order Submitted Successfully! 🎉',
      subtitle: 'Thank you for trusting PubThera',
      thankYou: `Thank you ${customerName || 'dear customer'}`,
      closeButton: 'Close',
    },
  }

  const currentContent = content[language] || content.en

  const handleClose = () => {
    onClose()
  }

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        zIndex: 999999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '15px',
        overflowY: 'auto',
      }}
      onClick={(e) => {
        // Close modal when clicking on backdrop
        if (e.target === e.currentTarget) {
          handleClose()
        }
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: '20px',
          padding: window.innerWidth <= 480 ? '25px 15px 20px' : '35px 30px 30px',
          maxWidth: '550px',
          width: '100%',
          maxHeight: '95vh',
          overflowY: 'auto',
          textAlign: 'center',
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
          position: 'relative',
          margin: 'auto',
        }}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          style={{
            position: 'absolute',
            top: '15px',
            right: language === 'ar' ? 'auto' : '15px',
            left: language === 'ar' ? '15px' : 'auto',
            background: '#ef4444',
            border: 'none',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            fontSize: '24px',
            cursor: 'pointer',
            color: 'white',
            fontWeight: 'bold',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(239, 68, 68, 0.3)',
          }}
          onMouseEnter={(e) => {
            e.target.style.background = '#dc2626'
            e.target.style.transform = 'scale(1.1)'
          }}
          onMouseLeave={(e) => {
            e.target.style.background = '#ef4444'
            e.target.style.transform = 'scale(1)'
          }}
        >
          ×
        </button>

        {/* Success Icon */}
        <div style={{ marginBottom: window.innerWidth <= 480 ? '15px' : '20px' }}>
          <div
            style={{
              width: window.innerWidth <= 480 ? '70px' : '90px',
              height: window.innerWidth <= 480 ? '70px' : '90px',
              backgroundColor: '#22c55e',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 15px',
              fontSize: window.innerWidth <= 480 ? '35px' : '45px',
              boxShadow: '0 4px 15px rgba(34, 197, 94, 0.3)',
            }}
          >
            ✓
          </div>
        </div>

        {/* Content */}
        <h2
          style={{
            fontSize: window.innerWidth <= 480 ? '20px' : '26px',
            fontWeight: 'bold',
            color: '#1f2937',
            marginBottom: '10px',
            lineHeight: '1.3',
          }}
        >
          {currentContent.title}
        </h2>

        <p
          style={{
            fontSize: window.innerWidth <= 480 ? '14px' : '16px',
            color: '#6b7280',
            marginBottom: window.innerWidth <= 480 ? '20px' : '25px',
          }}
        >
          {currentContent.subtitle}
        </p>

        {/* Order Details */}
        {orderData && (
          <div
            style={{
              backgroundColor: '#f9fafb',
              borderRadius: '12px',
              padding: window.innerWidth <= 480 ? '15px' : '20px',
              marginBottom: window.innerWidth <= 480 ? '15px' : '20px',
              textAlign: language === 'ar' ? 'right' : 'left',
            }}
          >
            <h3
              style={{
                fontSize: window.innerWidth <= 480 ? '14px' : '16px',
                fontWeight: 'bold',
                color: '#1f2937',
                marginBottom: '12px',
                borderBottom: '2px solid #E03C31',
                paddingBottom: '8px',
              }}
            >
              {language === 'ar' ? '📋 تفاصيل الطلب' : '📋 Order Details'}
            </h3>

            {/* Customer Info */}
            <div style={{ marginBottom: '15px' }}>
              <p
                style={{
                  fontSize: window.innerWidth <= 480 ? '13px' : '14px',
                  fontWeight: 'bold',
                  color: '#374151',
                  marginBottom: '8px',
                }}
              >
                {language === 'ar' ? '👤 معلومات العميل:' : '👤 Customer Information:'}
              </p>
              <div
                style={{
                  fontSize: window.innerWidth <= 480 ? '12px' : '13px',
                  color: '#6b7280',
                  lineHeight: '1.8',
                  paddingLeft: language === 'ar' ? '0' : window.innerWidth <= 480 ? '10px' : '15px',
                  paddingRight:
                    language === 'ar' ? (window.innerWidth <= 480 ? '10px' : '15px') : '0',
                }}
              >
                <p style={{ margin: '4px 0' }}>
                  <strong>{language === 'ar' ? 'الاسم:' : 'Name:'}</strong> {orderData.name}
                </p>
                {orderData.email && (
                  <p style={{ margin: '4px 0' }}>
                    <strong>{language === 'ar' ? 'البريد:' : 'Email:'}</strong> {orderData.email}
                  </p>
                )}
                <p style={{ margin: '4px 0' }}>
                  <strong>{language === 'ar' ? 'الهاتف:' : 'Phone:'}</strong> {orderData.phone}
                </p>
                <p style={{ margin: '4px 0' }}>
                  <strong>{language === 'ar' ? 'العنوان:' : 'Address:'}</strong> {orderData.address}
                </p>
                <p style={{ margin: '4px 0' }}>
                  <strong>{language === 'ar' ? 'المدينة:' : 'City:'}</strong> {orderData.city}
                </p>
                <p style={{ margin: '4px 0' }}>
                  <strong>{language === 'ar' ? 'منطقة التوصيل:' : 'Delivery Area:'}</strong>{' '}
                  {orderData.deliveryArea}
                </p>
              </div>
            </div>

            {/* Order Items */}
            <div style={{ marginBottom: '15px' }}>
              <p
                style={{
                  fontSize: window.innerWidth <= 480 ? '13px' : '14px',
                  fontWeight: 'bold',
                  color: '#374151',
                  marginBottom: '8px',
                }}
              >
                {language === 'ar' ? '🛍️ المنتجات:' : '🛍️ Products:'}
              </p>
              <div
                style={{
                  fontSize: window.innerWidth <= 480 ? '12px' : '13px',
                  color: '#6b7280',
                  lineHeight: '1.8',
                  paddingLeft: language === 'ar' ? '0' : window.innerWidth <= 480 ? '10px' : '15px',
                  paddingRight:
                    language === 'ar' ? (window.innerWidth <= 480 ? '10px' : '15px') : '0',
                }}
              >
                {orderData.items &&
                  orderData.items.map((item, index) => (
                    <p key={index} style={{ margin: '4px 0' }}>
                      • {item.name} (x{item.quantity}) - {item.price * item.quantity}{' '}
                      {language === 'ar' ? 'جنيه' : 'EGP'}
                    </p>
                  ))}
              </div>
            </div>

            {/* Order Summary */}
            <div
              style={{
                borderTop: '1px solid #e5e7eb',
                paddingTop: '12px',
                fontSize: '13px',
                color: '#374151',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', margin: '6px 0' }}>
                <span>{language === 'ar' ? 'المجموع الفرعي:' : 'Subtotal:'}</span>
                <span>
                  {orderData.subtotal} {language === 'ar' ? 'جنيه' : 'EGP'}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', margin: '6px 0' }}>
                <span>{language === 'ar' ? 'رسوم التوصيل:' : 'Delivery Fee:'}</span>
                <span>
                  {orderData.deliveryFee} {language === 'ar' ? 'جنيه' : 'EGP'}
                </span>
              </div>
              {orderData.discount > 0 && (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    margin: '6px 0',
                    color: '#22c55e',
                  }}
                >
                  <span>{language === 'ar' ? 'الخصم:' : 'Discount:'}</span>
                  <span>
                    -{orderData.discount} {language === 'ar' ? 'جنيه' : 'EGP'}
                  </span>
                </div>
              )}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  margin: '10px 0 0 0',
                  paddingTop: '10px',
                  borderTop: '2px solid #E03C31',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  color: '#E03C31',
                }}
              >
                <span>{language === 'ar' ? 'الإجمالي:' : 'Total:'}</span>
                <span>
                  {orderData.total} {language === 'ar' ? 'جنيه' : 'EGP'}
                </span>
              </div>
            </div>
          </div>
        )}

        <p
          style={{
            fontSize: window.innerWidth <= 480 ? '16px' : '18px',
            fontWeight: '600',
            color: '#E03C31',
            marginBottom: window.innerWidth <= 480 ? '20px' : '25px',
          }}
        >
          {currentContent.thankYou}
        </p>

        {/* Actions */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: window.innerWidth <= 480 ? '12px' : '15px',
          }}
        >
          <button
            onClick={handleClose}
            style={{
              backgroundColor: '#E03C31',
              color: 'white',
              border: 'none',
              padding: window.innerWidth <= 480 ? '12px 24px' : '16px 32px',
              borderRadius: '12px',
              fontWeight: '600',
              fontSize: window.innerWidth <= 480 ? '14px' : '16px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#c72d24'
              e.target.style.transform = 'translateY(-2px)'
              e.target.style.boxShadow = '0 4px 12px rgba(224, 60, 49, 0.3)'
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#E03C31'
              e.target.style.transform = 'translateY(0)'
              e.target.style.boxShadow = 'none'
            }}
          >
            {currentContent.closeButton}
          </button>
        </div>
      </div>
    </div>
  )
}
