import { useState } from 'react'
import { products } from "../data/product";
export const useProductSlider = (visibleCount: number = 3) => {
  const [current, setCurrent] = useState(0)

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? 0 : prev - 1))
  }

  const handleNext = () => {
    setCurrent((prev) =>
      prev + visibleCount >= products.length ? prev : prev + 1
    )
  }

  const visibleProducts = products.slice(current, current + visibleCount)

  return { visibleProducts, handlePrev, handleNext }
}