"use client";

import { useEffect } from "react";

export default function SimpleOrderConfirmation({ 
  isVisible, 
  onClose, 
  language = "en",
  customerName = ""
}) {
  console.log('SimpleOrderConfirmation:', { isVisible, customerName });

  useEffect(() => {
    if (isVisible) {
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
      
      // Auto close after 8 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 8000);
      
      return () => {
        clearTimeout(timer);
        // Restore body scroll when modal is closed
        document.body.style.overflow = 'unset';
      };
    } else {
      // Restore body scroll when modal is not visible
      document.body.style.overflow = 'unset';
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  const content = {
    ar: {
      title: "تم إرسال طلبك بنجاح! 🎉",
      subtitle: "شكراً لك على ثقتك في بابثيرا",
      message: "سنتواصل معك قريباً لتأكيد طلبك وترتيب التوصيل",
      thankYou: `شكراً لك ${customerName || "عزيزي العميل"}`,
      closeButton: "إغلاق",
      whatsappMessage: "تواصل معنا عبر واتساب"
    },
    en: {
      title: "Order Submitted Successfully! 🎉",
      subtitle: "Thank you for trusting PubThera",
      message: "We will contact you soon to confirm your order and arrange delivery",
      thankYou: `Thank you ${customerName || "dear customer"}`,
      closeButton: "Close",
      whatsappMessage: "Contact us via WhatsApp"
    }
  };

  const currentContent = content[language] || content.en;

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        zIndex: 999999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
      onClick={(e) => {
        // Close modal when clicking on backdrop
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div style={{
        backgroundColor: 'white',
        borderRadius: '20px',
        padding: '30px',
        maxWidth: '500px',
        width: '100%',
        textAlign: 'center',
        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
        position: 'relative'
      }}>
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '15px',
            right: '15px',
            background: '#f3f4f6',
            border: 'none',
            width: '35px',
            height: '35px',
            borderRadius: '50%',
            fontSize: '20px',
            cursor: 'pointer',
            color: '#6b7280'
          }}
        >
          ×
        </button>

        {/* Success Icon */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            backgroundColor: '#22c55e',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            fontSize: '40px'
          }}>
            ✓
          </div>
        </div>

        {/* Content */}
        <h2 style={{
          fontSize: '24px',
          fontWeight: 'bold',
          color: '#1f2937',
          marginBottom: '10px'
        }}>
          {currentContent.title}
        </h2>
        
        <p style={{
          fontSize: '16px',
          color: '#6b7280',
          marginBottom: '25px'
        }}>
          {currentContent.subtitle}
        </p>

        <div style={{
          backgroundColor: '#f0f9ff',
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '20px',
          border: '1px solid #e0f2fe'
        }}>
          <p style={{
            fontSize: '14px',
            color: '#0369a1',
            lineHeight: '1.6',
            margin: '0',
            textAlign: 'center'
          }}>
            {currentContent.message}
          </p>
        </div>

        <p style={{
          fontSize: '18px',
          fontWeight: '600',
          color: '#E03C31',
          marginBottom: '25px'
        }}>
          {currentContent.thankYou}
        </p>

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <a
            href="https://wa.me/201025553030"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              backgroundColor: '#25d366',
              color: 'white',
              padding: '12px 24px',
              borderRadius: '12px',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '14px'
            }}
          >
            📱 {currentContent.whatsappMessage}
          </a>
          
          <button
            onClick={onClose}
            style={{
              backgroundColor: '#f3f4f6',
              color: '#6b7280',
              border: '1px solid #e5e7eb',
              padding: '12px 24px',
              borderRadius: '12px',
              fontWeight: '600',
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            {currentContent.closeButton}
          </button>
        </div>
      </div>
    </div>
  );
}
