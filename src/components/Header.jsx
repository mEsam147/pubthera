// 'use client'
// import React, { useState, useRef, useLayoutEffect } from 'react'
// import Link from 'next/link'
// import { useLanguage } from '../app/contexts/LanguageContext'
// import { useCart } from '../app/contexts/CartContext'
// import styles from '../styles/Header.module.css'
// import { gsap } from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'
// import { usePathname } from 'next/navigation'

// const Header = () => {
//   const pathname = usePathname() // 2. Get current path
//   const { language, content, toggleLanguage } = useLanguage()
//   const { getCartItemsCount } = useCart()
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
//   const [langDropdownOpen, setLangDropdownOpen] = useState(false)

//   const headerRef = useRef(null)
//   const promoRef = useRef(null)
//   const logoRef = useRef(null)
//   const navLinksRef = useRef([])
//   const actionsRef = useRef(null)
//   const progressRef = useRef(null)

//   const isRTL = language === 'ar'

//   useLayoutEffect(() => {
//     gsap.registerPlugin(ScrollTrigger)

//     let ctx = gsap.context(() => {
//       const links = navLinksRef.current.filter((el) => el !== null)

//       const tl = gsap.timeline({
//         defaults: { ease: 'power3.out', duration: 1 },
//         delay: 0.2, // التزامن مع هيرو الصفحة
//       })

//       // إظهار الهيدر والبانر
//       tl.fromTo(headerRef.current, { y: -100, autoAlpha: 0 }, { y: 0, autoAlpha: 1 })
//         .fromTo(
//           promoRef.current,
//           { yPercent: -100, autoAlpha: 0 },
//           { yPercent: 0, autoAlpha: 1 },
//           '-=0.7'
//         )
//         .fromTo(
//           logoRef.current,
//           { x: isRTL ? 40 : -40, autoAlpha: 0 },
//           { x: 0, autoAlpha: 1 },
//           '-=0.5'
//         )
//         .fromTo(links, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.1 }, '-=0.5')
//         .fromTo(
//           actionsRef.current,
//           { scale: 0.8, autoAlpha: 0 },
//           { scale: 1, autoAlpha: 1 },
//           '-=0.5'
//         )

//       // تأثير التصغير عند السكرول
//       gsap.to(headerRef.current, {
//         scrollTrigger: {
//           trigger: 'body',
//           start: 'top top',
//           end: '100px',
//           scrub: 0.5,
//         },
//         padding: '10px 0',
//         backgroundColor: 'rgba(255, 255, 255, 0.95)',
//         boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
//       })

//       // شريط التقدم
//       gsap.to(progressRef.current, {
//         scaleX: 1,
//         ease: 'none',
//         scrollTrigger: {
//           trigger: 'body',
//           start: 'top top',
//           end: 'bottom bottom',
//           scrub: 0.3,
//         },
//       })
//     })

//     return () => ctx.revert()
//   }, [language, isRTL])

//   const handleMagnetic = (e) => {
//     const btn = e.currentTarget
//     const rect = btn.getBoundingClientRect()
//     const x = e.clientX - rect.left - rect.width / 2
//     const y = e.clientY - rect.top - rect.height / 2
//     gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.4, ease: 'power2.out' })
//   }

//   const resetMagnetic = (e) => {
//     gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' })
//   }

//   const menuItems = [
//     { href: '/', text: content[language].nav.home },
//     { href: '/about', text: content[language].nav.about },
//     { href: '/products', text: content[language].nav.products },
//     { href: '/contact', text: content[language].nav.contact },
//     { href: '/blogs', text: content[language].nav.blogs },
//   ]

//   return (
//     <div className={`${styles.headerWrapper} ${isRTL ? styles.rtl : ''}`}>
//       {/* 1. Promo Banner */}
//       <div ref={promoRef} className={styles.promoBanner}>
//         <div className="container">
//           <div className={styles.promoContent}>
//             <span className={styles.promoText}>
//               {isRTL ? '🚚 توصيل مجاني فوق 800 جنيه' : '🚚 Free delivery over 800 EGP'}
//             </span>
//             <Link href="/products" className={styles.promoLink}>
//               {isRTL ? 'تسوق الآن' : 'Shop Now'}
//             </Link>
//           </div>
//         </div>
//       </div>

