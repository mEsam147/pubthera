'use client'

import Image from 'next/image'
import styles from './blogs.module.css'
import { useLanguage } from '../contexts/LanguageContext'
import Link from 'next/link'
import { posts } from './postsData'
import BlogHero from '@/components/blog/BlogHero'
import FeaturedArticle from '@/components/blog/FeaturedArticle'
import ArticlesGrid from '@/components/blog/ArticlesGrid'
import Newsletter from '@/components/blog/Newsletter'

export default function Blogs() {
  const { language, content } = useLanguage()
  const MAIN_POST_SLUG = 'opuntia-prickly-pear-from-nature-to-bottle'
  const visiblePosts = posts

  return (
    <>
      {/* Hero Section */}
      {/* <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1>{content[language].blogs.hero.title}</h1>
            <p>{content[language].blogs.hero.subtitle}</p>
          </div>
        </div>
      </section> */}
      <BlogHero
        title={content[language].blogs.hero.title}
        subtitle={content[language].blogs.hero.subtitle}
        language={language}
      />
      {/* Featured Article */}
      <FeaturedArticle language={language} content={content} slug={MAIN_POST_SLUG} />
      {/* Anchors to keep footer links working */}
      <div id="benefits" />
      <div id="tips" />
      <div id="skincare" />
      {/* Articles Grid */}
      <ArticlesGrid language={language} content={content} posts={visiblePosts} />
      {/* Newsletter Signup */}
      <Newsletter language={language} content={content} />{' '}
    </>
  )
}
