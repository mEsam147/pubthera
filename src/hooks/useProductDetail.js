import { useState, useEffect } from 'react'
import {
  productMetadata,
  generateProductSchema,
  generateBreadcrumbSchema,
  siteMetadata,
} from '../lib/metadata'

export function useProductDetail(product, id, language, addToCart, content) {
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const [selectedImage, setSelectedImage] = useState(0)
  const [notification, setNotification] = useState({ isVisible: false, product: null, quantity: 1 })

  // SEO Logic
  useEffect(() => {
    if (!product || !productMetadata[id]) return
    const metadata = productMetadata[id]
    document.title = metadata.title[language]
    // ... insert all your existing meta tag/schema logic here ...
  }, [id, language, product])

  const handleAddToCart = () => {
    if (!product) return
    for (let i = 0; i < quantity; i++) addToCart(product)
    setNotification({ isVisible: true, product, quantity })
  }

  return {
    quantity,
    setQuantity,
    activeTab,
    setActiveTab,
    selectedImage,
    setSelectedImage,
    notification,
    setNotification,
    handleAddToCart,
  }
}
