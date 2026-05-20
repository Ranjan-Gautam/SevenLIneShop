import { useState, useEffect } from 'react'
import { products, type Product, type Category, type Material } from '../data/product'

export interface ProductWithImage extends Product {
  image: string | null
}

interface UnsplashResponse {
  results: Array<{
    urls: {
      regular: string
    }
  }>
}

export const useShop = () => {
  const [images, setImages] = useState<Record<number, string | null>>({})
  const [loading, setLoading] = useState<boolean>(true)

  const [selectedCategory, setSelectedCategory] =
    useState<Category | 'All Styles'>('All Styles')

  const [selectedPrice, setSelectedPrice] =
    useState<string>('$250 - $600')

  const [selectedMaterial, setSelectedMaterial] =
    useState<Material | null>(null)

  useEffect(() => {
    const fetchImages = async (): Promise<void> => {
      try {
        const imageMap: Record<number, string | null> = {}

        await Promise.all(
          products.map(async (product) => {
            const response = await fetch(
              `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
                product.query
              )}&per_page=1&orientation=squarish`,
              {
                headers: {
                  Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_ACCESS_KEY}`,
                },
              }
            )

            if (!response.ok) {
              imageMap[product.id] = null
              return
            }

            const data: UnsplashResponse = await response.json()
            imageMap[product.id] =
              data.results.length > 0 ? data.results[0].urls.regular : null
          })
        )

        setImages(imageMap)
      } catch (error) {
        console.error('Unsplash fetch error:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchImages()
  }, [])

  const filteredProducts: ProductWithImage[] = products
    .filter(
      (p) => selectedCategory === 'All Styles' || p.category === selectedCategory
    )
    .filter((p) => {
      if (selectedPrice === 'Under $250') return p.price < 250
      if (selectedPrice === '$250 - $600') return p.price >= 250 && p.price <= 600
      if (selectedPrice === '$600+') return p.price > 600
      return true
    })
    .filter((p) => !selectedMaterial || p.material === selectedMaterial)
    .map((p) => ({
      ...p,
      image: images[p.id] ?? null,
    }))

  return {
    filteredProducts,
    loading,
    selectedCategory,
    setSelectedCategory,
    selectedPrice,
    setSelectedPrice,
    selectedMaterial,
    setSelectedMaterial,
  }
}