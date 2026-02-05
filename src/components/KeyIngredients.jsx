"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "../styles/KeyIngredients.module.css";
import { useLanguage } from "../app/contexts/LanguageContext";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function KeyIngredients() {
  const { language, content } = useLanguage();
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);

  useGSAP(() => {
    // Entrance: Cards slide in with a digital flicker
    gsap.from(itemsRef.current, {
      opacity: 0,
      stagger: 0.1,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
    });

    itemsRef.current.forEach((card) => {
      const scanLine = card.querySelector(`.${styles.scanLine}`);
      const glow = card.querySelector(`.${styles.shimmer}`);

      const onMouseMove = (e) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = card.getBoundingClientRect();
        const xVal = (clientX - left) / width;
        const yVal = (clientY - top) / height;

        // Electronic Tilt
        gsap.to(card, {
          rotationX: (yVal - 0.5) * 12,
          rotationY: (xVal - 0.5) * -12,
          transformPerspective: 1200,
          duration: 0.4,
        });

        // Digital Scan Follow
        gsap.to(scanLine, {
          top: `${yVal * 100}%`,
          opacity: 1,
          duration: 0.2,
        });

        // Magnetic Glow
        gsap.to(glow, {
          left: `${xVal * 100}%`,
          top: `${yVal * 100}%`,
          opacity: 0.6,
          duration: 0.4,
        });
      };

      const onMouseLeave = () => {
        gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.6 });
        gsap.to(scanLine, { opacity: 0, duration: 0.4 });
        gsap.to(glow, { opacity: 0, duration: 0.4 });
      };

      card.addEventListener("mousemove", onMouseMove);
      card.addEventListener("mouseleave", onMouseLeave);
    });
  }, { scope: sectionRef });

  const ingredients = [
    { ...content[language].home.ingredients.pricklyPearOil, code: "PX-01" },
    { ...content[language].home.ingredients.ceramides, code: "CR-07" },
  ];

  return (
    <section ref={sectionRef} className={styles.keyIngredients}>
      <div className={styles.gridOverlay}></div>
      <div className="container">
        <h2 className={styles.title}>{content[language].home.labels.keyIngredients}</h2>
        <div className={styles.ingredientsGrid}>
          {ingredients.map((item, index) => (
            <div
              key={index}
              ref={(el) => (itemsRef.current[index] = el)}
              className={styles.ingredientItem}
            >
              {/* Electronic HUD elements */}
              <div className={styles.scanLine}></div>
              <div className={styles.shimmer}></div>
              <div className={styles.cornerTL}></div>
              <div className={styles.cornerBR}></div>

              <div className={styles.cardHeader}>
                <span className={styles.serialNumber}>{item.code}</span>
                <h3>{item.title}</h3>
                {item.rarity && <p className={styles.statusText}>STATUS: {item.rarity}</p>}
              </div>

              <ul className={styles.benefitsList}>
                {item.benefits.map((benefit, bIndex) => (
                  <li key={bIndex}>
                    <span className={styles.binary}></span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