//       {/* 2. Main Header */}
//       <header ref={headerRef} className={styles.header}>
//         {/* Progress Bar */}
//         <div ref={progressRef} className={styles.progressBar} />

//         <div className="container">
//           <nav className={styles.nav}>
//             {/* Logo */}
//             <div ref={logoRef} className={styles.logo}>
//               <Link href="/" style={{ textDecoration: 'none' }}>
//                 <div className={styles.brandName}>
//                   <span className={styles.pub}>Pub</span>
//                   <span className={styles.thera}>Thera</span>
//                 </div>
//                 <div className={styles.slogan}>
//                   <span className={styles.accent}>
//                     {content[language].footer.companyInfo.tagline.part1}
//                   </span>
//                   <span>{content[language].footer.companyInfo.tagline.part2}</span>
//                 </div>
//               </Link>
//             </div>

//             {/* Desktop Nav */}
//             <div className={styles.navMenu}>
//               {menuItems.map((item, i) => {
//                 // 3. Check if link is active
//                 const isActive = pathname === item.href

//                 return (
//                   <Link
//                     key={item.href}
//                     href={item.href}
//                     ref={(el) => (navLinksRef.current[i] = el)}
//                     className={`${styles.navLink} ${isActive ? styles.activeLink : ''}`}
//                   >
//                     {item.text}
//                   </Link>
//                 )
//               })}
//             </div>

//             {/* Actions */}
//             <div ref={actionsRef} className={styles.headerActions}>
//               <Link
//                 href="/cart"
//                 className={styles.actionIconBtn}
//                 onMouseMove={handleMagnetic}
//                 onMouseLeave={resetMagnetic}
//               >
//                 <div className={styles.iconWrapper}>
//                   <svg
//                     width="22"
//                     height="22"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                   >
//                     <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
//                     <line x1="3" y1="6" x2="21" y2="6" />
//                     <path d="M16 10a4 4 0 0 1-8 0" />
//                   </svg>
//                   <span className={styles.cartBadge}>{getCartItemsCount()}</span>
//                 </div>
//               </Link>

//               <div className={styles.langWrapper}>
//                 <div className={styles.segmentedControl}>
//                   {/* The Glider: The sliding background indicator */}
//                   <div
//                     className={`${styles.glider} ${language === 'ar' ? styles.gliderRight : styles.gliderLeft}`}
//                   />

//                   <button
//                     className={`${styles.langBtn} ${language === 'en' ? styles.activeLangText : ''}`}
//                     onClick={() => language !== 'en' && toggleLanguage()}
//                     type="button"
//                   >
//                     EN
//                   </button>

//                   <button
//                     className={`${styles.langBtn} ${language === 'ar' ? styles.activeLangText : ''}`}
//                     onClick={() => language !== 'ar' && toggleLanguage()}
//                     type="button"
//                   >
//                     AR
//                   </button>
//                 </div>
//               </div>

//               <button
//                 className={`${styles.menuToggle} ${mobileMenuOpen ? styles.btnActive : ''}`}
//                 onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//               >
//                 <div className={styles.hamburgerBox}>
//                   <span className={styles.hamburgerInner}></span>
//                 </div>
//               </button>
//             </div>
//           </nav>
//         </div>

//         {/* Mobile Sidebar */}

//         <div
//           className={`${styles.mobileOverlay} ${mobileMenuOpen ? styles.overlayVisible : ''}`}
//           onClick={() => setMobileMenuOpen(false)}
//         />

//         <aside className={`${styles.mobileSidebar} ${mobileMenuOpen ? styles.sidebarOpen : ''}`}>
//           {/* Close Button Header */}
//           <div className={styles.mobileHeader}>
//             <button
//               className={styles.closeBtn}
//               onClick={() => setMobileMenuOpen(false)}
//               aria-label="Close Menu"
//             >
//               <svg
//                 width="24"
//                 height="24"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2.5"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               >
//                 <line x1="18" y1="6" x2="6" y2="18"></line>
//                 <line x1="6" y1="6" x2="18" y2="18"></line>
//               </svg>
//             </button>
//           </div>

//           {/* Mobile Logo Branding */}
//           <div className={styles.brandName} style={{ marginBottom: '40px', textAlign: 'center' }}>
//             <span className={styles.pub}>Pub</span>
//             <span className={styles.thera}>Thera</span>
//           </div>

