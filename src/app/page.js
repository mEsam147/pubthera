"use client";

import Image from "next/image";
import styles from "./page.module.css";
import { useLanguage } from "./contexts/LanguageContext";
import { 
  PageTransition, 
  ScrollReveal, 
  StaggerContainer, 
  StaggerItem, 
  FloatingElement,
  AnimatedCard,
  TextReveal,
  ContentReveal,
  MagneticButton
} from "./components/AnimatedComponents";

export default function Home() {
  const { language, content } = useLanguage();

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>
            <ScrollReveal direction="left">
              <div className={styles.heroContent}>
                <h1>
                  <TextReveal>{content[language].home.hero.title}</TextReveal>
                </h1>
                <ScrollReveal delay={0.3}>
                  <p>{content[language].home.hero.subtitle}</p>
                </ScrollReveal>
                <StaggerContainer>
                  <div className={styles.heroButtons}>
                    <StaggerItem>
                      <MagneticButton>
                        <a href="#products" className="btn btn-primary">
                          {content[language].home.buttons.exploreProducts}
                        </a>
                      </MagneticButton>
                    </StaggerItem>
                    <StaggerItem>
                      <MagneticButton>
                        <a href="#about" className="btn btn-secondary">
                          {content[language].home.buttons.learnMore}
                        </a>
                      </MagneticButton>
                    </StaggerItem>
                  </div>
                </StaggerContainer>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={0.4}>
              <div className={styles.heroProduct}>
                <div className={styles.productShowcase}>
                  <FloatingElement intensity={15} duration={4}>
                    <Image
                      src="/moisturizer.svg"
                      alt="Featured Product"
                      width={200}
                      height={250}
                    />
                  </FloatingElement>
                  <ScrollReveal delay={0.8}>
                    <div className={styles.productBadge}>
                      <span>{content[language].home.labels.bestSeller}</span>
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Company Overview Section */}
      <ScrollReveal>
        <section className={styles.about}>
          <div className="container">
            <div className={styles.aboutContent}>
              <ScrollReveal>
                <h2>{content[language].home.labels.aboutPubThera}</h2>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <p>{content[language].home.company.overview}</p>
              </ScrollReveal>
              <StaggerContainer>
                <div className={styles.companyInfo}>
                  <StaggerItem>
                    <AnimatedCard className={styles.infoItem}>
                      <h3>{content[language].home.labels.ourVision}</h3>
                      <p>{content[language].home.company.vision}</p>
                    </AnimatedCard>
                  </StaggerItem>
                  <StaggerItem>
                    <AnimatedCard className={styles.infoItem}>
                      <h3>{content[language].home.labels.ourMission}</h3>
                      <p>{content[language].home.company.mission}</p>
                    </AnimatedCard>
                  </StaggerItem>
                </div>
              </StaggerContainer>
              <ScrollReveal delay={0.6}>
                <MagneticButton>
                  <a href="/about" className="btn btn-primary">
                    {content[language].home.buttons.learnMoreAboutUs}
                  </a>
                </MagneticButton>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Core Values Section */}
      <ScrollReveal>
        <section className={styles.coreValues}>
          <div className="container">
            <ScrollReveal>
              <h2>{content[language].home.labels.ourCoreValues}</h2>
            </ScrollReveal>
            <StaggerContainer>
              <div className={styles.valuesGrid}>
                {content[language].home.company.coreValues.map((value, index) => (
                  <StaggerItem key={index}>
                    <AnimatedCard className={styles.valueItem}>
                      <h3>{value}</h3>
                    </AnimatedCard>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          </div>
        </section>
      </ScrollReveal>

      {/* Key Ingredients Section */}
      <ScrollReveal>
        <section className={styles.keyIngredients}>
          <div className="container">
            <ScrollReveal>
              <h2>{content[language].home.labels.keyIngredients}</h2>
            </ScrollReveal>
            <StaggerContainer>
              <div className={styles.ingredientsGrid}>
                <StaggerItem>
                  <AnimatedCard className={styles.ingredientItem}>
                    <h3>{content[language].home.ingredients.pricklyPearOil.title}</h3>
                    <p className={styles.rarity}>
                      {content[language].home.ingredients.pricklyPearOil.rarity}
                    </p>
                    <ul className={styles.benefitsList}>
                      {content[language].home.ingredients.pricklyPearOil.benefits.map(
                        (benefit, index) => (
                          <li key={index}>{benefit}</li>
                        )
                      )}
                    </ul>
                  </AnimatedCard>
                </StaggerItem>
                <StaggerItem>
                  <AnimatedCard className={styles.ingredientItem}>
                    <h3>{content[language].home.ingredients.ceramides.title}</h3>
                    <ul className={styles.benefitsList}>
                      {content[language].home.ingredients.ceramides.benefits.map(
                        (benefit, index) => (
                          <li key={index}>{benefit}</li>
                        )
                      )}
                    </ul>
                  </AnimatedCard>
                </StaggerItem>
              </div>
            </StaggerContainer>
          </div>
        </section>
      </ScrollReveal>

      {/* Product Categories */}
      <ScrollReveal>
        <section className={styles.categories}>
          <div className="container">
            <ScrollReveal>
              <h2>{content[language].home.labels.ourProductCategories}</h2>
            </ScrollReveal>
            <StaggerContainer>
              <div className={styles.categoryGrid}>
                <StaggerItem>
                  <AnimatedCard className={styles.categoryItem}>
                    <div className={styles.categoryImage}>
                      <FloatingElement intensity={5} duration={5}>
                        <div className={styles.productPlaceholder}></div>
                      </FloatingElement>
                    </div>
                    <h3>{content[language].home.sections.healthcare.title}</h3>
                    <ul className={styles.categoryList}>
                      {content[language].home.sections.healthcare.content.map(
                        (item, index) => (
                          <li key={index}>{item}</li>
                        )
                      )}
                    </ul>
                  </AnimatedCard>
                </StaggerItem>
                <StaggerItem>
                  <AnimatedCard className={styles.categoryItem}>
                    <div className={styles.categoryImage}>
                      <FloatingElement intensity={5} duration={6}>
                        <div className={styles.productPlaceholder}></div>
                      </FloatingElement>
                    </div>
                    <h3>{content[language].home.sections.skincare.title}</h3>
                    <ul className={styles.categoryList}>
                      {content[language].home.sections.skincare.content.map(
                        (item, index) => (
                          <li key={index}>{item}</li>
                        )
                      )}
                    </ul>
                  </AnimatedCard>
                </StaggerItem>
              </div>
            </StaggerContainer>
          </div>
        </section>
      </ScrollReveal>

      {/* Product Introduction Section */}
      <ScrollReveal>
        <section className={styles.productIntro}>
          <div className="container">
            <div className={styles.introGrid}>
              <ScrollReveal direction="left">
                <div className={styles.introImage}>
                  <FloatingElement intensity={8} duration={4}>
                    <Image
                      src="/tein.jpg"
                      alt="Prickly Pear Oil Cleanser"
                      width={300}
                      height={350}
                      style={{ height: "auto", borderRadius: "8px" }}
                    />
                  </FloatingElement>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="right" delay={0.3}>
                <div className={styles.introContent}>
                  <h2>{content[language].home.intro.title}</h2>
                  <p>{content[language].home.intro.description}</p>
                  <StaggerContainer>
                    <ul className={styles.benefitsList}>
                      {content[language].home.products.cleanser.benefits.map(
                        (benefit, index) => (
                          <StaggerItem key={index}>
                            <li>{benefit}</li>
                          </StaggerItem>
                        )
                      )}
                    </ul>
                  </StaggerContainer>
                  <ScrollReveal delay={0.6}>
                    <div className={styles.priceHighlight}>
                      <span>
                        {content[language].home.products.cleanser.priceHighlight}
                      </span>
                    </div>
                  </ScrollReveal>
                  <ScrollReveal delay={0.8}>
                    <MagneticButton>
                      <a href="#" className="btn btn-primary">
                        {content[language].home.buttons.comingSoon}
                      </a>
                    </MagneticButton>
                  </ScrollReveal>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Second Product Introduction */}
      {/* <section
        className={styles.productIntro}
        style={{ background: "var(--light-gray)" }}
      >
        <div className="container">
          <div
            className={styles.introGrid}
            style={{ gridTemplateColumns: "1fr 300px" }}
          >
            <div className={styles.introContent}>
              <h2>{content[language].home.products.serum.title}</h2>
              <p>{content[language].home.products.serum.description}</p>
              <ul className={styles.benefitsList}>
                {content[language].home.products.serum.benefits.map(
                  (benefit, index) => (
                    <li key={index}>{benefit}</li>
                  )
                )}
              </ul>
              <div className={styles.priceHighlight}>
                <span>
                  {content[language].home.products.serum.priceHighlight}
                </span>
              </div>
              <a href="#serums" className="btn btn-primary">
                {content[language].home.buttons.learnMore}
              </a>
            </div>
            <div className={styles.introImage}>
              <Image
                src="/serum.svg"
                alt="Prickly Pear Oil Anti-Aging Serum"
                width={300}
                height={350}
              />
            </div>
          </div>
        </div>
      </section> */}

      {/* Third Product Introduction */}
      <ScrollReveal>
        <section className={styles.productIntro}>
          <div className="container">
            <div className={styles.introGrid}>
              <ScrollReveal direction="left">
                <div className={styles.introImage}>
                  <FloatingElement intensity={10} duration={5}>
                    <Image
                      src="/moisturizer.svg"
                      alt="Prickly Pear Oil Moisturizer"
                      width={300}
                      height={350}
                    />
                  </FloatingElement>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="right" delay={0.3}>
                <div className={styles.introContent}>
                  <h2>{content[language].home.products.moisturizer.title}</h2>
                  <p>{content[language].home.products.moisturizer.description}</p>
                  <StaggerContainer>
                    <ul className={styles.benefitsList}>
                      {content[language].home.products.moisturizer.benefits.map(
                        (benefit, index) => (
                          <StaggerItem key={index}>
                            <li>{benefit}</li>
                          </StaggerItem>
                        )
                      )}
                    </ul>
                  </StaggerContainer>
                  <ScrollReveal delay={0.6}>
                    <div className={styles.priceHighlight}>
                      <span>
                        {content[language].home.products.moisturizer.priceHighlight}
                      </span>
                    </div>
                  </ScrollReveal>
                  <ScrollReveal delay={0.8}>
                    <MagneticButton>
                      <a href="#moisturizers" className="btn btn-primary">
                        {content[language].home.buttons.learnMore}
                      </a>
                    </MagneticButton>
                  </ScrollReveal>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </ScrollReveal>

    </PageTransition>
  );
}
