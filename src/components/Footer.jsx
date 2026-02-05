// "use client";
// import React, { useState, useRef } from "react";
// import { Instagram, Facebook } from "lucide-react";
// import { FaThreads, FaTiktok } from "react-icons/fa6";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useGSAP } from "@gsap/react";
// import styles from "../styles/Footer.module.css";
// import { useLanguage } from "@/app/contexts/LanguageContext";

// if (typeof window !== "undefined") {
//   gsap.registerPlugin(ScrollTrigger);
// }

// export default function Footer() {
//   const { language, content } = useLanguage();
//   const [openSection, setOpenSection] = useState(null);
//   const footerRef = useRef(null);

//   const toggleSection = (section) => {
//     setOpenSection(openSection === section ? null : section);
//   };

//   useGSAP(() => {
//     // Animation for footer sections appearing
//     gsap.from(`.${styles.footerSection}`, {
//       y: 50,
//       opacity: 0,
//       duration: 1,
//       stagger: 0.2,
//       ease: "power3.out",
//       scrollTrigger: {
//         trigger: footerRef.current,
//         start: "top 85%",
//       }
//     });

//     // Animation for badges in bottom bar
//     gsap.from(`.${styles.footerBadges} span`, {
//       opacity: 0,
//       scale: 0.8,
//       duration: 0.8,
//       stagger: 0.1,
//       delay: 0.5,
//       scrollTrigger: {
//         trigger: footerRef.current,
//         start: "top 90%",
//       }
//     });
//   }, { scope: footerRef });

//   return (
//     <footer  className={styles.footer}>
//       <div className="container">
//         <div className={styles.footerContent}>

//           {/* Brand Section */}
//           <div className={styles.footerSection}>
//             <div className={styles.footerLogo}>
//               <h3 className={styles.logoText}>
//                 <span className={styles.redText}>Pub</span>
//                 <span className={styles.whiteText}>Thera</span>
//               </h3>
//               <div className={styles.tagline}>
//                 <span className={styles.redText}>
//                   {content[language].footer.companyInfo.tagline.part1}
//                 </span>
//                 <span className={styles.whiteText}>
//                   {content[language].footer.companyInfo.tagline.part2}
//                 </span>
//               </div>
//               <p className={styles.description}>
//                 {content[language].footer.companyInfo.description}
//               </p>
//               <div className={styles.highlightBox}>
//                 <div className={styles.highlightText}>
//                   {content[language].footer.companyInfo.highlight}
//                 </div>
//                 <div className={styles.subtitleText}>
//                   {content[language].footer.companyInfo.subtitle}
//                 </div>
//               </div>
//               <div className={styles.footerSocial}>
//                 <a href="https://www.instagram.com/pubthera/" target="_blank" rel="noopener" className={styles.socialLink}><Instagram /></a>
//                 <a href="https://www.facebook.com/profile.php?id=61582317240917" target="_blank" rel="noopener" className={styles.socialLink}><Facebook /></a>
//                 <a href="https://www.threads.com/@pubthera" target="_blank" rel="noopener" className={styles.socialLink}><FaThreads /></a>
//                 <a href="https://www.tiktok.com/@pubthera" target="_blank" rel="noopener" className={styles.socialLink}><FaTiktok /></a>
//               </div>
//             </div>
//           </div>

//           {/* Company Links */}
//           <div className={styles.footerSection}>
//             <h4 onClick={() => toggleSection('company')} className={styles.footerHeading}>
//               {content[language].footer.company}
//               <span className={`${styles.footerToggle} ${openSection === 'company' ? styles.rotate : ''}`}>{openSection === 'company' ? '−' : '+'}</span>
//             </h4>
//             <div className={`${styles.footerLinks} ${openSection === 'company' ? styles.footerLinksOpen : ''}`}>
//               <a href="/about">{content[language].footer.aboutUs}</a>
//               <a href="/products">{content[language].footer.premiumCare}</a>
//               <a href="/contact">{content[language].footer.contactUs}</a>
//               <a href="/about#mission">{content[language].footer.ourMission}</a>
//             </div>
//           </div>

