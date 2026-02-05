'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import styles from '../../styles/ProductGallery.module.css'

export default function ProductGallery({
  images,
  selectedImage,
  setSelectedImage,
  productName,
  discount,
}) {
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0, show: false })
  const containerRef = useRef(null)
  const imageRef = useRef(null)
  const thumbnailsRef = useRef([])
  const navRefs = useRef([])
  const wrapperRef = useRef(null)

  // 1. Entrance Animation: "Luxury Reveal"
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })

    // Hide initially to prevent flash
    gsap.set([wrapperRef.current, thumbnailsRef.current, navRefs.current], { opacity: 0 })

    tl.to(wrapperRef.current, {
      opacity: 1,
      duration: 1,
    })
      .fromTo(
        imageRef.current,
        { scale: 1.2, filter: 'blur(10px)', opacity: 0 },
        { scale: 1, filter: 'blur(0px)', opacity: 1, duration: 1.5 },
        '-=0.8'
      )
      .to(
        thumbnailsRef.current,
        {
          opacity: 1,
          x: 0,
          stagger: 0.1,
          duration: 0.8,
          from: { x: -10 }, // Slide in from left
        },
        '-=1'
      )
      .to(
        navRefs.current,
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
        },
        '-=0.5'
      )
  }, [])

  // 2. Smooth Image Switch Animation
  useEffect(() => {
    gsap.fromTo(
      imageRef.current,
      { opacity: 0, x: 15, filter: 'blur(4px)' },
      {
        opacity: 1,
        x: 0,
        filter: 'blur(0px)',
        duration: 0.6,
        ease: 'power2.out',
      }
    )
  }, [selectedImage])

  // 3. Perfect Hover Zoom Logic
  const handleMouseMove = (e) => {
    if (!containerRef.current || !imageRef.current) return
    const { left, top, width, height } = containerRef.current.getBoundingClientRect()

    // Calculate percentage position
    const x = ((e.pageX - left - window.scrollX) / width) * 100
    const y = ((e.pageY - top - window.scrollY) / height) * 100

    setZoomPos({ x, y, show: true })

    // Animate the internal image scale and origin
    gsap.to(imageRef.current, {
      scale: 1.5,
      transformOrigin: `${x}% ${y}%`,
      duration: 0.5,
      ease: 'power2.out',
    })
  }

  const handleMouseLeave = () => {
    setZoomPos({ ...zoomPos, show: false })
    // Reset image scale
    gsap.to(imageRef.current, {
      scale: 1,
      transformOrigin: 'center center',
      duration: 0.5,
      ease: 'power2.inOut',
    })
  }

  return (
    <div className={styles.productImageSection} ref={wrapperRef}>
      {/* Thumbnails */}
      <div className={styles.thumbnailImages}>
        {images.map((img, index) => (
          <div
            key={index}
            ref={(el) => (thumbnailsRef.current[index] = el)}
            className={`${styles.thumbnail} ${selectedImage === index ? styles.activeThumbnail : ''}`}
            onClick={() => setSelectedImage(index)}
            onMouseEnter={() =>
              gsap.to(thumbnailsRef.current[index], { scale: 1.05, duration: 0.3 })
            }
            onMouseLeave={() => gsap.to(thumbnailsRef.current[index], { scale: 1, duration: 0.3 })}
          >
            <Image src={img} alt={productName} width={90} height={90} quality={90} />
          </div>
        ))}
      </div>

      {/* Main Image Wrapper */}
      <div className={styles.mainImageWrapper}>
        {discount && <div className={styles.saleBadge}>-{discount}%</div>}

        <div
          className={styles.mainImageContainer}
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className={styles.imageDisplay}>
            <Image
              ref={imageRef}
              src={images[selectedImage]}
              alt={productName}
              width={600}
              height={600}
              priority
              className={styles.productImg}
            />
          </div>

          {/* Luxury Zoom Lens (Follower) */}
          {zoomPos.show && (
            <div
              className={styles.zoomLens}
              style={{
                backgroundImage: `url(${images[selectedImage]})`,
                backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                left: `${zoomPos.x}%`,
                top: `${zoomPos.y}%`,
              }}
            />
          )}

          {/* Navigation Arrows */}
          <button
            ref={(el) => (navRefs.current[0] = el)}
            className={`${styles.navBtn} ${styles.prev}`}
            onClick={() =>
              setSelectedImage(selectedImage === 0 ? images.length - 1 : selectedImage - 1)
            }
          >
            ‹
          </button>
          <button
            ref={(el) => (navRefs.current[1] = el)}
            className={`${styles.navBtn} ${styles.next}`}
            onClick={() =>
              setSelectedImage(selectedImage === images.length - 1 ? 0 : selectedImage + 1)
            }
          >
            ›
          </button>
        </div>
      </div>
    </div>
  )
}
