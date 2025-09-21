'use client';

import Image from "next/image";
import styles from "./blogs.module.css";
import { useLanguage } from '../contexts/LanguageContext';

export default function Blogs() {
  const { language, content } = useLanguage();

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1>{content[language].blogs.hero.title}</h1>
            <p>{content[language].blogs.hero.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className={styles.featured}>
        <div className="container">
          <div className={styles.featuredArticle}>
            <div className={styles.articleImage}>
              <Image src="/cleanser.svg" alt="Prickly Pear Cactus" width={500} height={350} />
            </div>
            <div className={styles.articleContent}>
              <span className={styles.articleTag}>{content[language].blogs.featured.title}</span>
              <h2>{content[language].blogs.featured.articleTitle}</h2>
              <p className={styles.articleExcerpt}>
                {content[language].blogs.featured.articleExcerpt}
              </p>
              <div className={styles.articleMeta}>
                <span>{content[language].blogs.featured.author}</span>
                <span>•</span>
                <span>{content[language].blogs.featured.readTime}</span>
                <span>•</span>
                <span>{content[language].blogs.featured.date}</span>
              </div>
              <a href="#featured-article" className="btn btn-primary">{content[language].blogs.featured.readMore}</a>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className={styles.articles}>
        <div className="container">
          <h2>{content[language].blogs.articles.title}</h2>
          <div className={styles.articlesGrid}>
            
            {/* Article 1 */}
            <article className={styles.articleCard}>
              <div className={styles.cardImage}>
                <Image src="/serum.svg" alt="Anti-Aging Benefits" width={300} height={200} />
              </div>
              <div className={styles.cardContent}>
                <span className={styles.category}>{content[language].blogs.articles.categories.science}</span>
                <h3>{content[language].blogs.articles.posts.antiAging.title}</h3>
                <p>{content[language].blogs.articles.posts.antiAging.excerpt}</p>
                <div className={styles.cardMeta}>
                  <span>{content[language].blogs.articles.posts.antiAging.readTime}</span>
                  <span>•</span>
                  <span>{content[language].blogs.articles.posts.antiAging.date}</span>
                </div>
                <a href="#article-1" className="btn btn-secondary">{content[language].blogs.articles.readMore}</a>
              </div>
            </article>

            {/* Article 2 */}
            <article className={styles.articleCard}>
              <div className={styles.cardImage}>
                <Image src="/moisturizer.svg" alt="Skincare Routine" width={300} height={200} />
              </div>
              <div className={styles.cardContent}>
                <span className={styles.category}>{content[language].blogs.articles.categories.tips}</span>
                <h3>{content[language].blogs.articles.posts.routine.title}</h3>
                <p>{content[language].blogs.articles.posts.routine.excerpt}</p>
                <div className={styles.cardMeta}>
                  <span>{content[language].blogs.articles.posts.routine.readTime}</span>
                  <span>•</span>
                  <span>{content[language].blogs.articles.posts.routine.date}</span>
                </div>
                <a href="#article-2" className="btn btn-secondary">{content[language].blogs.articles.readMore}</a>
              </div>
            </article>

            {/* Article 3 */}
            <article className={styles.articleCard}>
              <div className={styles.cardImage}>
                <Image src="/sunscreen.svg" alt="Natural Ingredients" width={300} height={200} />
              </div>
              <div className={styles.cardContent}>
                <span className={styles.category}>{content[language].blogs.articles.categories.natural}</span>
                <h3>{content[language].blogs.articles.posts.natural.title}</h3>
                <p>{content[language].blogs.articles.posts.natural.excerpt}</p>
                <div className={styles.cardMeta}>
                  <span>{content[language].blogs.articles.posts.natural.readTime}</span>
                  <span>•</span>
                  <span>{content[language].blogs.articles.posts.natural.date}</span>
                </div>
                <a href="#article-3" className="btn btn-secondary">{content[language].blogs.articles.readMore}</a>
              </div>
            </article>

            {/* Article 4 */}
            <article className={styles.articleCard}>
              <div className={styles.cardImage}>
                <Image src="/eye-cream.svg" alt="Skin Types" width={300} height={200} />
              </div>
              <div className={styles.cardContent}>
                <span className={styles.category}>{content[language].blogs.articles.categories.guide}</span>
                <h3>{content[language].blogs.articles.posts.skinTypes.title}</h3>
                <p>{content[language].blogs.articles.posts.skinTypes.excerpt}</p>
                <div className={styles.cardMeta}>
                  <span>{content[language].blogs.articles.posts.skinTypes.readTime}</span>
                  <span>•</span>
                  <span>{content[language].blogs.articles.posts.skinTypes.date}</span>
                </div>
                <a href="#article-4" className="btn btn-secondary">{content[language].blogs.articles.readMore}</a>
              </div>
            </article>

            {/* Article 5 */}
            <article className={styles.articleCard}>
              <div className={styles.cardImage}>
                <Image src="/cleanser.svg" alt="Ingredient Spotlight" width={300} height={200} />
              </div>
              <div className={styles.cardContent}>
                <span className={styles.category}>{content[language].blogs.articles.categories.spotlight}</span>
                <h3>{content[language].blogs.articles.posts.journey.title}</h3>
                <p>{content[language].blogs.articles.posts.journey.excerpt}</p>
                <div className={styles.cardMeta}>
                  <span>{content[language].blogs.articles.posts.journey.readTime}</span>
                  <span>•</span>
                  <span>{content[language].blogs.articles.posts.journey.date}</span>
                </div>
                <a href="#article-5" className="btn btn-secondary">{content[language].blogs.articles.readMore}</a>
              </div>
            </article>

            {/* Article 6 */}
            <article className={styles.articleCard}>
              <div className={styles.cardImage}>
                <Image src="/serum.svg" alt="Expert Tips" width={300} height={200} />
              </div>
              <div className={styles.cardContent}>
                <span className={styles.category}>{content[language].blogs.articles.categories.expert}</span>
                <h3>{content[language].blogs.articles.posts.expert.title}</h3>
                <p>{content[language].blogs.articles.posts.expert.excerpt}</p>
                <div className={styles.cardMeta}>
                  <span>{content[language].blogs.articles.posts.expert.readTime}</span>
                  <span>•</span>
                  <span>{content[language].blogs.articles.posts.expert.date}</span>
                </div>
                <a href="#article-6" className="btn btn-secondary">{content[language].blogs.articles.readMore}</a>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className={styles.newsletter}>
        <div className="container">
          <div className={styles.newsletterContent}>
            <h2>{content[language].blogs.newsletter.title}</h2>
            <p>{content[language].blogs.newsletter.description}</p>
            <form className={styles.newsletterForm}>
              <input type="email" placeholder={content[language].blogs.newsletter.placeholder} required />
              <button type="submit" className="btn btn-primary">{content[language].blogs.newsletter.subscribe}</button>
            </form>
            <p className={styles.newsletterNote}>
              {content[language].blogs.newsletter.benefits.map((benefit, index) => (
                <span key={index}>{benefit}<br /></span>
              ))}
            </p>
          </div>
        </div>
      </section>

    </>
  );
}
