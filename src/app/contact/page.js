'use client'

import Image from 'next/image'
import styles from './contact.module.css'
import { useLanguage } from '../contexts/LanguageContext'
import ContactHero from '@/components/contact/ContactHero'
import ContactMethods from '@/components/contact/ContactMethods'
import FAQAccordion from '@/components/contact/FAQAccordion'

export default function Contact() {
  const { language, content } = useLanguage()

  return (
    <>
      {/* Hero Section */}
      {/* <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1>{content[language].contact.hero.title}</h1>
            <p>{content[language].contact.hero.subtitle}</p>
          </div>
        </div>
      </section> */}

      <ContactHero
        title={content[language].contact.hero.title}
        subtitle={content[language].contact.hero.subtitle}
      />

      <ContactMethods language={language} content={content} />
      {/* Contact Methods */}
      {/* <section className={styles.contactMethods}>
        <div className="container">
          <div className={styles.methodsGrid}>
            <div className={styles.method}>
              <div className={styles.methodIcon}>📱</div>
              <h3>{content[language].contact.methods.whatsapp}</h3>
              <p>
                <span dir="ltr">+20 103 100 7445</span>
              </p>
              <a
                href="https://wa.me/201031007445"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                {content[language].contact.methods.chatNow}
              </a>
            </div>
            <div className={styles.method}>
              <div className={styles.methodIcon}>📞</div>
              <h3>{content[language].contact.methods.phone}</h3>
              <p>
                <span dir="ltr">+20 103 100 7445</span>
              </p>
              <a href="tel:+201031007445" className="btn btn-secondary">
                {content[language].contact.methods.callNow}
              </a>
            </div>
            <div className={styles.method}>
              <div className={styles.methodIcon}>✉️</div>
              <h3>{content[language].contact.methods.email}</h3>
              <p>info@pubthera.com</p>
              <a href="mailto:info@pubthera.com" className="btn btn-secondary">
                {content[language].contact.methods.sendEmail}
              </a>
            </div>
          </div>
        </div>
      </section> */}

      {/* Contact Form */}
      <section className={styles.contactForm}>
        <div className="container">
          <div className={styles.formGrid}>
            <form className={styles.form}>
              <div className={styles.formContent}>
                <h2>{content[language].contact.form.title}</h2>
                <p>{content[language].contact.form.description}</p>
              </div>
              <div className={styles.formRow}>
                <input
                  type="text"
                  placeholder={content[language].contact.form.namePlaceholder}
                  required
                />
                <input
                  type="email"
                  placeholder={content[language].contact.form.emailPlaceholder}
                  required
                />
              </div>
              <input
                type="text"
                placeholder={content[language].contact.form.subjectPlaceholder}
                required
              />
              <textarea
                placeholder={content[language].contact.form.messagePlaceholder}
                rows="5"
                required
              ></textarea>
              <button type="submit" className="btn btn-primary">
                {content[language].contact.form.sendButton}
              </button>
            </form>

            <div className={styles.contactInfo}>
              <h3>{content[language].contact.info.getInTouch}</h3>
              <div className={styles.infoItem}>
                <strong>{content[language].contact.info.businessHours}:</strong>
                <p>
                  {content[language].contact.info.businessHoursText
                    .split('\n')
                    .map((line, index) => (
                      <span key={index}>
                        {line}
                        <br />
                      </span>
                    ))}
                </p>
              </div>

              <div className={styles.infoItem}>
                <strong>{content[language].contact.info.responseTime}:</strong>
                <p>
                  {content[language].contact.info.responseTimeText
                    .split('\n')
                    .map((line, index) => (
                      <span key={index}>
                        {line}
                        <br />
                      </span>
                    ))}
                </p>
              </div>

              <div className={styles.infoItem}>
                <strong>{content[language].contact.info.paymentOptions}:</strong>
                <p>
                  {content[language].contact.info.paymentOptionsText
                    .split('\n')
                    .map((line, index) => (
                      <span key={index}>
                        {line}
                        <br />
                      </span>
                    ))}
                </p>
              </div>

              <div className={styles.infoItem}>
                <strong>{content[language].contact.info.shippingAreas}:</strong>
                <p>
                  {content[language].contact.info.shippingAreasText
                    .split('\n')
                    .map((line, index) => (
                      <span key={index}>
                        {line}
                        <br />
                      </span>
                    ))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      {/* <section className={styles.faq}>
        <div className="container">
          <h2>{content[language].contact.faq.title}</h2>
          <div className={styles.faqGrid}>
            <div className={styles.faqItem}>
              <h4>{content[language].contact.faq.questions.order.question}</h4>
              <p>{content[language].contact.faq.questions.order.answer}</p>
            </div>
            <div className={styles.faqItem}>
              <h4>{content[language].contact.faq.questions.special.question}</h4>
              <p>{content[language].contact.faq.questions.special.answer}</p>
            </div>
            <div className={styles.faqItem}>
              <h4>{content[language].contact.faq.questions.cod.question}</h4>
              <p>{content[language].contact.faq.questions.cod.answer}</p>
            </div>
            <div className={styles.faqItem}>
              <h4>{content[language].contact.faq.questions.shipping.question}</h4>
              <p>{content[language].contact.faq.questions.shipping.answer}</p>
            </div>
            <div className={styles.faqItem}>
              <h4>{content[language].contact.faq.questions.returns.question}</h4>
              <p>{content[language].contact.faq.questions.returns.answer}</p>
            </div>
            <div className={styles.faqItem}>
              <h4>{content[language].contact.faq.questions.sensitive.question}</h4>
              <p>{content[language].contact.faq.questions.sensitive.answer}</p>
            </div>
          </div>
        </div>
      </section> */}

      <FAQAccordion language={language} content={content} />
    </>
  )
}