//           <div className={styles.mobileNavLinks}>
//             {menuItems.map((item) => {
//               const isActive = pathname === item.href
//               return (
//                 <Link
//                   key={item.href}
//                   href={item.href}
//                   onClick={() => setMobileMenuOpen(false)}
//                   className={isActive ? styles.activeMobileLink : ''}
//                 >
//                   {item.text}
//                 </Link>
//               )
//             })}
//           </div>

//           {/* Bottom of Sidebar Info */}
//           <div className={styles.mobileFooter}>
//             <p className={styles.followText}>{isRTL ? 'تابعنا على:' : 'Follow us:'}</p>
//             <div className={styles.socialIcons}>
//               <span className={styles.socialIcon}>FB</span>
//               <span className={styles.socialIcon}>IG</span>
//             </div>
//           </div>
//         </aside>
//       </header>
//     </div>
//   )
// }

// export default Header

'use client'
import React, { useState, useRef, useLayoutEffect } from 'react'
import Link from 'next/link'
import { useLanguage } from '../app/contexts/LanguageContext'
import { useCart } from '../app/contexts/CartContext'
import styles from '../styles/Header.module.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePathname } from 'next/navigation'
import {
  ShoppingCart,
  Globe,
  Menu,
  X,
  Home,
  Info,
  Package,
  Phone,
  BookOpen,
  Facebook,
  Instagram,
  ChevronRight,
  Truck,
} from 'lucide-react'

