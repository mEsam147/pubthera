'use client';

import Image from "next/image";
import styles from "./blogs.module.css";
import { useLanguage } from '../contexts/LanguageContext';
import Link from "next/link";
import { posts } from "./postsData";

export default function Blogs() {
  const { language, content } = useLanguage();
  const MAIN_POST_SLUG = "opuntia-prickly-pear-from-nature-to-bottle";
  const visiblePosts = posts;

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
            {/* <div className={styles.articleImage}>
              <Image src="/cleanser.svg" alt="Prickly Pear Cactus" width={500} height={350} />
            </div> */}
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
              <Link href={`/blogs/${MAIN_POST_SLUG}`} className="btn btn-primary">{content[language].blogs.featured.readMore}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Anchors to keep footer links working */}
      <div id="benefits" />
      <div id="tips" />
      <div id="skincare" />

      {/* Articles Grid */}
      <section className={styles.articles}>
        <div className="container">
          <h2>{content[language].blogs.articles.title}</h2>
          <div className={styles.articlesGrid}>
            {visiblePosts.map((post) => (
              <article key={post.slug} className={styles.articleCard}>
                {/* <div className={styles.cardImage}>
                  <Image src={post.image} alt={post.title[language]} width={300} height={200} />
                </div> */}
                <div className={styles.cardContent}>
                  <span className={styles.category}>
                    {content[language].blogs.articles.categories[post.categoryKey]}
                  </span>
                  <h3>{post.title[language]}</h3>
                  <p>{post.excerpt[language]}</p>
                  <div className={styles.cardMeta}>
                    <span>{post.readTime[language]}</span>
                    <span>•</span>
                    <span>{post.date[language]}</span>
                  </div>
                  <Link href={`/blogs/${post.slug}`} className="btn btn-secondary">
                    {content[language].blogs.articles.readMore}
                  </Link>
                </div>
              </article>
            ))}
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