//           {/* Product Links */}
//           <div className={styles.footerSection}>
//             <h4 onClick={() => toggleSection('products')} className={styles.footerHeading}>
//               {content[language].footer.products}
//               <span className={`${styles.footerToggle} ${openSection === 'products' ? styles.rotate : ''}`}>{openSection === 'products' ? '−' : '+'}</span>
//             </h4>
//             <div className={`${styles.footerLinks} ${openSection === 'products' ? styles.footerLinksOpen : ''}`}>
//               <a href="/products#serums">{content[language].footer.antiAgingSerums}</a>
//               <a href="/products#cleansers">{content[language].footer.luxuryCleanser}</a>
//               <a href="/products#moisturizers">{content[language].footer.premiumMoisturizers}</a>
//               <a href="/products">{content[language].footer.viewAllProducts}</a>
//             </div>
//           </div>

//           {/* Resources */}
//           <div className={styles.footerSection}>
//             <h4 onClick={() => toggleSection('resources')} className={styles.footerHeading}>
//               {content[language].footer.resources}
//               <span className={`${styles.footerToggle} ${openSection === 'resources' ? styles.rotate : ''}`}>{openSection === 'resources' ? '−' : '+'}</span>
//             </h4>
//             <div className={`${styles.footerLinks} ${openSection === 'resources' ? styles.footerLinksOpen : ''}`}>
//               <a href="/blogs">{content[language].footer.blogs}</a>
//               <a href="/blogs#benefits">{content[language].footer.benefits}</a>
//               <a href="/blogs#skincare">{content[language].footer.skincareScience}</a>
//               <a href="/blogs#tips">{content[language].footer.beautyTips}</a>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Bar */}
//       <div className={styles.footerBottom}>
//   <div className={styles.bottomFlex}>
//     <p className={styles.copyright}>
//       {content[language].footer.copyright}
//     </p>

