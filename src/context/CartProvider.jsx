// src/context/CartProvider.jsx
import { useEffect, useState } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'
import {
  subscribeToRecentlyViewed,
  saveRecentlyViewed,
  clearRecentlyViewed,
} from '../services/recent.js'

export function CartProvider({ children }) {
  const { user } = useAuth()
  const [cart, setCart] = useLocalStorage('campuseats-cart', [])
  const [recentlyViewed, setRecentlyViewed] = useState([])

  useEffect(() => {
    if (!user) {
      setRecentlyViewed([])
      return
    }
    const unsubscribe = subscribeToRecentlyViewed(
      user.uid,
      setRecentlyViewed,
      (err) => console.error('Could not load recently viewed:', err),
    )
    return unsubscribe
  }, [user])

  function addToCart(item) {
    setCart((prevCart) => {
      const existing = prevCart.find((line) => line.item.id === item.id)
      if (existing) {
        return prevCart.map((line) =>
          line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line
        )
      }
      return [...prevCart, { item, qty: 1 }]
    })
  }

  function changeQty(itemId, delta) {
    setCart((prevCart) =>
      prevCart
        .map((line) =>
          line.item.id === itemId ? { ...line, qty: line.qty + delta } : line
        )
        .filter((line) => line.qty > 0)
    )
  }

  function removeFromCart(itemId) {
    setCart((prevCart) => prevCart.filter((line) => line.item.id !== itemId))
  }

  function clearCart() {
    setCart([])
  }

  function addViewedItem(item) {
    if (!user) return
    // Strip any undefined fields so Firestore setDoc never rejects the item
    const cleanItem = Object.fromEntries(
      Object.entries(item).filter(([, value]) => value !== undefined),
    )
    const next = [
      cleanItem,
      ...recentlyViewed.filter((i) => i.id !== cleanItem.id),
    ].slice(0, 5)

    saveRecentlyViewed(user.uid, next).catch((err) =>
      console.error('Could not save recently viewed:', err),
    )
  }

  function clearViewedItems() {
    if (!user) return
    clearRecentlyViewed(user.uid).catch((err) =>
      console.error('Could not clear recently viewed:', err),
    )
  }

  const count = cart.reduce((total, line) => total + line.qty, 0)
  const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)

  return (
    <CartContext.Provider
      value={{
        cart,
        count,
        total,
        recentlyViewed,
        addToCart,
        changeQty,
        removeFromCart,
        clearCart,
        addViewedItem,
        clearViewedItems,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}