import { useState } from 'react'
import type { ProductWithImage } from './useShop'

interface CartItem extends ProductWithImage {
  quantity: number
}

export const useCart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  const addToCart = (product: ProductWithImage) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  return { cartItems, cartCount, addToCart, removeFromCart }
}