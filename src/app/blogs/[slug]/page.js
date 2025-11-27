'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import styles from '../blogs.module.css';
import { useLanguage } from '../../contexts/LanguageContext';
import { getPostBySlug } from '../postsData';

export default function BlogPost() {
  const params = useParams();
  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug;
  const { language, content } = useLanguage();
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <section className={styles.article}>
        <div className="container">
          <div className={styles.articleBody}>
            <h2>{language === 'ar' ? 'المقال غير موجود' : 'Post not found'}</h2>
            <p>
              {language === 'ar'
                ? 'الصفحة التي تبحث عنها غير متاحة.'
                : 'The page you are looking for is not available.'}
            </p>
            <Link href="/blogs" className="btn btn-secondary">
              {language === 'ar' ? 'العودة إلى المقالات' : 'Back to Blogs'}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Post Hero */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1>{post.title[language]}</h1>
            <p>
              {post.readTime[language]} • {post.date[language]}
            </p>
          </div>
        </div>
      </section>

      {/* Post Body */}
      <section className={styles.article}>
        <div className="container">
          <article className={styles.articleBody}>
            {post?.contentHtml?.[language] ? (
              <div dangerouslySetInnerHTML={{ __html: post.contentHtml[language] }} />
            ) : (
              <>
                <h2>{post.title[language]}</h2>
                <p>{post.excerpt[language]}</p>
              </>
            )}
          </article>
        </div>
      </section>
    </>
  );
}