//     <div className={styles.footerBadges}>
//       <span className={styles.badgeItem}>
//         {content[language].footer.badges.premiumQuality}
//       </span>
//       <span className={styles.badgeItem}>
//         {content[language].footer.badges.ministryCertified}
//       </span>
//       <span className={styles.badgeItem}>
//         {content[language].footer.badges.cashOnDelivery}
//       </span>
//       <span className={`${styles.badgeItem} ${styles.exclusiveBadge}`}>
//         {content[language].footer.badges.worldsMostExpensive}
//       </span>
//     </div>
//   </div>
// </div>
//       </div>
//     </footer>
//   );
// }
'use client'
import React, { useState, useRef } from 'react'
import { Instagram, Facebook } from 'lucide-react'
import { FaThreads, FaTiktok } from 'react-icons/fa6'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import styles from '../styles/Footer.module.css'
import { useLanguage } from '@/app/contexts/LanguageContext'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Footer() {
  const { language, content } = useLanguage()
  const [openSection, setOpenSection] = useState(null)
  const footerRef = useRef(null)

  const toggleSection = (section) => {
    // Only toggle if on mobile (optional logic, but usually best for UX)
    setOpenSection(openSection === section ? null : section)
  }

  useGSAP(
    () => {
      gsap.from(`.${styles.footerSection}`, {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 85%',
        },
      })
    },
    { scope: footerRef }
  )

  return (
    <footer ref={footerRef} className={styles.footer}>
      <div className="container">
        <div className={styles.footerContent}>
          {/* Brand Section */}
          <div className={`${styles.footerSection} ${styles.brandSection}`}>
            <div className={styles.footerLogo}>
              <h3 className={styles.logoText}>
                <span className={styles.redText}>Pub</span>
                <span className={styles.whiteText}>Thera</span>
              </h3>
              <div className={styles.tagline}>
                <span className={styles.redText}>
                  {content[language].footer.companyInfo.tagline.part1}
                </span>
                <span className={styles.whiteText}>
                  {' '}
                  {content[language].footer.companyInfo.tagline.part2}
                </span>
              </div>
              <p className={styles.description}>
                {content[language].footer.companyInfo.description}
              </p>

              <div className={styles.highlightBox}>
                <div className={styles.highlightText}>
                  {content[language].footer.companyInfo.highlight}
                </div>
                <div className={styles.subtitleText}>
                  {content[language].footer.companyInfo.subtitle}
                </div>
              </div>

              <div className={styles.footerSocial}>
                <a
                  href="https://www.instagram.com/pubthera/"
                  target="_blank"
                  rel="noopener"
                  className={styles.socialLink}
                >
                  <Instagram />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61582317240917"
                  target="_blank"
                  rel="noopener"
                  className={styles.socialLink}
                >
                  <Facebook />
                </a>
                <a
                  href="https://www.threads.com/@pubthera"
                  target="_blank"
                  rel="noopener"
                  className={styles.socialLink}
                >
                  <FaThreads />
                </a>
                <a
                  href="https://www.tiktok.com/@pubthera"
                  target="_blank"
                  rel="noopener"
                  className={styles.socialLink}
                >
                  <FaTiktok />
                </a>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div className={styles.footerSection}>
            <h4 onClick={() => toggleSection('company')} className={styles.footerHeading}>
              {content[language].footer.company}
              <span
                className={`${styles.footerToggle} ${
                  openSection === 'company' ? styles.rotate : ''
                }`}
              >
                +
              </span>
            </h4>
            <div
              className={`${styles.footerLinks} ${
                openSection === 'company' ? styles.footerLinksOpen : ''
              }`}
            >
              <a href="/about">{content[language].footer.aboutUs}</a>
              <a href="/products">{content[language].footer.premiumCare}</a>
              <a href="/contact">{content[language].footer.contactUs}</a>
              <a href="/about#mission">{content[language].footer.ourMission}</a>
            </div>
          </div>

          {/* Product Links */}
          <div className={styles.footerSection}>
            <h4 onClick={() => toggleSection('products')} className={styles.footerHeading}>
              {content[language].footer.products}
              <span
                className={`${styles.footerToggle} ${
                  openSection === 'products' ? styles.rotate : ''
                }`}
              >
                +
              </span>
            </h4>
            <div
              className={`${styles.footerLinks} ${
                openSection === 'products' ? styles.footerLinksOpen : ''
              }`}
            >
              <a href="/products#serums">{content[language].footer.antiAgingSerums}</a>
              <a href="/products#cleansers">{content[language].footer.luxuryCleanser}</a>
              <a href="/products#moisturizers">{content[language].footer.premiumMoisturizers}</a>
              <a href="/products">{content[language].footer.viewAllProducts}</a>
            </div>
          </div>

          {/* Resources */}
          <div className={styles.footerSection}>
            <h4 onClick={() => toggleSection('resources')} className={styles.footerHeading}>
              {content[language].footer.resources}
              <span
                className={`${styles.footerToggle} ${
                  openSection === 'resources' ? styles.rotate : ''
                }`}
              >
                +
              </span>
            </h4>
            <div
              className={`${styles.footerLinks} ${
                openSection === 'resources' ? styles.footerLinksOpen : ''
              }`}
            >
              <a href="/blogs">{content[language].footer.blogs}</a>
              <a href="/blogs#benefits">{content[language].footer.benefits}</a>
              <a href="/blogs#skincare">{content[language].footer.skincareScience}</a>
              <a href="/blogs#tips">{content[language].footer.beautyTips}</a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.footerBottom}>
          <div className={styles.bottomFlex}>
            <p className={styles.copyright}>{content[language].footer.copyright}</p>
            <div className={styles.footerBadges}>
              <span className={styles.badgeItem}>
                {content[language].footer.badges.premiumQuality}
              </span>
              <span className={styles.badgeItem}>
                {content[language].footer.badges.ministryCertified}
              </span>
              <span className={styles.badgeItem}>
                {content[language].footer.badges.cashOnDelivery}
              </span>
              <span className={`${styles.badgeItem} ${styles.exclusiveBadge}`}>
                {content[language].footer.badges.worldsMostExpensive}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