const Header = () => {
  const pathname = usePathname()
  const { language, content, toggleLanguage } = useLanguage()
  const { getCartItemsCount } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const headerRef = useRef(null)
  const promoRef = useRef(null)
  const logoRef = useRef(null)
  const navLinksRef = useRef([])
  const actionsRef = useRef(null)
  const progressRef = useRef(null)

  const isRTL = language === 'ar'

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    let ctx = gsap.context(() => {
      const links = navLinksRef.current.filter((el) => el !== null)

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', duration: 1 },
        delay: 0.2,
      })

      tl.fromTo(headerRef.current, { y: -100, autoAlpha: 0 }, { y: 0, autoAlpha: 1 })
        .fromTo(
          promoRef.current,
          { yPercent: -100, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1 },
          '-=0.7'
        )
        .fromTo(
          logoRef.current,
          { x: isRTL ? 40 : -40, autoAlpha: 0 },
          { x: 0, autoAlpha: 1 },
          '-=0.5'
        )
        .fromTo(links, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.1 }, '-=0.5')
        .fromTo(
          actionsRef.current,
          { scale: 0.8, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1 },
          '-=0.5'
        )

      gsap.to(headerRef.current, {
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: '100px',
          scrub: 0.5,
        },
        padding: '10px 0',
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
      })

      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
        },
      })
    })

    return () => ctx.revert()
  }, [language, isRTL])

  const handleMagnetic = (e) => {
    const btn = e.currentTarget
    const rect = btn.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.4, ease: 'power2.out' })
  }

  const resetMagnetic = (e) => {
    gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' })
  }

  const menuItems = [
    { href: '/', text: content[language].nav.home, icon: Home },
    { href: '/about', text: content[language].nav.about, icon: Info },
    { href: '/products', text: content[language].nav.products, icon: Package },
    { href: '/contact', text: content[language].nav.contact, icon: Phone },
    { href: '/blogs', text: content[language].nav.blogs, icon: BookOpen },
  ]

  const socialItems = [
    { name: 'FB', icon: Facebook, href: '#' },
    { name: 'IG', icon: Instagram, href: '#' },
  ]

  return (
    <div className={`${styles.headerWrapper} ${isRTL ? styles.rtl : ''}`}>
      {/* 1. Promo Banner */}
      <div ref={promoRef} className={styles.promoBanner}>
        <div className="container">
          <div className={styles.promoContent}>
            <Truck size={16} />
            <span className={styles.promoText}>
              {isRTL ? 'توصيل مجاني فوق 800 جنيه' : 'Free delivery over 800 EGP'}
            </span>
            <Link href="/products" className={styles.promoLink}>
              {isRTL ? 'تسوق الآن' : 'Shop Now'}
              <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Header */}
      <header ref={headerRef} className={styles.header}>
        <div ref={progressRef} className={styles.progressBar} />

        <div className="container">
          <nav className={styles.nav}>
            {/* Logo */}
            <div ref={logoRef} className={styles.logo}>
              <Link href="/" style={{ textDecoration: 'none' }}>
                <div className={styles.brandName}>
                  <span className={styles.pub}>Pub</span>
                  <span className={styles.thera}>Thera</span>
                </div>
                <div className={styles.slogan}>
                  <span className={styles.accent}>
                    {content[language].footer.companyInfo.tagline.part1}
                  </span>
                  <span>{content[language].footer.companyInfo.tagline.part2}</span>
                </div>
              </Link>
            </div>

            {/* Desktop Nav */}
            <div className={styles.navMenu}>
              {menuItems.map((item, i) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    ref={(el) => (navLinksRef.current[i] = el)}
                    className={`${styles.navLink} ${isActive ? styles.activeLink : ''}`}
                  >
                    {item.text}
                  </Link>
                )
              })}
            </div>

            {/* Actions */}
            <div ref={actionsRef} className={styles.headerActions}>
              <Link
                href="/cart"
                className={styles.actionIconBtn}
                onMouseMove={handleMagnetic}
                onMouseLeave={resetMagnetic}
              >
                <div className={styles.iconWrapper}>
                  <ShoppingCart size={18} />
                  <span className={styles.cartBadge}>{getCartItemsCount()}</span>
                </div>
              </Link>

              <div className={styles.langWrapper}>
                <div className={styles.segmentedControl}>
                  <div
                    className={`${styles.glider} ${
                      language === 'ar' ? styles.gliderRight : styles.gliderLeft
                    }`}
                  />
                  <button
                    className={`${styles.langBtn} ${
                      language === 'en' ? styles.activeLangText : ''
                    }`}
                    onClick={() => language !== 'en' && toggleLanguage()}
                    type="button"
                  >
                    EN
                  </button>
                  <button
                    className={`${styles.langBtn} ${
                      language === 'ar' ? styles.activeLangText : ''
                    }`}
                    onClick={() => language !== 'ar' && toggleLanguage()}
                    type="button"
                  >
                    AR
                  </button>
                </div>
              </div>

              <button
                className={`${styles.menuToggle} ${mobileMenuOpen ? styles.btnActive : ''}`}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <div className={styles.hamburgerBox}>
                  {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </div>
              </button>
            </div>
          </nav>
        </div>

        {/* Mobile Sidebar */}
        <div
          className={`${styles.mobileOverlay} ${mobileMenuOpen ? styles.overlayVisible : ''}`}
          onClick={() => setMobileMenuOpen(false)}
        />

        <aside className={`${styles.mobileSidebar} ${mobileMenuOpen ? styles.sidebarOpen : ''}`}>
          {/* Header with Close Button */}

          {/* Navigation Links with Icons */}
          <div className={styles.mobileNavLinks}>
            <div className={styles.mobileHeader}>
              <div className={styles.mobileBrandContainer}>
                <div className={styles.brandTextWrapper}>
                  <span className={styles.pub}>Pub</span>
                  <span className={styles.thera}>Thera</span>
                </div>
                <span className={styles.mobileSubtitle}>
                  {isRTL ? 'القائمة الرئيسية' : 'Main Menu'}
                </span>
              </div>

              <button
                className={styles.closeBtn}
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close Menu"
              >
                <div className={styles.closeIconWrapper}>
                  <X size={24} strokeWidth={2.5} />
                </div>
              </button>
            </div>
            {menuItems.map((item) => {
              const isActive = pathname === item.href
              const IconComponent = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={isActive ? styles.activeMobileLink : ''}
                >
                  <IconComponent className={styles.linkIcon} size={20} />
                  {item.text}
                  <ChevronRight
                    size={18}
                    className={styles.linkIcon}
                    style={{ opacity: isActive ? 1 : 0.3 }}
                  />
                </Link>
              )
            })}
          </div>

          {/* Footer with Social Links */}
          <div className={styles.mobileFooter}>
            <p className={styles.followText}>{isRTL ? 'تابعنا على:' : 'Follow us:'}</p>
            <div className={styles.socialIcons}>
              {socialItems.map((social) => {
                const IconComponent = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className={styles.socialIcon}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconComponent size={20} />
                  </a>
                )
              })}
            </div>
          </div>
        </aside>
      </header>
    </div>
  )
}

export default Header
